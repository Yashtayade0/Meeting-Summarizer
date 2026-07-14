"""LLM-based meeting summarization with automatic provider fallback."""

import logging

from app.llm.base import RateLimitError, LLMError
from app.llm.factory import get_primary_provider, get_fallback_provider

logger = logging.getLogger(__name__)

SYSTEM_PROMPT = (
    "You are a meeting summarizer. Analyze the provided meeting transcript "
    "and extract key information. You MUST respond with valid JSON only — "
    "no markdown formatting, no code blocks, just pure JSON."
)

SUMMARY_PROMPT_TEMPLATE = """Summarize this meeting transcript into structured JSON with exactly these keys:
{{
  "overview": "A concise 2-3 sentence overview of the meeting",
  "decisions": ["List of key decisions made during the meeting"],
  "action_items": [
    {{
      "task": "description of the action item",
      "owner": "person responsible (or 'Unassigned' if not mentioned)",
      "deadline": "due date if mentioned (or 'Not specified')",
      "status": "pending"
    }}
  ]
}}

If there are no decisions, return an empty list for "decisions".
If there are no action items, return an empty list for "action_items".

Meeting Transcript:
{transcript}"""


async def generate_summary(transcript: str) -> str:
    """Generate a meeting summary via the configured LLM chain."""
    prompt = SUMMARY_PROMPT_TEMPLATE.format(transcript=transcript)

    primary = get_primary_provider()
    logger.info("Summarising with primary provider: %s", primary.name)
    try:
        result = await primary.generate(prompt=prompt, system_prompt=SYSTEM_PROMPT)
        logger.info("Summary OK via %s.", primary.name)
        return result
    except RateLimitError as exc:
        logger.warning("Primary rate-limited: %s", exc)
    except LLMError as exc:
        logger.error("Primary error: %s", exc)

    fallback = get_fallback_provider()
    if fallback is None:
        raise LLMError("Primary provider failed and no fallback configured.", provider="none")

    logger.info("Falling back to: %s", fallback.name)
    try:
        result = await fallback.generate(prompt=prompt, system_prompt=SYSTEM_PROMPT)
        logger.info("Summary OK via fallback %s.", fallback.name)
        return result
    except Exception as exc:
        raise LLMError(f"All providers failed. Last error: {exc}", provider=fallback.name) from exc

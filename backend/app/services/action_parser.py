"""Parse LLM JSON output into structured summary + action items."""

import json
import re
import logging
from typing import Any

logger = logging.getLogger(__name__)


def parse_summary_response(raw_response: str) -> dict[str, Any]:
    """Parse raw LLM text into a validated summary dict."""
    cleaned = raw_response.strip()

    # Strip markdown fenced code blocks
    m = re.search(r"```(?:json)?\s*\n?(.*?)\n?\s*```", cleaned, re.DOTALL)
    if m:
        cleaned = m.group(1).strip()

    # Remove trailing commas
    cleaned = re.sub(r",\s*([}\]])", r"\1", cleaned)

    try:
        data = json.loads(cleaned)
    except json.JSONDecodeError as exc:
        logger.error("JSON parse failed: %s — raw[:500]: %s", exc, raw_response[:500])
        raise ValueError(f"Invalid JSON in LLM response: {exc}") from exc

    result: dict[str, Any] = {
        "overview": data.get("overview", "No overview available."),
        "decisions": data.get("decisions", []),
        "action_items": [],
    }

    if not isinstance(result["decisions"], list):
        result["decisions"] = [str(result["decisions"])]

    for item in data.get("action_items", []):
        if isinstance(item, dict):
            result["action_items"].append({
                "task": item.get("task", "Untitled task"),
                "owner": item.get("owner", "Unassigned"),
                "deadline": item.get("deadline", "Not specified"),
                "status": item.get("status", "pending"),
            })
        elif isinstance(item, str):
            result["action_items"].append({
                "task": item,
                "owner": "Unassigned",
                "deadline": "Not specified",
                "status": "pending",
            })

    logger.info(
        "Parsed: %d decisions, %d action items.",
        len(result["decisions"]),
        len(result["action_items"]),
    )
    return result

"""Factory for creating LLM providers from configuration."""

import logging
from typing import Optional

from app.config import settings
from .base import LLMProvider
from .gemini import GeminiProvider
from .groq import GroqProvider

logger = logging.getLogger(__name__)

_PROVIDERS: dict[str, callable] = {
    "gemini": lambda: GeminiProvider(api_key=settings.gemini_api_key),
    "groq": lambda: GroqProvider(api_key=settings.groq_api_key),
}


def create_provider(name: str) -> LLMProvider:
    factory_fn = _PROVIDERS.get(name)
    if factory_fn is None:
        raise ValueError(
            f"Unknown LLM provider '{name}'. Available: {list(_PROVIDERS.keys())}"
        )
    return factory_fn()


def get_primary_provider() -> LLMProvider:
    return create_provider(settings.llm_primary_provider)


def get_fallback_provider() -> Optional[LLMProvider]:
    try:
        return create_provider(settings.llm_fallback_provider)
    except (ValueError, Exception) as exc:
        logger.warning("Fallback LLM provider unavailable: %s", exc)
        return None

from abc import ABC, abstractmethod


class LLMError(Exception):
    """General LLM provider error."""

    def __init__(self, message: str, provider: str = "unknown"):
        self.provider = provider
        super().__init__(f"[{provider}] {message}")


class RateLimitError(LLMError):
    """Raised when the API returns 429 (rate limit exceeded)."""

    pass


class LLMProvider(ABC):
    """Abstract base class for LLM providers."""

    @property
    @abstractmethod
    def name(self) -> str:
        ...

    @abstractmethod
    async def generate(self, prompt: str, system_prompt: str = "") -> str:
        ...

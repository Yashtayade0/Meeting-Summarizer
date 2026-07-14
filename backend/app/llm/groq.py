import logging

import httpx

from .base import LLMProvider, LLMError, RateLimitError

logger = logging.getLogger(__name__)


class GroqProvider(LLMProvider):
    """Groq Llama 3.3 70B via the OpenAI-compatible chat API."""

    BASE_URL = "https://api.groq.com/openai/v1"
    MODEL = "llama-3.3-70b-versatile"

    def __init__(self, api_key: str):
        if not api_key:
            raise ValueError("GROQ_API_KEY is required for the Groq provider")
        self._api_key = api_key

    @property
    def name(self) -> str:
        return "groq"

    async def generate(self, prompt: str, system_prompt: str = "") -> str:
        url = f"{self.BASE_URL}/chat/completions"

        messages = []
        if system_prompt:
            messages.append({"role": "system", "content": system_prompt})
        messages.append({"role": "user", "content": prompt})

        body = {
            "model": self.MODEL,
            "messages": messages,
            "temperature": 0.3,
            "max_tokens": 4096,
            "response_format": {"type": "json_object"},
        }

        async with httpx.AsyncClient(timeout=90.0) as client:
            try:
                resp = await client.post(
                    url,
                    json=body,
                    headers={
                        "Content-Type": "application/json",
                        "Authorization": f"Bearer {self._api_key}",
                    },
                )
            except httpx.TimeoutException:
                raise LLMError("Request timed out", provider=self.name)

            if resp.status_code == 429:
                logger.warning("Groq rate-limit hit (429)")
                raise RateLimitError("Rate limit exceeded", provider=self.name)
            if resp.status_code != 200:
                logger.error("Groq API %s: %s", resp.status_code, resp.text[:300])
                raise LLMError(
                    f"HTTP {resp.status_code}: {resp.text[:300]}",
                    provider=self.name,
                )

            data = resp.json()
            choices = data.get("choices", [])
            if not choices:
                raise LLMError("No choices in response", provider=self.name)
            return choices[0].get("message", {}).get("content", "")

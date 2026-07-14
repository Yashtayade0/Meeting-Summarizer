import logging

import httpx

from .base import LLMProvider, LLMError, RateLimitError

logger = logging.getLogger(__name__)


class GeminiProvider(LLMProvider):
    """Google Gemini 2.5 Flash via the REST generativelanguage API."""

    BASE_URL = "https://generativelanguage.googleapis.com/v1beta"
    MODEL = "gemini-2.5-flash"

    def __init__(self, api_key: str):
        if not api_key:
            raise ValueError("GEMINI_API_KEY is required for the Gemini provider")
        self._api_key = api_key

    @property
    def name(self) -> str:
        return "gemini"

    async def generate(self, prompt: str, system_prompt: str = "") -> str:
        url = f"{self.BASE_URL}/models/{self.MODEL}:generateContent"

        body: dict = {
            "contents": [{"parts": [{"text": prompt}]}],
            "generationConfig": {
                "temperature": 0.3,
                "maxOutputTokens": 4096,
            },
        }
        if system_prompt:
            body["systemInstruction"] = {"parts": [{"text": system_prompt}]}

        async with httpx.AsyncClient(timeout=90.0) as client:
            try:
                resp = await client.post(
                    url,
                    params={"key": self._api_key},
                    json=body,
                    headers={"Content-Type": "application/json"},
                )
            except httpx.TimeoutException:
                raise LLMError("Request timed out", provider=self.name)

            if resp.status_code == 429:
                logger.warning("Gemini rate-limit hit (429)")
                raise RateLimitError("Rate limit exceeded", provider=self.name)
            if resp.status_code != 200:
                logger.error("Gemini API %s: %s", resp.status_code, resp.text[:300])
                raise LLMError(
                    f"HTTP {resp.status_code}: {resp.text[:300]}",
                    provider=self.name,
                )

            data = resp.json()
            candidates = data.get("candidates", [])
            if not candidates:
                raise LLMError("Empty candidates in response", provider=self.name)
            parts = candidates[0].get("content", {}).get("parts", [])
            if not parts:
                raise LLMError("No parts in response", provider=self.name)
            return parts[0].get("text", "")

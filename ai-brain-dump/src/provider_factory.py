import os
from .providers.gemini_provider import GeminiProvider

def get_provider():
    provider_name = os.getenv("LLM_PROVIDER", "gemini").lower()

    if provider_name == "gemini":
        return GeminiProvider()
    else:
        raise ValueError("Unsupported LLM_PROVIDER value")
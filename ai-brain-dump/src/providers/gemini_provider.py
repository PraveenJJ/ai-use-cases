import os
from google import genai
from google.genai import types
from dotenv import load_dotenv
from .base_provider import BaseLLMProvider

load_dotenv()

class GeminiProvider(BaseLLMProvider):

    def __init__(self):
        self.client = genai.Client(api_key=os.getenv("GEMINI_API_KEY"))

    def get_embedding(self, text: str):
        response = self.client.models.embed_content(
            model=os.getenv("GEMINI_EMBED_MODEL"),
            contents=text
        )
        return response.embeddings[0].values

    def generate_answer(self, prompt: str):
        response = self.client.models.generate_content(
            model=os.getenv("GEMINI_GEN_MODEL"),
            contents=prompt
        )
        return response.text
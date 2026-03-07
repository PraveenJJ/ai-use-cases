from abc import ABC, abstractmethod

class BaseLLMProvider(ABC):

    @abstractmethod
    def get_embedding(self, text: str):
        pass

    @abstractmethod
    def generate_answer(self, prompt: str):
        pass
from .provider_factory import get_provider

provider = get_provider()

def generate_answer(question, context_chunks):
    context = "\n\n".join(context_chunks)

    prompt = f"""
You must answer ONLY using the provided context.

Context:
{context}

Question:
{question}

Answer:
"""

    return provider.generate_answer(prompt)
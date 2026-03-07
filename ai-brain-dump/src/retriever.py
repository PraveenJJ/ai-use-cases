from .provider_factory import get_provider
from .vector_store import collection

provider = get_provider()

def retrieve(query, k=3):
    query_embedding = provider.get_embedding(query)

    results = collection.query(
        query_embeddings=[query_embedding],
        n_results=k
    )

    return results["documents"][0]
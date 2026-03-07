import chromadb
from chromadb.config import Settings
from .provider_factory import get_provider

# Persistent Chroma client
client = chromadb.Client(
    Settings(
        persist_directory="db",
        is_persistent=True
    )
)

collection = client.get_or_create_collection("brain_dump")

provider = get_provider()


def store_chunks(chunks):
    """
    Stores chunks only if collection is empty.
    Prevents re-embedding on every run.
    """

    if collection.count() > 0:
        print("Collection already populated. Skipping embedding.")
        return

    print("Embedding and storing documents...")

    for i, chunk in enumerate(chunks):
        embedding = provider.get_embedding(chunk)

        collection.add(
            ids=[str(i)],
            embeddings=[embedding],
            documents=[chunk]
        )

    print("Embedding completed and stored.")
from .load_documents import load_documents
from .chunker import chunk_text
from .vector_store import store_chunks

def run_ingestion():
    docs = load_documents("documents")

    all_chunks = []
    for doc in docs:
        all_chunks.extend(chunk_text(doc))

    store_chunks(all_chunks)


if __name__ == "__main__":
    run_ingestion()
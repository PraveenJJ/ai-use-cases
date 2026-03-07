import chromadb
from chromadb.config import Settings

client = chromadb.Client(
    Settings(
        persist_directory="db",
        is_persistent=True
    )
)

collection = client.get_collection("brain_dump")

print("Total chunks stored:", collection.count())

data = collection.get(include=["documents", "metadatas"])

for i in range(len(data["ids"])):
    print("\nID:", data["ids"][i])
    print("Document preview:", data["documents"][i][:200])
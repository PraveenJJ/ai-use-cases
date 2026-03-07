# Brain Dump AI – Local Setup Guide

This document explains how to set up and run the project after cloning the repository.

---

# 1. Clone the Repository

```bash
git clone <your-repo-url>
cd brain-dump-ai
```

---

# 2. Create Virtual Environment

## Windows

```bash
python -m venv venv
venv\Scripts\activate
```

## Mac/Linux

```bash
python3 -m venv venv
source venv/bin/activate
```

After activation, your terminal should show `(venv)`.

---

# 3. Install Dependencies

```bash
pip install -r requirements.txt
```

If you recently added Gemini:

```bash
pip install google-genai
```

---

# 4. Configure Environment Variables

Create a `.env` file in the project root:

```
LLM_PROVIDER=gemini
GEMINI_API_KEY=your_actual_key_here

GEMINI_EMBED_MODEL=gemini-embedding-001
GEMINI_GEN_MODEL=gemini-2.5-flash
```

Important:

* Do NOT set both `GOOGLE_API_KEY` and `GEMINI_API_KEY`.
* If `GOOGLE_API_KEY` exists in system environment variables, remove it.
* Restart terminal after making changes.

---

# 5. Add Documents

Place `.txt` files inside:

```
documents/
```

Example:

```
documents/
    cloud_architecture.txt
```

These files will be chunked and embedded.

---

# 6. Run Ingestion (Only Once Per Document Change)

This step:

* Loads documents
* Chunks text
* Creates embeddings
* Stores them in persistent Chroma DB

```bash
python -m src.ingest
```

After successful ingestion, a folder will appear:

```
db/
```

This contains your vector database.

You only need to rerun ingestion when:

* You add new documents
* You modify existing documents
* You change embedding model

---

# 7. Run Query Application

After ingestion:

```bash
python -m src.main
```

You will see:

```
Ask a question:
```

Type your query and receive a grounded response.

This does NOT recreate embeddings.

---

# 8. View Stored Collection (Optional Debug)

To inspect stored chunks:

```bash
python -m src.view_collection
```

This will display:

* Number of stored chunks
* Document previews

---

# 9. Folder Structure After Setup

```
brain-dump-ai/
│
├── documents/
├── db/                  ← persistent vector storage
├── src/
├── venv/
├── .env
└── requirements.txt
```

---

# 10. Common Maintenance Commands

## Reinstall Dependencies

```bash
pip install -r requirements.txt
```

## Reset Database Completely

If you want to start fresh:

Delete the `db/` folder:

```bash
rm -rf db        # Mac/Linux
rmdir /s db      # Windows
```

Then rerun:

```bash
python -m src.ingest
```

---

# 11. Typical Workflow

First time setup:

1. Create venv
2. Install requirements
3. Create `.env`
4. Add documents
5. Run `ingest`
6. Run `main`

After that:

* Only run `main` for queries
* Run `ingest` again only if documents change

---

# 12. Optional Improvements (Future)

You may later add:

* Metadata storage (filename tracking)
* Duplicate document prevention
* Embedding caching
* Provider fallback
* Simple web interface

---

Your project is now structured as a proper RAG system:

* Separate ingestion
* Persistent vector storage
* Query-only runtime
* Provider-agnostic LLM layer

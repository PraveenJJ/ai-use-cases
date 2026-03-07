# Brain Dump AI

## Overview

Brain Dump AI is a simple Retrieval-Augmented Generation (RAG) system that allows you to store text documents and ask intelligent questions about them.

The agent does not rely on generic model knowledge. Instead, it retrieves relevant information from your personal documents and generates grounded responses based only on that content.

This project is designed as a first-step learning implementation to understand:

* Embeddings
* Vector databases
* Semantic search
* Context grounding
* LLM-based reasoning

---

## What This Agent Does

The agent can:

* Read and process text documents
* Convert document content into semantic embeddings
* Store embeddings in a vector database
* Retrieve relevant content based on meaning (not keywords)
* Generate answers grounded in retrieved documents
* Restrict responses to only the provided context

---

## What This Agent Is Not

* It is not trained on your documents.
* It does not permanently “learn” from conversations.
* It does not modify source documents.
* It does not operate autonomously or perform external actions.

It is a semantic search + reasoning system.

---

## Core Capabilities

### 1. Semantic Understanding

Instead of keyword matching, the system uses embeddings to understand meaning.

Example:

If your document says:

> “Cloud Run is triggered by Eventarc on file upload.”

You can ask:

> “How does file upload invoke my backend?”

The agent will still find the correct section because it matches meaning, not exact words.

---

### 2. Grounded Answer Generation

The LLM is instructed to answer only using retrieved content.

This prevents hallucination and ensures answers are based on your data.

---

### 3. Scalable Knowledge Storage

As you add more documents:

* They are chunked into smaller sections
* Each section is embedded
* Stored in a vector database
* Retrieved dynamically at query time

The system scales with document growth.

---

## How It Works (Step-by-Step)

### Step 1: Document Loading

Text files are loaded from the `documents/` folder.

---

### Step 2: Text Chunking

Large text is split into smaller chunks to improve retrieval accuracy.

Each chunk becomes an independent searchable unit.

---

### Step 3: Embedding Creation

Each chunk is converted into a numerical vector using an embedding model.

These vectors represent semantic meaning.

---

### Step 4: Vector Storage

Embeddings are stored in a vector database (Chroma).

Each record contains:

* The vector
* The original text chunk
* An ID

---

### Step 5: Question Processing

When a question is asked:

1. The question is converted into an embedding.
2. The vector database searches for the most similar stored vectors.
3. The top matching text chunks are retrieved.

---

### Step 6: Contextual Response Generation

The LLM receives:

* The user question
* The retrieved document chunks

It generates an answer using only that context.

This architecture is known as:

**Retrieval-Augmented Generation (RAG)**

---

## Architecture Overview

```
Documents
   ↓
Chunking
   ↓
Embeddings
   ↓
Vector Database
   ↓
Question Embedding
   ↓
Similarity Search
   ↓
LLM with Retrieved Context
   ↓
Final Answer
```

---

## Tech Stack

* Python
* OpenAI (Embeddings + LLM)
* Chroma (Vector Database)
* dotenv (Environment configuration)

---

## Learning Objectives

This project helps you understand:

* How embeddings represent meaning
* How similarity search works
* Why chunk size matters
* How context limits hallucination
* How RAG-based agents are built

This is the foundational architecture behind:

* AI knowledge assistants
* Enterprise document search systems
* Notion-based AI assistants
* AI support agents
* Internal documentation bots

---

## Future Improvements

Potential upgrades:

* Persistent database storage
* Metadata filtering
* Source citations in answers
* Web interface
* Multi-document support
* Conversational memory
* Re-ranking models
* Hybrid keyword + vector search

---

## Project Purpose

This is a learning-focused implementation designed to provide a clear, minimal understanding of how modern AI knowledge agents work.

It intentionally avoids heavy frameworks so you can understand the fundamentals.

---
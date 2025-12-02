import json
import os
from pathlib import Path

import faiss
import numpy as np
import tiktoken
from openai import OpenAI

PROJECT_ROOT = Path(__file__).resolve().parent.parent
DOCS_DIR = PROJECT_ROOT / "docs"
OUTPUT_DIR = PROJECT_ROOT / "data"
OPENAI_MODEL = "text-embedding-ada-002"
EMBED_DIM = 1536


def chunk_document(text, window=800, overlap=150):
    encoder = tiktoken.get_encoding("cl100k_base")
    tokens = encoder.encode(text)
    start = 0
    while start < len(tokens):
        end = min(len(tokens), start + window)
        chunk_tokens = tokens[start:end]
        chunk_text = encoder.decode(chunk_tokens)
        yield chunk_text
        start += window - overlap


def gather_docs():
    for md_file in DOCS_DIR.rglob("*.md"):
        if md_file.name.startswith("README"):
            continue
        yield md_file


def build_embeddings():
    client = OpenAI()
    encoder = tiktoken.get_encoding("cl100k_base")
    text_chunks = []
    metadata = []

    for doc_path in sorted(gather_docs()):
        body = doc_path.read_text(encoding="utf-8")
        for chunk in chunk_document(body):
            text_chunks.append(chunk)
            metadata.append(
                {
                    "path": str(doc_path.relative_to(PROJECT_ROOT)),
                    "source": doc_path.stem,
                }
            )

    embedded = []
    for i in range(0, len(text_chunks), 16):
        batch = text_chunks[i : i + 16]
        response = client.embeddings.create(model=OPENAI_MODEL, input=batch)
        embedded.extend([item.embedding for item in response.data])

    if len(embedded) != len(text_chunks):
        raise ValueError("Mismatch between chunks and embeddings.")

    return text_chunks, metadata, embedded


def build_vector_store():
    OUTPUT_DIR.mkdir(exist_ok=True)
    chunks, metadata, embeddings = build_embeddings()

    index = faiss.IndexFlatIP(EMBED_DIM)
    index.add(np.array(embeddings, dtype="float32"))
    faiss.write_index(index, str(OUTPUT_DIR / "physical_ai.index"))

    with (OUTPUT_DIR / "physical_ai_meta.jsonl").open("w", encoding="utf-8") as handle:
        for meta in metadata:
            handle.write(json.dumps(meta, ensure_ascii=False) + "\n")

    with (OUTPUT_DIR / "physical_ai_chunks.jsonl").open("w", encoding="utf-8") as handle:
        for chunk in chunks:
            handle.write(json.dumps({"text": chunk}, ensure_ascii=False) + "\n")

    print(f"Vector store saved to {OUTPUT_DIR}")


if __name__ == "__main__":
    if not os.environ.get("OPENAI_API_KEY"):
        raise EnvironmentError("Set OPENAI_API_KEY before running this script.")
    build_vector_store()

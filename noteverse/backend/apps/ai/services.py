"""
AI Service Layer — wraps Ollama + LangChain + ChromaDB.
All AI operations are handled here to keep views thin.
"""
import logging
from typing import Any

from django.conf import settings

logger = logging.getLogger('apps.ai')


def get_llm(model: str | None = None):
    """Return a configured Ollama LLM instance."""
    from langchain_ollama import OllamaLLM
    return OllamaLLM(
        base_url=settings.OLLAMA_BASE_URL,
        model=model or settings.OLLAMA_MODEL,
        temperature=0.7,
    )


def get_embeddings():
    """Return a sentence-transformer embeddings model."""
    from langchain_community.embeddings import HuggingFaceEmbeddings
    return HuggingFaceEmbeddings(model_name='all-MiniLM-L6-v2')


def get_chroma_client():
    """Return a ChromaDB HTTP client."""
    import chromadb
    return chromadb.HttpClient(host=settings.CHROMA_HOST, port=settings.CHROMA_PORT)


def summarize_note(content_text: str, model: str | None = None) -> str:
    """Generate a concise summary of note content."""
    llm = get_llm(model)
    prompt = (
        f'Summarize the following note in 3-5 concise sentences. '
        f'Focus on the key ideas and important details.\n\n'
        f'Note content:\n{content_text[:4000]}\n\nSummary:'
    )
    try:
        return llm.invoke(prompt).strip()
    except Exception as exc:
        logger.error('summarize_note failed: %s', exc)
        raise


def rewrite_note(content_text: str, style: str, model: str | None = None) -> str:
    """Rewrite note in a specified style."""
    style_prompts = {
        'professional': 'Rewrite this text in a professional, formal tone.',
        'simpler':      'Rewrite this text in simpler, easy-to-understand language.',
        'academic':     'Rewrite this text in an academic, scholarly style.',
        'shorter':      'Rewrite this text more concisely, keeping only the essential information.',
        'longer':       'Expand this text with more detail, examples, and explanation.',
    }
    instruction = style_prompts.get(style, 'Rewrite this text.')
    llm = get_llm(model)
    prompt = f'{instruction}\n\nOriginal text:\n{content_text[:4000]}\n\nRewritten:'
    try:
        return llm.invoke(prompt).strip()
    except Exception as exc:
        logger.error('rewrite_note failed: %s', exc)
        raise


def explain_concept(content_text: str, model: str | None = None) -> str:
    """Explain difficult concepts found in the note."""
    llm = get_llm(model)
    prompt = (
        f'Identify and explain the most complex or technical concepts in the following text. '
        f'Provide clear, beginner-friendly explanations.\n\n'
        f'Text:\n{content_text[:4000]}\n\nExplanations:'
    )
    try:
        return llm.invoke(prompt).strip()
    except Exception as exc:
        logger.error('explain_concept failed: %s', exc)
        raise


def generate_flashcards(content_text: str, count: int = 5, model: str | None = None) -> list[dict]:
    """Generate flashcard Q&A pairs from note content."""
    import json
    llm = get_llm(model)
    prompt = (
        f'Generate exactly {count} flashcards from the following text. '
        f'Return a JSON array like: [{{"front": "question", "back": "answer"}}].\n\n'
        f'Text:\n{content_text[:4000]}\n\nFlashcards JSON:'
    )
    try:
        result = llm.invoke(prompt).strip()
        # Extract JSON from response
        start = result.find('[')
        end   = result.rfind(']') + 1
        return json.loads(result[start:end])
    except Exception as exc:
        logger.error('generate_flashcards failed: %s', exc)
        raise


def generate_quiz(content_text: str, quiz_type: str = 'mcq', count: int = 5, model: str | None = None) -> list[dict]:
    """Generate quiz questions from note content."""
    import json
    llm = get_llm(model)

    if quiz_type == 'mcq':
        format_spec = '[{"question": "...", "options": ["A", "B", "C", "D"], "answer": "A", "explanation": "..."}]'
    elif quiz_type == 'true_false':
        format_spec = '[{"question": "...", "answer": "True/False", "explanation": "..."}]'
    else:
        format_spec = '[{"question": "...", "answer": "...", "explanation": "..."}]'

    prompt = (
        f'Generate {count} {quiz_type} quiz questions from the following text. '
        f'Return a JSON array in this format: {format_spec}\n\n'
        f'Text:\n{content_text[:4000]}\n\nQuiz JSON:'
    )
    try:
        result = llm.invoke(prompt).strip()
        start = result.find('[')
        end   = result.rfind(']') + 1
        return json.loads(result[start:end])
    except Exception as exc:
        logger.error('generate_quiz failed: %s', exc)
        raise


def generate_title(content_text: str, model: str | None = None) -> str:
    """Generate a note title from content."""
    llm = get_llm(model)
    prompt = (
        f'Generate a concise, descriptive title (max 10 words) for the following note. '
        f'Return only the title, no quotes.\n\nNote:\n{content_text[:2000]}\n\nTitle:'
    )
    try:
        return llm.invoke(prompt).strip().strip('"').strip("'")
    except Exception as exc:
        logger.error('generate_title failed: %s', exc)
        raise


def generate_tags(content_text: str, model: str | None = None) -> list[str]:
    """Generate relevant tags from note content."""
    import json
    llm = get_llm(model)
    prompt = (
        f'Generate 5-8 relevant tags for the following note. '
        f'Return a JSON array of lowercase tag strings, e.g. ["tag1", "tag2"].\n\n'
        f'Note:\n{content_text[:2000]}\n\nTags JSON:'
    )
    try:
        result = llm.invoke(prompt).strip()
        start = result.find('[')
        end   = result.rfind(']') + 1
        return json.loads(result[start:end])
    except Exception as exc:
        logger.error('generate_tags failed: %s', exc)
        raise


def rag_chat(user_id: str, query: str, workspace_id: str | None = None, model: str | None = None) -> dict[str, Any]:
    """
    Retrieval-Augmented Generation chat.
    Retrieves relevant notes from ChromaDB and answers based only on them.
    """
    from langchain.chains import RetrievalQA
    from langchain_community.vectorstores import Chroma

    embeddings = get_embeddings()
    client     = get_chroma_client()

    collection_name = f'user_{user_id}_notes'
    if workspace_id:
        collection_name = f'workspace_{workspace_id}_notes'

    try:
        vectorstore = Chroma(
            collection_name=collection_name,
            embedding_function=embeddings,
            client=client,
        )
        retriever = vectorstore.as_retriever(search_kwargs={'k': 5})
        llm = get_llm(model)

        qa_chain = RetrievalQA.from_chain_type(
            llm=llm,
            chain_type='stuff',
            retriever=retriever,
            return_source_documents=True,
        )
        result = qa_chain.invoke({'query': query})
        sources = [
            {'note_id': doc.metadata.get('note_id'), 'title': doc.metadata.get('title', '')}
            for doc in result.get('source_documents', [])
        ]
        return {'answer': result['result'], 'sources': sources}
    except Exception as exc:
        logger.error('rag_chat failed: %s', exc)
        raise


def index_note_embeddings(note_id: str, title: str, content_text: str, user_id: str, workspace_id: str):
    """Index a note's embeddings into ChromaDB."""
    from langchain.text_splitter import RecursiveCharacterTextSplitter
    from langchain_community.vectorstores import Chroma

    embeddings  = get_embeddings()
    client      = get_chroma_client()
    splitter    = RecursiveCharacterTextSplitter(chunk_size=500, chunk_overlap=50)
    chunks      = splitter.split_text(content_text)

    metadatas = [
        {'note_id': note_id, 'title': title, 'user_id': user_id, 'workspace_id': workspace_id}
        for _ in chunks
    ]

    for collection_name in [f'user_{user_id}_notes', f'workspace_{workspace_id}_notes']:
        try:
            Chroma.from_texts(
                texts=chunks,
                embedding=embeddings,
                metadatas=metadatas,
                client=client,
                collection_name=collection_name,
            )
        except Exception as exc:
            logger.warning('Failed to index to collection %s: %s', collection_name, exc)

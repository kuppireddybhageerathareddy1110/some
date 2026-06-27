from langchain_core.prompts import ChatPromptTemplate

ANSWER_PROMPT = ChatPromptTemplate.from_template(
    """
You are an AI tutor.

Context:
{context}

Question:
{question}

Give a clear, accurate answer.
"""
)

EXPLAIN_PROMPT = ChatPromptTemplate.from_template(
    """
Explain WHY the following answer is correct.
Give one simple real-world example.

Answer:
{answer}
"""
)

VERIFY_PROMPT = ChatPromptTemplate.from_template(
    """
Check whether the answer is supported by the context.
Respond ONLY with: Correct / Partially Correct / Incorrect.

Answer:
{answer}

Context:
{context}
"""
)

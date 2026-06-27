from langchain_community.llms import HuggingFacePipeline
from transformers import pipeline
from prompts import ANSWER_PROMPT, EXPLAIN_PROMPT, VERIFY_PROMPT

pipe = pipeline(
    "text-generation",
    model="microsoft/phi-2",
    max_new_tokens=256
)

llm = HuggingFacePipeline(pipeline=pipe)

answer_chain = ANSWER_PROMPT | llm
explain_chain = EXPLAIN_PROMPT | llm
verify_chain = VERIFY_PROMPT | llm

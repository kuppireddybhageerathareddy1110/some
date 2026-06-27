from langgraph.graph import StateGraph
from .rag_chain import run_rag

class AgentState(dict):
    question: str
    answer: str

def rag_agent(state: AgentState):
    answer = run_rag(state["question"])
    return {"answer": answer}

graph = StateGraph(AgentState)
graph.add_node("rag_agent", rag_agent)
graph.set_entry_point("rag_agent")
graph.set_finish_point("rag_agent")

agent_app = graph.compile()

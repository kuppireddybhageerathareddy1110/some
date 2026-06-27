"""
NEXUS - Universal AI Agent Platform
Token-Efficient • Multi-Provider • Production-Ready

Version: 1.0.0
Author: NEXUS Contributors
License: MIT

Quick Start:
    from nexus import ResearchAgent, ExecutionConfig
    
    config = ExecutionConfig(provider="groq", caveman_mode=True)
    agent = ResearchAgent(config)
    result = agent.run("Your research goal")
"""

__version__ = "1.0.0"
__author__ = "NEXUS Contributors"
__license__ = "MIT"

# Core imports
from nexus_core import (
    # Configuration
    ExecutionConfig,
    ExecutionTrace,
    
    # Provider Factory & Base Classes
    ProviderFactory,
    LLMProvider,
    GroqProvider,
    AnthropicProvider,
    OpenAIProvider,
    
    # Prompt Templates
    PromptTemplate,
    
    # Agent Base & Implementations
    NexusAgent,
    ResearchAgent,
    AnalysisAgent,
    CompressionAgent,
)

# Public API
__all__ = [
    # Version info
    "__version__",
    "__author__",
    "__license__",
    
    # Configuration
    "ExecutionConfig",
    "ExecutionTrace",
    
    # Providers
    "ProviderFactory",
    "LLMProvider",
    "GroqProvider",
    "AnthropicProvider",
    "OpenAIProvider",
    
    # Templates
    "PromptTemplate",
    
    # Agents
    "NexusAgent",
    "ResearchAgent",
    "AnalysisAgent",
    "CompressionAgent",
]

# Convenience function
def create_agent(agent_type: str, provider: str = "groq", caveman_mode: bool = True, **kwargs):
    """
    Convenience function to create agents.
    
    Args:
        agent_type: "research", "analysis", or "compression"
        provider: "groq", "anthropic", or "openai"
        caveman_mode: Use ultra-efficient prompts
        **kwargs: Additional config parameters
    
    Returns:
        Configured agent instance
    
    Example:
        agent = create_agent("research", provider="groq")
        result = agent.run("My research goal")
    """
    config = ExecutionConfig(
        provider=provider,
        caveman_mode=caveman_mode,
        **kwargs
    )
    
    agent_map = {
        "research": ResearchAgent,
        "analysis": AnalysisAgent,
        "compression": CompressionAgent,
    }
    
    agent_class = agent_map.get(agent_type.lower())
    if not agent_class:
        raise ValueError(f"Unknown agent type: {agent_type}. Choose from: {list(agent_map.keys())}")
    
    return agent_class(config)


__all__.append("create_agent")

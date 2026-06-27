"""
NEXUS - Unified AI Agent Platform
Efficiently harnesses multiple LLM providers for research, analysis, and optimization.

Features:
- Multi-provider LLM support (Groq, Anthropic, OpenAI)
- Token-efficient caveman mode (75% reduction)
- Plan-execute-reflect agent pattern
- Real-time token tracking and metrics
- Production-ready API and CLI

Version: 2.0.0
"""

__version__ = "2.0.0"
__author__ = "NEXUS Team"
__license__ = "MIT"

# Export main classes
from .agents import Agent, ResearchAgent, AnalysisAgent, CompressionAgent
from .providers import LLMProvider, ProviderFactory, GroqProvider, AnthropicProvider, OpenAIProvider
from .utils import ExecutionConfig, ExecutionTrace, TraceCollector, PromptTemplate

__all__ = [
    # Agents
    "Agent",
    "ResearchAgent",
    "AnalysisAgent",
    "CompressionAgent",
    # Providers
    "LLMProvider",
    "ProviderFactory",
    "GroqProvider",
    "AnthropicProvider",
    "OpenAIProvider",
    # Utils
    "ExecutionConfig",
    "ExecutionTrace",
    "TraceCollector",
    "PromptTemplate",
]

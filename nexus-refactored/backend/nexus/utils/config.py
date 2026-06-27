"""
Configuration and execution settings for NEXUS agents.
"""

from dataclasses import dataclass
from typing import Optional
from datetime import datetime


@dataclass
class ExecutionConfig:
    """Central configuration for agent execution."""
    
    provider: str = "groq"  # groq, anthropic, openai
    model: Optional[str] = None
    max_iterations: int = 10
    caveman_mode: bool = True  # 75% token efficiency
    temperature: float = 0.7
    timeout_seconds: int = 300
    log_tokens: bool = True
    enable_caching: bool = True
    
    def __post_init__(self):
        """Validate configuration."""
        if self.provider not in ["groq", "anthropic", "openai"]:
            raise ValueError(f"Unknown provider: {self.provider}")
        if not 0 <= self.temperature <= 1:
            raise ValueError("Temperature must be between 0 and 1")


@dataclass
class ExecutionTrace:
    """Complete trace of single execution."""
    
    phase: str
    timestamp: str
    tokens_input: int
    tokens_output: int
    latency_ms: float
    success: bool
    error: Optional[str] = None
    
    @classmethod
    def now(cls, phase: str, tokens_in: int, tokens_out: int, latency_ms: float, success: bool = True, error: Optional[str] = None):
        """Create trace with current timestamp."""
        return cls(
            phase=phase,
            timestamp=datetime.now().isoformat(),
            tokens_input=tokens_in,
            tokens_output=tokens_out,
            latency_ms=latency_ms,
            success=success,
            error=error
        )


class TraceCollector:
    """Collect and manage execution traces."""
    
    def __init__(self):
        self.traces = []
        self.total_tokens_in = 0
        self.total_tokens_out = 0
    
    def add(self, trace: ExecutionTrace):
        """Add a trace."""
        self.traces.append(trace)
        self.total_tokens_in += trace.tokens_input
        self.total_tokens_out += trace.tokens_output
    
    def summary(self):
        """Get summary of traces."""
        return {
            "trace_count": len(self.traces),
            "total_tokens_in": self.total_tokens_in,
            "total_tokens_out": self.total_tokens_out,
            "total_tokens": self.total_tokens_in + self.total_tokens_out,
            "avg_latency_ms": sum(t.latency_ms for t in self.traces) / len(self.traces) if self.traces else 0
        }

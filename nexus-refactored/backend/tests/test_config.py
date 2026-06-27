"""
Tests for NEXUS configuration module.
"""

import pytest
from nexus.utils.config import ExecutionConfig, ExecutionTrace, TraceCollector
from datetime import datetime


class TestExecutionConfig:
    """Test ExecutionConfig dataclass."""
    
    def test_default_config(self):
        """Test default configuration."""
        config = ExecutionConfig()
        assert config.provider == "groq"
        assert config.caveman_mode is True
        assert config.temperature == 0.7
        assert config.max_iterations == 10
    
    def test_custom_config(self):
        """Test custom configuration."""
        config = ExecutionConfig(
            provider="anthropic",
            caveman_mode=False,
            temperature=0.5,
            max_iterations=20
        )
        assert config.provider == "anthropic"
        assert config.caveman_mode is False
        assert config.temperature == 0.5
        assert config.max_iterations == 20
    
    def test_invalid_provider(self):
        """Test invalid provider raises error."""
        with pytest.raises(ValueError):
            ExecutionConfig(provider="invalid_provider")
    
    def test_invalid_temperature(self):
        """Test invalid temperature raises error."""
        with pytest.raises(ValueError):
            ExecutionConfig(temperature=1.5)
        
        with pytest.raises(ValueError):
            ExecutionConfig(temperature=-0.1)


class TestExecutionTrace:
    """Test ExecutionTrace dataclass."""
    
    def test_trace_creation(self):
        """Test creating a trace."""
        trace = ExecutionTrace(
            phase="test",
            timestamp="2024-01-01T00:00:00",
            tokens_input=100,
            tokens_output=50,
            latency_ms=150.5,
            success=True
        )
        assert trace.phase == "test"
        assert trace.tokens_input == 100
        assert trace.tokens_output == 50
        assert trace.latency_ms == 150.5
        assert trace.success is True
    
    def test_trace_with_error(self):
        """Test trace with error."""
        trace = ExecutionTrace(
            phase="test",
            timestamp="2024-01-01T00:00:00",
            tokens_input=0,
            tokens_output=0,
            latency_ms=0,
            success=False,
            error="Test error"
        )
        assert trace.success is False
        assert trace.error == "Test error"
    
    def test_trace_now(self):
        """Test creating trace with current timestamp."""
        trace = ExecutionTrace.now("test", 100, 50, 150.5)
        assert trace.phase == "test"
        assert trace.tokens_input == 100
        assert trace.tokens_output == 50
        assert trace.success is True
        assert trace.error is None
        # Check that timestamp is valid ISO format
        assert "T" in trace.timestamp


class TestTraceCollector:
    """Test TraceCollector class."""
    
    def test_collector_initialization(self):
        """Test collector initialization."""
        collector = TraceCollector()
        assert collector.traces == []
        assert collector.total_tokens_in == 0
        assert collector.total_tokens_out == 0
    
    def test_add_trace(self):
        """Test adding traces."""
        collector = TraceCollector()
        trace1 = ExecutionTrace.now("phase1", 100, 50, 100)
        trace2 = ExecutionTrace.now("phase2", 200, 100, 200)
        
        collector.add(trace1)
        collector.add(trace2)
        
        assert len(collector.traces) == 2
        assert collector.total_tokens_in == 300
        assert collector.total_tokens_out == 150
    
    def test_summary(self):
        """Test summary generation."""
        collector = TraceCollector()
        trace1 = ExecutionTrace.now("phase1", 100, 50, 100)
        trace2 = ExecutionTrace.now("phase2", 200, 100, 200)
        
        collector.add(trace1)
        collector.add(trace2)
        
        summary = collector.summary()
        assert summary["trace_count"] == 2
        assert summary["total_tokens_in"] == 300
        assert summary["total_tokens_out"] == 150
        assert summary["total_tokens"] == 450
        assert summary["avg_latency_ms"] == 150.0


if __name__ == "__main__":
    pytest.main([__file__, "-v"])

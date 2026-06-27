"""
Tests for NEXUS agents module.
"""

import pytest
from nexus.agents.base import Agent
from nexus.agents.implementations import ResearchAgent, AnalysisAgent, CompressionAgent
from nexus.utils.config import ExecutionConfig
from unittest.mock import MagicMock, patch


class MockAgent(Agent):
    """Mock agent for testing base class."""
    pass


class TestAgentBase:
    """Test Agent base class."""
    
    def test_agent_initialization(self):
        """Test agent initialization."""
        config = ExecutionConfig(provider="groq")
        agent = MockAgent(config)
        
        assert agent.config.provider == "groq"
        assert agent.execution_history == []
        assert len(agent.trace_collector.traces) == 0
    
    def test_execution_history(self):
        """Test execution history management."""
        config = ExecutionConfig(provider="groq")
        agent = MockAgent(config)
        
        assert agent.get_history() == []
        agent.clear_history()
        assert agent.get_history() == []


class TestResearchAgent:
    """Test ResearchAgent class."""
    
    def test_research_agent_initialization(self):
        """Test research agent initialization."""
        config = ExecutionConfig(provider="groq")
        agent = ResearchAgent(config)
        
        assert agent.config.provider == "groq"
        assert isinstance(agent, Agent)
    
    @patch('nexus.providers.implementations.GroqProvider.complete')
    def test_research_agent_plan(self, mock_complete):
        """Test research agent planning phase."""
        # Mock the complete method
        mock_complete.return_value = ("Plan: Step 1, Step 2", 100, 50, 150)
        
        config = ExecutionConfig(provider="groq")
        agent = ResearchAgent(config)
        
        result = agent.plan("Test topic")
        
        assert result is not None
        assert len(agent.trace_collector.traces) == 1


class TestAnalysisAgent:
    """Test AnalysisAgent class."""
    
    def test_analysis_agent_initialization(self):
        """Test analysis agent initialization."""
        config = ExecutionConfig(provider="groq")
        agent = AnalysisAgent(config)
        
        assert agent.config.provider == "groq"
        assert isinstance(agent, Agent)
    
    @patch('nexus.providers.implementations.GroqProvider.complete')
    def test_analyze_method(self, mock_complete):
        """Test analyze method."""
        mock_complete.return_value = ("Analysis result", 200, 100, 200)
        
        config = ExecutionConfig(provider="groq")
        agent = AnalysisAgent(config)
        
        result = agent.analyze("Test problem")
        
        assert "problem" in result
        assert result["problem"] == "Test problem"
        assert "analysis" in result
        assert "metrics" in result


class TestCompressionAgent:
    """Test CompressionAgent class."""
    
    def test_compression_agent_initialization(self):
        """Test compression agent initialization."""
        config = ExecutionConfig(provider="groq")
        agent = CompressionAgent(config)
        
        assert agent.config.provider == "groq"
        assert isinstance(agent, Agent)
    
    @patch('nexus.providers.implementations.GroqProvider.complete')
    def test_compress_method(self, mock_complete):
        """Test compress method."""
        mock_complete.return_value = ("Compressed", 150, 20, 120)
        
        config = ExecutionConfig(provider="groq")
        agent = CompressionAgent(config)
        
        result = agent.compress("Very long text here", target_ratio=0.3)
        
        assert "original_length" in result
        assert "compressed_length" in result
        assert "compression_ratio" in result
        assert "compressed" in result
        assert "metrics" in result
    
    @patch('nexus.providers.implementations.GroqProvider.complete')
    def test_summarize_method(self, mock_complete):
        """Test summarize method."""
        mock_complete.return_value = ("Summary", 100, 30, 100)
        
        config = ExecutionConfig(provider="groq")
        agent = CompressionAgent(config)
        
        result = agent.summarize("Long content", style="bullets")
        
        assert "style" in result
        assert result["style"] == "bullets"
        assert "summary" in result
        assert "metrics" in result


if __name__ == "__main__":
    pytest.main([__file__, "-v"])

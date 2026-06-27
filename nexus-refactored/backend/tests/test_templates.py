"""
Tests for NEXUS prompt templates module.
"""

import pytest
from nexus.utils.templates import PromptTemplate


class TestPromptTemplate:
    """Test PromptTemplate class."""
    
    def test_caveman_prompt_reduction(self):
        """Test that caveman mode reduces token usage."""
        verbose = "Please explain your reasoning step by step. In conclusion, I would like to point out that the fact that this is important cannot be overstated."
        caveman = PromptTemplate.caveman_prompt(verbose)

        # Caveman version should be shorter (many replacements applied)
        assert len(caveman) < len(verbose)
        # Should contain fewer words
        assert len(caveman.split()) < len(verbose.split())
    
    def test_caveman_prompt_replacements(self):
        """Test specific replacements in caveman mode."""
        prompt = "Please explain your reasoning step by step: analyze carefully"
        caveman = PromptTemplate.caveman_prompt(prompt)
        
        assert "Reason:" in caveman
        assert "analyze" in caveman
        assert "Please" not in caveman
        assert "step by step" not in caveman
    
    def test_research_prompt_caveman(self):
        """Test caveman research prompt."""
        prompt = PromptTemplate.research_prompt_caveman()
        assert "Analyze:" in prompt
        assert "Steps:" in prompt
        assert "Format:" in prompt
    
    def test_research_prompt_full(self):
        """Test full research prompt."""
        prompt = PromptTemplate.research_prompt_full()
        assert "comprehensively" in prompt
        assert "Please analyze" in prompt
        assert "Please provide" in prompt
    
    def test_analysis_prompt_caveman(self):
        """Test caveman analysis prompt."""
        prompt = PromptTemplate.analysis_prompt_caveman()
        assert "Analyze:" in prompt
        assert "Problem" in prompt
        assert "Format:" in prompt
    
    def test_analysis_prompt_full(self):
        """Test full analysis prompt."""
        prompt = PromptTemplate.analysis_prompt_full()
        assert "comprehensive analysis" in prompt
        assert "Problem statement" in prompt
    
    def test_compression_prompt_caveman(self):
        """Test caveman compression prompt."""
        prompt = PromptTemplate.compression_prompt_caveman()
        assert "Compress" in prompt
        assert "essentials" in prompt
    
    def test_compression_prompt_full(self):
        """Test full compression prompt."""
        prompt = PromptTemplate.compression_prompt_full()
        assert "summarize and compress" in prompt
        assert "preserving" in prompt
    
    def test_get_prompt_research_caveman(self):
        """Test getting research prompt in caveman mode."""
        prompt = PromptTemplate.get_prompt("caveman", "research", topic="AI")
        assert "Analyze:" in prompt
        assert "AI" in prompt
    
    def test_get_prompt_research_full(self):
        """Test getting research prompt in full mode."""
        prompt = PromptTemplate.get_prompt("full", "research", topic="AI")
        assert "comprehensively" in prompt
        assert "AI" in prompt
    
    def test_get_prompt_analysis_caveman(self):
        """Test getting analysis prompt in caveman mode."""
        prompt = PromptTemplate.get_prompt("caveman", "analysis", topic="Problem X")
        assert "Analyze:" in prompt
        assert "Problem X" in prompt
    
    def test_get_prompt_compression_caveman(self):
        """Test getting compression prompt in caveman mode."""
        prompt = PromptTemplate.get_prompt("caveman", "compression", content="Long text")
        assert "Compress" in prompt
        assert "Long text" in prompt
    
    def test_get_invalid_template(self):
        """Test invalid template raises error."""
        with pytest.raises(ValueError):
            PromptTemplate.get_prompt("caveman", "invalid_template")
    
    def test_system_prompt_caveman(self):
        """Test system prompt in caveman mode."""
        prompt = PromptTemplate.system_prompt_caveman()
        assert "NEXUS" in prompt
        assert "efficient" in prompt
        assert "concise" in prompt
    
    def test_system_prompt_full(self):
        """Test system prompt in full mode."""
        prompt = PromptTemplate.system_prompt_full()
        assert "NEXUS" in prompt
        assert "comprehensive" in prompt
        assert "thorough" in prompt


if __name__ == "__main__":
    pytest.main([__file__, "-v"])

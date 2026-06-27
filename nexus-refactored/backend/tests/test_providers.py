"""
Tests for NEXUS providers module.
"""

import pytest
from nexus.providers.base import LLMProvider, ProviderFactory
from nexus.providers.implementations import GroqProvider, AnthropicProvider, OpenAIProvider
from nexus.utils.config import ExecutionConfig


class TestProviderFactory:
    """Test ProviderFactory class."""
    
    def test_list_providers(self):
        """Test listing available providers."""
        providers = ProviderFactory.list_providers()
        assert "groq" in providers
        assert "anthropic" in providers
        assert "openai" in providers
        assert len(providers) == 3
    
    def test_create_groq_provider(self):
        """Test creating Groq provider."""
        config = ExecutionConfig(provider="groq")
        provider = ProviderFactory.create(config)
        assert isinstance(provider, GroqProvider)
        assert provider.config.provider == "groq"
    
    def test_create_anthropic_provider(self):
        """Test creating Anthropic provider."""
        config = ExecutionConfig(provider="anthropic")
        provider = ProviderFactory.create(config)
        assert isinstance(provider, AnthropicProvider)
        assert provider.config.provider == "anthropic"
    
    def test_create_openai_provider(self):
        """Test creating OpenAI provider."""
        config = ExecutionConfig(provider="openai")
        provider = ProviderFactory.create(config)
        assert isinstance(provider, OpenAIProvider)
        assert provider.config.provider == "openai"
    
    def test_invalid_provider(self):
        """Test creating invalid provider raises error."""
        with pytest.raises(ValueError, match="Unknown provider"):
            ExecutionConfig(provider="invalid")


class TestGroqProvider:
    """Test GroqProvider class."""
    
    def test_provider_initialization(self):
        """Test Groq provider initialization."""
        config = ExecutionConfig(provider="groq")
        provider = GroqProvider(config)
        assert provider.config.provider == "groq"
        assert provider.get_provider_name() == "GroqProvider"
    
    def test_default_model(self):
        """Test default model is set."""
        config = ExecutionConfig(provider="groq")
        provider = GroqProvider(config)
        assert provider.config.model == "mixtral-8x7b-32768"
    
    def test_custom_model(self):
        """Test custom model can be set."""
        config = ExecutionConfig(provider="groq", model="custom-model")
        provider = GroqProvider(config)
        assert provider.config.model == "custom-model"


class TestAnthropicProvider:
    """Test AnthropicProvider class."""
    
    def test_provider_initialization(self):
        """Test Anthropic provider initialization."""
        config = ExecutionConfig(provider="anthropic")
        provider = AnthropicProvider(config)
        assert provider.config.provider == "anthropic"
        assert provider.get_provider_name() == "AnthropicProvider"
    
    def test_default_model(self):
        """Test default model is set."""
        config = ExecutionConfig(provider="anthropic")
        provider = AnthropicProvider(config)
        assert "claude" in provider.config.model.lower()


class TestOpenAIProvider:
    """Test OpenAIProvider class."""
    
    def test_provider_initialization(self):
        """Test OpenAI provider initialization."""
        config = ExecutionConfig(provider="openai")
        provider = OpenAIProvider(config)
        assert provider.config.provider == "openai"
        assert provider.get_provider_name() == "OpenAIProvider"
    
    def test_default_model(self):
        """Test default model is set."""
        config = ExecutionConfig(provider="openai")
        provider = OpenAIProvider(config)
        assert provider.config.model == "gpt-4o-mini"


class TestLLMProviderBase:
    """Test LLMProvider base class."""
    
    def test_set_api_key(self):
        """Test setting API key."""
        config = ExecutionConfig(provider="groq")
        provider = GroqProvider(config)
        
        assert not provider.validate_api_key()
        provider.set_api_key("test-key")
        assert provider.api_key == "test-key"
        assert provider.validate_api_key()


if __name__ == "__main__":
    pytest.main([__file__, "-v"])

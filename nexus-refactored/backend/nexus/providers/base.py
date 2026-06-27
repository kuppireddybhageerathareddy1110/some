"""
Base LLM provider interface and factory.
"""

from abc import ABC, abstractmethod
from typing import Tuple, Optional
from ..utils.config import ExecutionConfig, ExecutionTrace, TraceCollector
import time


class LLMProvider(ABC):
    """Abstract base class for LLM providers."""
    
    def __init__(self, config: ExecutionConfig):
        self.config = config
        self.api_key: Optional[str] = None
    
    @abstractmethod
    def complete(self, prompt: str, system_prompt: str = None) -> Tuple[str, int, int, float]:
        """
        Generate completion.
        
        Args:
            prompt: User prompt
            system_prompt: System message
            
        Returns:
            Tuple of (response, tokens_in, tokens_out, latency_ms)
        """
        pass
    
    @abstractmethod
    def stream(self, prompt: str, system_prompt: str = None):
        """Stream completion."""
        pass
    
    def set_api_key(self, api_key: str):
        """Set API key."""
        self.api_key = api_key
    
    def validate_api_key(self) -> bool:
        """Validate API key is set."""
        return self.api_key is not None
    
    def get_provider_name(self) -> str:
        """Get provider name."""
        return self.__class__.__name__


class ProviderFactory:
    """Factory for creating LLM providers."""
    
    _providers = {}
    
    @classmethod
    def register(cls, name: str, provider_class):
        """Register a provider."""
        cls._providers[name] = provider_class
    
    @classmethod
    def create(cls, config: ExecutionConfig) -> LLMProvider:
        """Create a provider instance."""
        if config.provider not in cls._providers:
            raise ValueError(f"Unknown provider: {config.provider}")
        
        provider_class = cls._providers[config.provider]
        return provider_class(config)
    
    @classmethod
    def list_providers(cls) -> list:
        """List available providers."""
        return list(cls._providers.keys())

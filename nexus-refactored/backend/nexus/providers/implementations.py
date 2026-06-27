"""
LLM provider implementations (Groq, Anthropic, OpenAI).
"""

import os
import time
from typing import Tuple, Optional
from .base import LLMProvider, ProviderFactory
from ..utils.config import ExecutionConfig


class GroqProvider(LLMProvider):
    """Groq API provider (fastest, cheapest)."""
    
    def __init__(self, config: ExecutionConfig):
        super().__init__(config)
        self.api_key = os.getenv("GROQ_API_KEY")
        self.base_url = "https://api.groq.com/openai/v1"
        
        # Default model if not specified
        if not self.config.model:
            self.config.model = "mixtral-8x7b-32768"
    
    def complete(self, prompt: str, system_prompt: str = None) -> Tuple[str, int, int, float]:
        """Generate completion using Groq API."""
        if not self.validate_api_key():
            raise RuntimeError("GROQ_API_KEY not set")
        
        try:
            from groq import Groq
        except ImportError:
            raise ImportError("groq not installed. Run: pip install groq")
        
        client = Groq(api_key=self.api_key)
        start = time.time()
        
        messages = []
        if system_prompt:
            messages.append({"role": "system", "content": system_prompt})
        messages.append({"role": "user", "content": prompt})
        
        response = client.chat.completions.create(
            model=self.config.model,
            messages=messages,
            temperature=self.config.temperature,
            max_tokens=2000,
        )
        
        latency_ms = (time.time() - start) * 1000
        
        completion_text = response.choices[0].message.content
        tokens_in = response.usage.prompt_tokens
        tokens_out = response.usage.completion_tokens
        
        return completion_text, tokens_in, tokens_out, latency_ms
    
    def stream(self, prompt: str, system_prompt: str = None):
        """Stream completion from Groq."""
        if not self.validate_api_key():
            raise RuntimeError("GROQ_API_KEY not set")
        
        try:
            from groq import Groq
        except ImportError:
            raise ImportError("groq not installed. Run: pip install groq")
        
        client = Groq(api_key=self.api_key)
        
        messages = []
        if system_prompt:
            messages.append({"role": "system", "content": system_prompt})
        messages.append({"role": "user", "content": prompt})
        
        stream = client.chat.completions.create(
            model=self.config.model,
            messages=messages,
            temperature=self.config.temperature,
            stream=True,
        )
        
        for chunk in stream:
            if chunk.choices[0].delta.content:
                yield chunk.choices[0].delta.content


class AnthropicProvider(LLMProvider):
    """Anthropic Claude API provider."""
    
    def __init__(self, config: ExecutionConfig):
        super().__init__(config)
        self.api_key = os.getenv("ANTHROPIC_API_KEY")
        
        # Default model if not specified
        if not self.config.model:
            self.config.model = "claude-3-5-sonnet-20241022"
    
    def complete(self, prompt: str, system_prompt: str = None) -> Tuple[str, int, int, float]:
        """Generate completion using Anthropic API."""
        if not self.validate_api_key():
            raise RuntimeError("ANTHROPIC_API_KEY not set")
        
        try:
            import anthropic
        except ImportError:
            raise ImportError("anthropic not installed. Run: pip install anthropic")
        
        client = anthropic.Anthropic(api_key=self.api_key)
        start = time.time()
        
        message = client.messages.create(
            model=self.config.model,
            max_tokens=2000,
            system=system_prompt if system_prompt else "You are a helpful assistant.",
            messages=[{"role": "user", "content": prompt}],
            temperature=self.config.temperature,
        )
        
        latency_ms = (time.time() - start) * 1000
        
        completion_text = message.content[0].text
        tokens_in = message.usage.input_tokens
        tokens_out = message.usage.output_tokens
        
        return completion_text, tokens_in, tokens_out, latency_ms
    
    def stream(self, prompt: str, system_prompt: str = None):
        """Stream completion from Anthropic."""
        if not self.validate_api_key():
            raise RuntimeError("ANTHROPIC_API_KEY not set")
        
        try:
            import anthropic
        except ImportError:
            raise ImportError("anthropic not installed. Run: pip install anthropic")
        
        client = anthropic.Anthropic(api_key=self.api_key)
        
        with client.messages.stream(
            model=self.config.model,
            max_tokens=2000,
            system=system_prompt if system_prompt else "You are a helpful assistant.",
            messages=[{"role": "user", "content": prompt}],
            temperature=self.config.temperature,
        ) as stream:
            for text in stream.text_stream:
                yield text


class OpenAIProvider(LLMProvider):
    """OpenAI API provider."""
    
    def __init__(self, config: ExecutionConfig):
        super().__init__(config)
        self.api_key = os.getenv("OPENAI_API_KEY")
        
        # Default model if not specified
        if not self.config.model:
            self.config.model = "gpt-4o-mini"
    
    def complete(self, prompt: str, system_prompt: str = None) -> Tuple[str, int, int, float]:
        """Generate completion using OpenAI API."""
        if not self.validate_api_key():
            raise RuntimeError("OPENAI_API_KEY not set")
        
        try:
            from openai import OpenAI
        except ImportError:
            raise ImportError("openai not installed. Run: pip install openai")
        
        client = OpenAI(api_key=self.api_key)
        start = time.time()
        
        messages = []
        if system_prompt:
            messages.append({"role": "system", "content": system_prompt})
        messages.append({"role": "user", "content": prompt})
        
        response = client.chat.completions.create(
            model=self.config.model,
            messages=messages,
            temperature=self.config.temperature,
            max_tokens=2000,
        )
        
        latency_ms = (time.time() - start) * 1000
        
        completion_text = response.choices[0].message.content
        tokens_in = response.usage.prompt_tokens
        tokens_out = response.usage.completion_tokens
        
        return completion_text, tokens_in, tokens_out, latency_ms
    
    def stream(self, prompt: str, system_prompt: str = None):
        """Stream completion from OpenAI."""
        if not self.validate_api_key():
            raise RuntimeError("OPENAI_API_KEY not set")
        
        try:
            from openai import OpenAI
        except ImportError:
            raise ImportError("openai not installed. Run: pip install openai")
        
        client = OpenAI(api_key=self.api_key)
        
        messages = []
        if system_prompt:
            messages.append({"role": "system", "content": system_prompt})
        messages.append({"role": "user", "content": prompt})
        
        stream = client.chat.completions.create(
            model=self.config.model,
            messages=messages,
            temperature=self.config.temperature,
            stream=True,
        )
        
        for chunk in stream:
            if chunk.choices[0].delta.content:
                yield chunk.choices[0].delta.content


# Register providers
ProviderFactory.register("groq", GroqProvider)
ProviderFactory.register("anthropic", AnthropicProvider)
ProviderFactory.register("openai", OpenAIProvider)

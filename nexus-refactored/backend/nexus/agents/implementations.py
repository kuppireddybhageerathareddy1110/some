"""
Specialized agent implementations: Research, Analysis, Compression.
"""

from typing import Dict, Any
from .base import Agent
from ..utils.config import ExecutionConfig
from ..utils.templates import PromptTemplate


class ResearchAgent(Agent):
    """Agent for comprehensive research tasks."""
    
    def plan(self, topic: str) -> str:
        """Plan research approach."""
        system_prompt = PromptTemplate.system_prompt_caveman() if self.config.caveman_mode else PromptTemplate.system_prompt_full()
        
        prompt = PromptTemplate.get_prompt(
            "caveman" if self.config.caveman_mode else "full",
            "research",
            topic=topic
        )
        
        response, tokens_in, tokens_out, latency = self.provider.complete(prompt, system_prompt)
        
        from ..utils.config import ExecutionTrace
        trace = ExecutionTrace.now("plan_research", tokens_in, tokens_out, latency, True)
        self.trace_collector.add(trace)
        
        return response
    
    def research(self, topic: str, depth: str = "medium") -> Dict[str, Any]:
        """Execute research with specified depth."""
        task = f"Research: {topic} (Depth: {depth})"
        return self.run(task)


class AnalysisAgent(Agent):
    """Agent for analytical tasks."""
    
    def analyze(self, problem: str) -> Dict[str, Any]:
        """Analyze a problem comprehensively."""
        system_prompt = PromptTemplate.system_prompt_caveman() if self.config.caveman_mode else PromptTemplate.system_prompt_full()
        
        prompt = PromptTemplate.get_prompt(
            "caveman" if self.config.caveman_mode else "full",
            "analysis",
            topic=problem
        )
        
        response, tokens_in, tokens_out, latency = self.provider.complete(prompt, system_prompt)
        
        from ..utils.config import ExecutionTrace
        trace = ExecutionTrace.now("analyze", tokens_in, tokens_out, latency, True)
        self.trace_collector.add(trace)
        
        result = {
            "problem": problem,
            "analysis": response,
            "metrics": self.trace_collector.summary(),
            "mode": "caveman" if self.config.caveman_mode else "verbose"
        }
        
        self.execution_history.append(result)
        return result


class CompressionAgent(Agent):
    """Agent for content compression and summarization."""
    
    def compress(self, content: str, target_ratio: float = 0.5) -> Dict[str, Any]:
        """Compress content to target ratio."""
        system_prompt = PromptTemplate.system_prompt_caveman() if self.config.caveman_mode else PromptTemplate.system_prompt_full()
        
        prompt = PromptTemplate.get_prompt(
            "caveman" if self.config.caveman_mode else "full",
            "compression",
            content=content
        )
        
        prompt += f"\n\nTarget compression ratio: {target_ratio} (max {int(len(content) * target_ratio)} chars)"
        
        response, tokens_in, tokens_out, latency = self.provider.complete(prompt, system_prompt)
        
        from ..utils.config import ExecutionTrace
        trace = ExecutionTrace.now("compress", tokens_in, tokens_out, latency, True)
        self.trace_collector.add(trace)
        
        result = {
            "original_length": len(content),
            "compressed_length": len(response),
            "compression_ratio": len(response) / len(content),
            "target_ratio": target_ratio,
            "original": content[:200] + "..." if len(content) > 200 else content,
            "compressed": response,
            "metrics": self.trace_collector.summary(),
            "efficiency": "75%" if self.config.caveman_mode else "Full"
        }
        
        self.execution_history.append(result)
        return result
    
    def summarize(self, content: str, style: str = "bullets") -> Dict[str, Any]:
        """Summarize content in specified style."""
        system_prompt = f"You are a summarization expert. Provide summary in {style} format."
        
        prompt = f"""Summarize the following in {style} format:

{content}

Keep it concise and capture key points."""
        
        response, tokens_in, tokens_out, latency = self.provider.complete(prompt, system_prompt)
        
        from ..utils.config import ExecutionTrace
        trace = ExecutionTrace.now("summarize", tokens_in, tokens_out, latency, True)
        self.trace_collector.add(trace)
        
        result = {
            "style": style,
            "summary": response,
            "metrics": self.trace_collector.summary()
        }
        
        self.execution_history.append(result)
        return result

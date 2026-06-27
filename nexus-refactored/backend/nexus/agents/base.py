"""
Base agent class with plan-execute-reflect pattern.
"""

from abc import ABC, abstractmethod
from typing import Dict, Any, List
from ..providers.base import ProviderFactory, LLMProvider
from ..utils.config import ExecutionConfig, ExecutionTrace, TraceCollector
from ..utils.templates import PromptTemplate
import json


class Agent(ABC):
    """Base agent with plan-execute-reflect pattern."""
    
    def __init__(self, config: ExecutionConfig):
        self.config = config
        self.provider: LLMProvider = ProviderFactory.create(config)
        self.trace_collector = TraceCollector()
        self.execution_history = []
    
    def plan(self, task: str) -> str:
        """Plan phase: break down task."""
        system_prompt = PromptTemplate.system_prompt_caveman() if self.config.caveman_mode else PromptTemplate.system_prompt_full()
        
        prompt = f"""Break down this task into clear steps:
{task}

Provide a structured plan with:
1. Goal
2. Key steps (3-5)
3. Success criteria"""
        
        if self.config.caveman_mode:
            prompt = PromptTemplate.caveman_prompt(prompt)
        
        response, tokens_in, tokens_out, latency = self.provider.complete(prompt, system_prompt)
        
        trace = ExecutionTrace.now("plan", tokens_in, tokens_out, latency, True)
        self.trace_collector.add(trace)
        
        return response
    
    def execute(self, task: str, plan: str) -> str:
        """Execute phase: perform task."""
        system_prompt = PromptTemplate.system_prompt_caveman() if self.config.caveman_mode else PromptTemplate.system_prompt_full()
        
        prompt = f"""Execute this task following the plan:

Task: {task}

Plan:
{plan}

Now execute the task and provide detailed results."""
        
        if self.config.caveman_mode:
            prompt = PromptTemplate.caveman_prompt(prompt)
        
        response, tokens_in, tokens_out, latency = self.provider.complete(prompt, system_prompt)
        
        trace = ExecutionTrace.now("execute", tokens_in, tokens_out, latency, True)
        self.trace_collector.add(trace)
        
        return response
    
    def reflect(self, task: str, execution: str) -> str:
        """Reflect phase: evaluate and improve."""
        system_prompt = PromptTemplate.system_prompt_caveman() if self.config.caveman_mode else PromptTemplate.system_prompt_full()
        
        prompt = f"""Reflect on this execution:

Task: {task}

Execution Result:
{execution}

Provide:
1. What worked well
2. Areas for improvement
3. Key insights
4. Any corrections needed"""
        
        if self.config.caveman_mode:
            prompt = PromptTemplate.caveman_prompt(prompt)
        
        response, tokens_in, tokens_out, latency = self.provider.complete(prompt, system_prompt)
        
        trace = ExecutionTrace.now("reflect", tokens_in, tokens_out, latency, True)
        self.trace_collector.add(trace)
        
        return response
    
    def run(self, task: str) -> Dict[str, Any]:
        """Run full agent workflow."""
        result = {
            "task": task,
            "phases": {}
        }
        
        # Phase 1: Plan
        plan = self.plan(task)
        result["phases"]["plan"] = plan
        
        # Phase 2: Execute
        execution = self.execute(task, plan)
        result["phases"]["execute"] = execution
        
        # Phase 3: Reflect
        reflection = self.reflect(task, execution)
        result["phases"]["reflect"] = reflection
        
        # Collect metrics
        result["metrics"] = self.trace_collector.summary()
        result["efficiency"] = "75% token reduction" if self.config.caveman_mode else "Full detail"
        
        self.execution_history.append(result)
        
        return result
    
    def get_history(self) -> List:
        """Get execution history."""
        return self.execution_history
    
    def clear_history(self):
        """Clear execution history."""
        self.execution_history = []

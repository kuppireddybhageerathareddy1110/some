#!/usr/bin/env python3
"""
Autonomous AI Research Assistant
An agentic system that plans, executes, and reflects on research tasks
"""

import os
import json
import time
from typing import List, Dict, Any
from datetime import datetime

try:
    import anthropic
except ImportError:
    print("Installing required packages...")
    os.system("pip install anthropic rich --break-system-packages -q")
    import anthropic

from rich.console import Console
from rich.panel import Panel
from rich.progress import Progress, SpinnerColumn, TextColumn
from rich.markdown import Markdown

console = Console()


class AgenticResearchAssistant:
    """
    Autonomous AI agent that can:
    1. Plan - Break down research goals into tasks
    2. Execute - Perform research and gather information
    3. Reflect - Evaluate progress and adjust
    """
    
    def __init__(self, api_key: str):
        self.client = anthropic.Anthropic(api_key=api_key)
        self.model = "claude-3-5-haiku-20241022"  # Fast, efficient, free tier
        self.memory = []  # Agent's working memory
        self.max_iterations = 5
        
    def plan(self, goal: str) -> List[Dict[str, str]]:
        """
        Planning Agent: Breaks down the goal into actionable tasks
        """
        console.print(Panel("[bold cyan]🧠 Planning Agent[/bold cyan]\nAnalyzing goal and creating task plan...", 
                          border_style="cyan"))
        
        prompt = f"""You are a planning agent. Break down this research goal into 3-5 specific, actionable tasks.

Research Goal: {goal}

Return ONLY a JSON array of tasks. Each task should have:
- "id": task number (1, 2, 3...)
- "action": what to do (search, analyze, synthesize, etc.)
- "description": detailed description
- "status": "pending"

Example format:
[
  {{"id": 1, "action": "search", "description": "Search for top AI coding tools", "status": "pending"}},
  {{"id": 2, "action": "analyze", "description": "Extract key features from results", "status": "pending"}}
]

Return ONLY the JSON array, no other text."""

        response = self.client.messages.create(
            model=self.model,
            max_tokens=1024,
            messages=[{"role": "user", "content": prompt}]
        )
        
        # Parse JSON response
        content = response.content[0].text.strip()
        # Remove markdown code blocks if present
        if "```json" in content:
            content = content.split("```json")[1].split("```")[0].strip()
        elif "```" in content:
            content = content.split("```")[1].split("```")[0].strip()
            
        tasks = json.loads(content)
        
        console.print("\n[green]✓ Plan created successfully![/green]")
        for task in tasks:
            console.print(f"  Task {task['id']}: {task['description']}")
        
        return tasks
    
    def execute_task(self, task: Dict[str, str], context: str = "") -> Dict[str, Any]:
        """
        Execution Agent: Performs the specific task
        """
        console.print(f"\n[bold yellow]⚡ Executing Task {task['id']}[/bold yellow]")
        console.print(f"Action: {task['action']}")
        
        prompt = f"""You are an execution agent. Perform this task:

Task: {task['description']}
Action Type: {task['action']}

Context from previous tasks:
{context}

Instructions:
- If action is "search": Provide realistic simulated search results (3-5 items with titles, descriptions, key points)
- If action is "analyze": Extract and organize key information
- If action is "synthesize": Combine information into insights
- If action is "generate": Create the final deliverable

Provide detailed, high-quality output. Be specific and informative."""

        response = self.client.messages.create(
            model=self.model,
            max_tokens=2048,
            messages=[{"role": "user", "content": prompt}]
        )
        
        result = response.content[0].text
        
        return {
            "task_id": task['id'],
            "task": task['description'],
            "result": result,
            "timestamp": datetime.now().isoformat()
        }
    
    def reflect(self, goal: str, completed_tasks: List[Dict], remaining_tasks: List[Dict]) -> Dict[str, Any]:
        """
        Reflection Agent: Evaluates progress and decides next steps
        """
        console.print(Panel("[bold magenta]🤔 Reflection Agent[/bold magenta]\nEvaluating progress...", 
                          border_style="magenta"))
        
        completed_summary = "\n".join([
            f"Task {t['task_id']}: {t['task']}" for t in completed_tasks
        ])
        
        remaining_summary = "\n".join([
            f"Task {t['id']}: {t['description']}" for t in remaining_tasks
        ])
        
        prompt = f"""You are a reflection agent. Evaluate the research progress.

Original Goal: {goal}

Completed Tasks:
{completed_summary}

Remaining Tasks:
{remaining_summary}

Evaluate:
1. Is the goal fully achieved? (yes/no)
2. Should we continue with remaining tasks? (yes/no)
3. Any adjustments needed?

Return ONLY a JSON object:
{{
  "goal_achieved": true/false,
  "continue": true/false,
  "reasoning": "brief explanation"
}}
"""

        response = self.client.messages.create(
            model=self.model,
            max_tokens=512,
            messages=[{"role": "user", "content": prompt}]
        )
        
        content = response.content[0].text.strip()
        if "```json" in content:
            content = content.split("```json")[1].split("```")[0].strip()
        elif "```" in content:
            content = content.split("```")[1].split("```")[0].strip()
            
        reflection = json.loads(content)
        
        console.print(f"\n[cyan]Goal Achieved: {reflection['goal_achieved']}[/cyan]")
        console.print(f"[cyan]Reasoning: {reflection['reasoning']}[/cyan]")
        
        return reflection
    
    def generate_final_report(self, goal: str, all_results: List[Dict]) -> str:
        """
        Generate comprehensive final report
        """
        console.print(Panel("[bold green]📄 Generating Final Report[/bold green]", border_style="green"))
        
        context = "\n\n".join([
            f"**Task {r['task_id']}: {r['task']}**\n{r['result']}"
            for r in all_results
        ])
        
        prompt = f"""Create a comprehensive research report based on the completed tasks.

Original Research Goal: {goal}

All Task Results:
{context}

Create a well-structured report with:
1. Executive Summary
2. Key Findings (organized by category)
3. Detailed Analysis
4. Recommendations
5. Conclusion

Format in clean Markdown. Be thorough and professional."""

        response = self.client.messages.create(
            model=self.model,
            max_tokens=3072,
            messages=[{"role": "user", "content": prompt}]
        )
        
        return response.content[0].text
    
    def run(self, goal: str) -> str:
        """
        Main agentic loop: Plan → Execute → Reflect → Repeat
        """
        console.print(Panel.fit(
            f"[bold white]🤖 Autonomous Research Assistant[/bold white]\n\n"
            f"Goal: {goal}\n\n"
            f"Starting agentic workflow...",
            border_style="bold blue"
        ))
        
        # Step 1: Planning
        time.sleep(1)
        tasks = self.plan(goal)
        
        # Step 2: Execution Loop
        completed_tasks = []
        remaining_tasks = tasks.copy()
        iteration = 0
        
        while remaining_tasks and iteration < self.max_iterations:
            iteration += 1
            console.print(f"\n[bold]{'='*60}[/bold]")
            console.print(f"[bold blue]Iteration {iteration}[/bold blue]")
            console.print(f"[bold]{'='*60}[/bold]")
            
            # Execute next task
            current_task = remaining_tasks.pop(0)
            
            # Build context from previous tasks
            context = "\n\n".join([
                f"Previous Task {r['task_id']}: {r['result'][:200]}..."
                for r in completed_tasks
            ])
            
            result = self.execute_task(current_task, context)
            completed_tasks.append(result)
            
            # Store in memory
            self.memory.append({
                "iteration": iteration,
                "task": current_task,
                "result": result
            })
            
            # Step 3: Reflection (every 2 tasks or when done)
            if len(completed_tasks) % 2 == 0 or not remaining_tasks:
                reflection = self.reflect(goal, completed_tasks, remaining_tasks)
                
                if reflection['goal_achieved'] and not remaining_tasks:
                    console.print("\n[bold green]✓ Goal achieved! Generating final report...[/bold green]")
                    break
                elif not reflection['continue']:
                    console.print("\n[yellow]⚠ Stopping early based on reflection.[/yellow]")
                    break
        
        # Step 4: Generate Final Report
        time.sleep(1)
        final_report = self.generate_final_report(goal, completed_tasks)
        
        return final_report


def main():
    """
    Main entry point
    """
    console.print("""
[bold cyan]╔══════════════════════════════════════════════════════════╗
║                                                          ║
║        🤖 Autonomous AI Research Assistant 🤖           ║
║                                                          ║
║  An intelligent agent that plans, executes, and         ║
║  reflects on research tasks autonomously                ║
║                                                          ║
╚══════════════════════════════════════════════════════════╝[/bold cyan]
    """)
    
    # Get API key
    api_key = os.getenv("ANTHROPIC_API_KEY")
    
    if not api_key:
        console.print("[yellow]⚠ ANTHROPIC_API_KEY not found in environment[/yellow]")
        console.print("\n[cyan]To get your free API key:[/cyan]")
        console.print("1. Visit: https://console.anthropic.com/")
        console.print("2. Sign up (free tier available)")
        console.print("3. Generate an API key")
        console.print("4. Run: export ANTHROPIC_API_KEY='your-key-here'")
        return
    
    # Example research goals
    examples = [
        "Research the top 5 AI coding assistant tools and compare their features",
        "Investigate emerging trends in autonomous AI agents for 2024",
        "Analyze the best practices for building production-ready LLM applications"
    ]
    
    console.print("\n[bold]Example Research Goals:[/bold]")
    for i, example in enumerate(examples, 1):
        console.print(f"{i}. {example}")
    
    console.print("\n[bold cyan]Enter your research goal (or press Enter for example 1):[/bold cyan]")
    goal = input("> ").strip()
    
    if not goal:
        goal = examples[0]
        console.print(f"[dim]Using: {goal}[/dim]")
    
    # Initialize and run agent
    agent = AgenticResearchAssistant(api_key)
    
    try:
        report = agent.run(goal)
        
        # Display final report
        console.print("\n\n")
        console.print(Panel.fit(
            "[bold green]✅ Research Complete![/bold green]",
            border_style="bold green"
        ))
        
        console.print("\n[bold]📊 FINAL REPORT[/bold]\n")
        console.print(Markdown(report))
        
        # Save to file
        timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
        filename = f"research_report_{timestamp}.md"
        
        with open(filename, "w") as f:
            f.write(f"# Research Report\n\n")
            f.write(f"**Goal:** {goal}\n\n")
            f.write(f"**Generated:** {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}\n\n")
            f.write("---\n\n")
            f.write(report)
        
        console.print(f"\n[green]✓ Report saved to: {filename}[/green]")
        
    except Exception as e:
        console.print(f"\n[bold red]❌ Error: {e}[/bold red]")
        console.print("\n[yellow]Troubleshooting:[/yellow]")
        console.print("1. Check your API key is valid")
        console.print("2. Ensure you have internet connection")
        console.print("3. Verify Anthropic API is accessible")


if __name__ == "__main__":
    main()

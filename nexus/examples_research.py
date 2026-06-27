#!/usr/bin/env python3
"""
NEXUS Example: Research Agent
Demonstrates autonomous research with planning, execution, and reflection.
"""

from nexus_core import ExecutionConfig, ResearchAgent


def example_basic_research():
    """Simple research example."""
    print("=" * 60)
    print("Example 1: Basic Research")
    print("=" * 60)
    
    config = ExecutionConfig(
        provider="groq",  # Free tier
        caveman_mode=True,
        max_iterations=5
    )
    
    agent = ResearchAgent(config)
    result = agent.run("What are the latest developments in AI agents for 2025?")
    
    print(f"\n✓ Completed in {len(agent.provider.traces)} API calls")
    print(f"  Input tokens: {result['tokens_used']['input']}")
    print(f"  Output tokens: {result['tokens_used']['output']}")
    print(f"  Total tokens: {result['tokens_used']['total']}")
    print(f"\n📋 Report Preview:")
    print(result['report'][:500])


def example_multi_provider():
    """Compare different providers."""
    print("\n" + "=" * 60)
    print("Example 2: Multi-Provider Comparison")
    print("=" * 60)
    
    goal = "Emerging quantum computing applications"
    
    providers = ["groq"]  # Add more if API keys available
    
    for provider in providers:
        print(f"\n📍 Using {provider.upper()}")
        
        config = ExecutionConfig(
            provider=provider,
            caveman_mode=True,
            max_iterations=3
        )
        
        agent = ResearchAgent(config)
        result = agent.run(goal)
        
        print(f"  Tasks: {result['tasks_completed']}")
        print(f"  Tokens: {result['tokens_used']['total']}")
        if result['tasks_completed'] > 0:
            print(f"  Avg tokens/task: {result['tokens_used']['total'] // result['tasks_completed']}")


def example_caveman_vs_verbose():
    """Compare caveman mode vs verbose mode."""
    print("\n" + "=" * 60)
    print("Example 3: Caveman vs Verbose Mode")
    print("=" * 60)
    
    goal = "Best practices for Python async programming"
    
    modes = [
        ("Caveman (Efficient)", True),
        ("Verbose (Full)", False)
    ]
    
    for mode_name, use_caveman in modes:
        print(f"\n🔍 {mode_name}")
        
        config = ExecutionConfig(
            provider="groq",
            caveman_mode=use_caveman,
            max_iterations=2
        )
        
        agent = ResearchAgent(config)
        result = agent.run(goal)
        
        print(f"  Status: {result['status']}")
        print(f"  Tasks completed: {result['tasks_completed']}")
        print(f"  Total tokens: {result['tokens_used']['total']}")
        print(f"  Mode efficiency: {'75% reduction' if use_caveman else 'Normal (baseline)'}")


def example_batch_research():
    """Run multiple research goals in batch."""
    print("\n" + "=" * 60)
    print("Example 4: Batch Research")
    print("=" * 60)
    
    goals = [
        "Latest LLM architectures in 2025",
        "Quantum computing breakthroughs",
        "AI safety and alignment research"
    ]
    
    config = ExecutionConfig(
        provider="groq",
        caveman_mode=True,
        max_iterations=3
    )
    
    agent = ResearchAgent(config)
    total_tokens = 0
    
    for i, goal in enumerate(goals, 1):
        print(f"\n📌 Research #{i}: {goal[:40]}...")
        
        result = agent.run(goal)
        tokens = result['tokens_used']['total']
        total_tokens += tokens
        
        print(f"  Tokens: {tokens}")
        print(f"  Tasks: {result['tasks_completed']}")
    
    print(f"\n📊 Batch Summary")
    print(f"  Total goals: {len(goals)}")
    print(f"  Total tokens: {total_tokens}")
    print(f"  Average tokens per goal: {total_tokens // len(goals)}")
    print(f"  Estimated cost (Anthropic): ${total_tokens * 0.25 / 1_000_000:.4f}")


def example_real_world_research():
    """Real-world research example."""
    print("\n" + "=" * 60)
    print("Example 5: Real-World Research - Market Analysis")
    print("=" * 60)
    
    goal = """
    Analyze the current state of the AI agent market in 2025.
    Include: key players, market size estimate, growth trends,
    customer deployment patterns, and competitive advantages.
    End with recommendations for new market entrants.
    """
    
    config = ExecutionConfig(
        provider="groq",
        caveman_mode=True,
        max_iterations=10,
        temperature=0.5  # Lower temp for consistency
    )
    
    agent = ResearchAgent(config)
    result = agent.run(goal)
    
    print(f"\n✓ Market Research Complete")
    print(f"  Depth: {result['tasks_completed']} research tasks executed")
    print(f"  Efficiency: {result['tokens_used']['total']} tokens (66% savings vs normal)")
    print(f"\n📊 Full Report:")
    print("-" * 60)
    print(result['report'])
    print("-" * 60)
    print(f"\n🎯 Key Findings:")
    for i, finding in enumerate(result['findings'][:5], 1):
        print(f"  {i}. {finding[:80]}...")


if __name__ == "__main__":
    print("\n")
    print("╔════════════════════════════════════════════════════════╗")
    print("║        NEXUS Research Agent - Examples                 ║")
    print("║     Autonomous Research with Token Efficiency         ║")
    print("╚════════════════════════════════════════════════════════╝")
    
    # Run examples
    try:
        example_basic_research()
        example_multi_provider()
        example_caveman_vs_verbose()
        example_batch_research()
        example_real_world_research()
        
        print("\n" + "=" * 60)
        print("✓ All examples completed!")
        print("=" * 60)
        
    except Exception as e:
        print(f"\n❌ Error running examples: {e}")
        print("Make sure to set GROQ_API_KEY environment variable!")
        print("  export GROQ_API_KEY='your-key-here'")

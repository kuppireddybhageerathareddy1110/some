"""
Enhanced CLI for NEXUS agents with beautiful UX.
"""

import click
from rich.console import Console
from rich.table import Table
from rich.panel import Panel
from rich.syntax import Syntax
from rich.progress import Progress, SpinnerColumn, BarColumn, TextColumn
import json
import os
from nexus import (
    ExecutionConfig,
    ResearchAgent,
    AnalysisAgent,
    CompressionAgent,
    ProviderFactory
)

console = Console()


@click.group()
@click.version_option(version="2.0.0")
def cli():
    """NEXUS - Unified AI Agent Platform"""
    pass


@cli.command()
def info():
    """Display NEXUS information."""
    console.print(Panel.fit(
        "[bold cyan]NEXUS 2.0[/bold cyan]\nUnified AI Agent Platform",
        border_style="cyan"
    ))
    
    info_table = Table(title="System Information")
    info_table.add_column("Property", style="cyan")
    info_table.add_column("Value", style="green")
    
    info_table.add_row("Version", "2.0.0")
    info_table.add_row("Available Providers", "Groq, Anthropic, OpenAI")
    info_table.add_row("Agents", "Research, Analysis, Compression")
    info_table.add_row("Features", "Caveman Mode (75% token reduction)")
    
    console.print(info_table)


@cli.command()
@click.option('--topic', prompt='Topic to research', help='Research topic')
@click.option('--provider', default='groq', type=click.Choice(['groq', 'anthropic', 'openai']), help='LLM provider')
@click.option('--model', default=None, help='Specific model name')
@click.option('--caveman', is_flag=True, default=True, help='Enable caveman mode (75% token reduction)')
def research(topic: str, provider: str, model: str, caveman: bool):
    """Execute research task."""
    console.print(f"\n[bold cyan]Researching:[/bold cyan] {topic}\n")
    
    try:
        config = ExecutionConfig(
            provider=provider,
            model=model,
            caveman_mode=caveman,
        )
        
        with Progress(
            SpinnerColumn(),
            TextColumn("[progress.description]{task.description}"),
            console=console
        ) as progress:
            task = progress.add_task("[cyan]Executing research agent...", total=None)
            agent = ResearchAgent(config)
            result = agent.research(topic, "medium")
            progress.stop()
        
        # Display results
        console.print(Panel(result['phases']['plan'], title="[cyan]Planning Phase[/cyan]"))
        console.print(Panel(result['phases']['execute'], title="[green]Execution Phase[/green]"))
        console.print(Panel(result['phases']['reflect'], title="[yellow]Reflection Phase[/yellow]"))
        
        # Display metrics
        metrics_table = Table(title="Execution Metrics")
        metrics_table.add_column("Metric", style="cyan")
        metrics_table.add_column("Value", style="green")
        
        for key, value in result['metrics'].items():
            metrics_table.add_row(str(key), str(value))
        
        console.print(metrics_table)
        
    except Exception as e:
        console.print(f"[bold red]Error:[/bold red] {str(e)}")


@cli.command()
@click.option('--problem', prompt='Problem to analyze', help='Problem statement')
@click.option('--provider', default='groq', type=click.Choice(['groq', 'anthropic', 'openai']), help='LLM provider')
@click.option('--model', default=None, help='Specific model name')
@click.option('--caveman', is_flag=True, default=True, help='Enable caveman mode')
def analyze(problem: str, provider: str, model: str, caveman: bool):
    """Execute analysis task."""
    console.print(f"\n[bold cyan]Analyzing:[/bold cyan] {problem}\n")
    
    try:
        config = ExecutionConfig(
            provider=provider,
            model=model,
            caveman_mode=caveman,
        )
        
        with Progress(
            SpinnerColumn(),
            TextColumn("[progress.description]{task.description}"),
            console=console
        ) as progress:
            task = progress.add_task("[cyan]Executing analysis agent...", total=None)
            agent = AnalysisAgent(config)
            result = agent.analyze(problem)
            progress.stop()
        
        console.print(Panel(result['analysis'], title="[cyan]Analysis Results[/cyan]"))
        
        # Display metrics
        metrics_table = Table(title="Execution Metrics")
        metrics_table.add_column("Metric", style="cyan")
        metrics_table.add_column("Value", style="green")
        
        for key, value in result['metrics'].items():
            metrics_table.add_row(str(key), str(value))
        
        console.print(metrics_table)
        
    except Exception as e:
        console.print(f"[bold red]Error:[/bold red] {str(e)}")


@cli.command()
@click.option('--file', type=click.File('r'), prompt='File to compress', help='File path')
@click.option('--ratio', default=0.5, type=float, help='Target compression ratio (0-1)')
@click.option('--provider', default='groq', type=click.Choice(['groq', 'anthropic', 'openai']), help='LLM provider')
@click.option('--caveman', is_flag=True, default=True, help='Enable caveman mode')
def compress(file, ratio: float, provider: str, caveman: bool):
    """Compress content."""
    content = file.read()
    console.print(f"\n[bold cyan]Compressing content[/bold cyan] ({len(content)} chars, target {int(len(content)*ratio)} chars)\n")
    
    try:
        config = ExecutionConfig(
            provider=provider,
            caveman_mode=caveman,
        )
        
        with Progress(
            SpinnerColumn(),
            TextColumn("[progress.description]{task.description}"),
            console=console
        ) as progress:
            task = progress.add_task("[cyan]Compressing content...", total=None)
            agent = CompressionAgent(config)
            result = agent.compress(content, ratio)
            progress.stop()
        
        # Display comparison
        comparison_table = Table(title="Compression Results")
        comparison_table.add_column("Metric", style="cyan")
        comparison_table.add_column("Value", style="green")
        
        comparison_table.add_row("Original Size", f"{result['original_length']} chars")
        comparison_table.add_row("Compressed Size", f"{result['compressed_length']} chars")
        comparison_table.add_row("Compression Ratio", f"{result['compression_ratio']:.2%}")
        
        console.print(comparison_table)
        
        console.print(Panel(result['compressed'][:500], title="[cyan]Compressed Content[/cyan]"))
        
    except Exception as e:
        console.print(f"[bold red]Error:[/bold red] {str(e)}")


@cli.command()
def providers():
    """List available providers."""
    console.print("\n[bold cyan]Available LLM Providers[/bold cyan]\n")
    
    providers_table = Table(title="LLM Providers")
    providers_table.add_column("Provider", style="cyan")
    providers_table.add_column("Description", style="green")
    providers_table.add_column("Speed", style="yellow")
    
    providers_table.add_row("groq", "Fast and affordable", "⚡⚡⚡")
    providers_table.add_row("anthropic", "Claude AI models", "⚡⚡")
    providers_table.add_row("openai", "GPT models", "⚡⚡")
    
    console.print(providers_table)


@cli.command()
def interactive():
    """Interactive mode for agent execution."""
    console.print(Panel.fit(
        "[bold cyan]NEXUS Interactive Mode[/bold cyan]",
        border_style="cyan"
    ))
    
    while True:
        console.print("\n[bold]Select an agent:[/bold]")
        console.print("1. Research")
        console.print("2. Analysis")
        console.print("3. Compression")
        console.print("4. Exit")
        
        choice = click.prompt("Choice (1-4)")
        
        if choice == "4":
            console.print("[yellow]Exiting NEXUS interactive mode.[/yellow]")
            break
        elif choice == "1":
            topic = click.prompt("Enter research topic")
            provider = click.prompt("Select provider (groq/anthropic/openai)", default="groq")
            ctx = click.Context(research)
            ctx.invoke(research, topic=topic, provider=provider, model=None, caveman=True)
        elif choice == "2":
            problem = click.prompt("Enter problem to analyze")
            provider = click.prompt("Select provider (groq/anthropic/openai)", default="groq")
            ctx = click.Context(analyze)
            ctx.invoke(analyze, problem=problem, provider=provider, model=None, caveman=True)
        elif choice == "3":
            console.print("[yellow]Compression requires file input. Use 'nexus compress' command.[/yellow]")


@cli.command()
def config_init():
    """Initialize configuration."""
    console.print("\n[bold cyan]NEXUS Configuration Setup[/bold cyan]\n")
    
    providers = ["groq", "anthropic", "openai"]
    provider = click.prompt("Default provider", type=click.Choice(providers), default="groq")
    
    api_key = click.prompt(f"{provider.upper()}_API_KEY", hide_input=True)
    caveman = click.confirm("Enable caveman mode (75% token reduction)?", default=True)
    
    config = {
        "default_provider": provider,
        "caveman_mode": caveman,
        f"{provider}_api_key": api_key
    }
    
    # Save to file
    config_file = os.path.expanduser("~/.nexus/config.json")
    os.makedirs(os.path.dirname(config_file), exist_ok=True)
    
    with open(config_file, "w") as f:
        json.dump(config, f, indent=2)
    
    console.print(f"\n[green]✓ Configuration saved to {config_file}[/green]")


if __name__ == "__main__":
    cli()

# NEXUS Integration Guide

*How to integrate NEXUS into your projects and workflows.*

---

## Integration Methods

### 1. Python SDK (Most Common)

```python
from nexus import ResearchAgent, ExecutionConfig, create_agent

# Method 1: Direct instantiation
config = ExecutionConfig(provider="groq", caveman_mode=True)
agent = ResearchAgent(config)
result = agent.run("Your goal")

# Method 2: Convenience function
agent = create_agent("research", provider="groq")
result = agent.run("Your goal")
```

### 2. Command-Line Interface

```bash
# Research
python nexus_cli.py research "Your goal"

# Analysis
python nexus_cli.py analyze "Your goal" --data file.txt

# Compression
python nexus_cli.py compress file.txt --level heavy

# Dashboard
streamlit run nexus_dashboard.py
```

### 3. Web API (Coming Soon)

```bash
# Start API server
python -m nexus.api --host 0.0.0.0 --port 8000

# Make requests
curl -X POST http://localhost:8000/research \
  -H "Content-Type: application/json" \
  -d '{"goal": "Your goal", "provider": "groq"}'
```

### 4. Docker Container

```bash
# Build
docker build -t nexus .

# Run research
docker run \
  -e GROQ_API_KEY=sk_... \
  nexus research "Your goal"

# Run dashboard
docker run \
  -e GROQ_API_KEY=sk_... \
  -p 8501:8501 \
  nexus streamlit run nexus_dashboard.py
```

---

## Integration Patterns

### Pattern 1: Batch Processing

```python
from nexus import create_agent

# Process multiple items
agent = create_agent("research", provider="groq")

goals = [
    "AI trends in 2025",
    "Quantum computing updates",
    "Cybersecurity threats"
]

results = []
for goal in goals:
    result = agent.run(goal)
    results.append(result)
    print(f"✓ Completed: {goal}")

# Analyze results
total_tokens = sum(r['tokens_used']['total'] for r in results)
print(f"Total tokens used: {total_tokens}")
```

### Pattern 2: Data Analysis Pipeline

```python
from pathlib import Path
from nexus import create_agent

# Read multiple files
data_files = Path("data").glob("*.txt")

agent = create_agent("analysis", provider="anthropic")

for data_file in data_files:
    with open(data_file) as f:
        data = f.read()
    
    result = agent.run(
        goal="Identify patterns and anomalies",
        data=data
    )
    
    # Process results
    print(f"\n{data_file.name}")
    print(result['analysis'])
```

### Pattern 3: Compression as Service

```python
from nexus import create_agent
from pathlib import Path

def compress_file(input_path: str, output_path: str, level: str = "heavy"):
    """Compress a file using NEXUS."""
    
    # Read input
    content = Path(input_path).read_text()
    
    # Compress
    agent = create_agent("compression", provider="groq")
    result = agent.run(content, compression_level=level)
    
    # Write output
    Path(output_path).write_text(result['compressed_content'])
    
    # Log results
    print(f"Compressed {input_path}")
    print(f"  Original: {result['original_size']} bytes")
    print(f"  Compressed: {result['compressed_size']} bytes")
    print(f"  Ratio: {result['compression_ratio']}")

# Usage
compress_file("docs/api.md", "docs/api_compressed.md")
```

### Pattern 4: Real-Time Monitoring

```python
from nexus import create_agent, ExecutionConfig

# Configure with tracing
config = ExecutionConfig(
    provider="groq",
    log_tokens=True,
    enable_caching=True
)

agent = create_agent("research", provider="groq")
result = agent.run("Your goal")

# Access traces
for trace in agent.provider.traces:
    print(f"{trace.timestamp}: {trace.phase}")
    print(f"  Tokens: {trace.tokens_input} → {trace.tokens_output}")
    print(f"  Latency: {trace.latency_ms:.0f}ms")
    print(f"  Success: {trace.success}")
```

---

## Framework Integration

### LangChain Integration

```python
from langchain.tools import Tool
from langchain.agents import initialize_agent
from nexus import create_agent

# Create NEXUS tool
def nexus_research(query: str) -> str:
    agent = create_agent("research", provider="groq")
    result = agent.run(query)
    return result['report']

tools = [
    Tool(
        name="NEXUS Research",
        func=nexus_research,
        description="Perform autonomous research using NEXUS"
    )
]

# Use in LangChain agent
from langchain.llms import OpenAI
agent = initialize_agent(
    tools,
    OpenAI(temperature=0),
    agent="zero-shot-react-description",
    verbose=True
)

response = agent.run("Research AI trends")
```

### LlamaIndex Integration

```python
from llama_index.tools import FunctionTool
from llama_index.agent import ReActAgent
from nexus import create_agent

# Create tool
def research_tool(query: str) -> str:
    agent = create_agent("research", provider="groq")
    result = agent.run(query)
    return result['report']

tools = [
    FunctionTool.from_defaults(
        fn=research_tool,
        name="nexus_research",
        description="Autonomous research tool"
    )
]

# Use in LlamaIndex
agent = ReActAgent.from_tools(tools)
response = agent.chat("Research quantum computing")
```

---

## Deployment Patterns

### AWS Lambda

```python
import json
from nexus import create_agent

def lambda_handler(event, context):
    """AWS Lambda function for research."""
    
    goal = event.get('goal')
    provider = event.get('provider', 'groq')
    
    try:
        agent = create_agent("research", provider=provider)
        result = agent.run(goal)
        
        return {
            'statusCode': 200,
            'body': json.dumps(result)
        }
    
    except Exception as e:
        return {
            'statusCode': 500,
            'body': json.dumps({'error': str(e)})
        }
```

### Google Cloud Functions

```python
from nexus import create_agent

def trigger_research(request):
    """Google Cloud Function."""
    
    request_json = request.get_json()
    goal = request_json.get('goal')
    
    agent = create_agent("research", provider="groq")
    result = agent.run(goal)
    
    return {
        'status': 'success',
        'data': result
    }
```

### Azure Functions

```python
import azure.functions as func
from nexus import create_agent

def main(req: func.HttpRequest) -> func.HttpResponse:
    """Azure Function."""
    
    goal = req.params.get('goal')
    
    agent = create_agent("research", provider="groq")
    result = agent.run(goal)
    
    return func.HttpResponse(
        str(result),
        status_code=200
    )
```

---

## Monitoring & Observability

### Token Usage Tracking

```python
from nexus import create_agent

agent = create_agent("research", provider="groq")
result = agent.run("Your goal")

tokens = result['tokens_used']
print(f"Input tokens: {tokens['input']}")
print(f"Output tokens: {tokens['output']}")
print(f"Total tokens: {tokens['total']}")

# Estimate cost
cost = tokens['total'] * 0.25 / 1_000_000  # Anthropic pricing
print(f"Estimated cost: ${cost:.4f}")
```

### Execution Tracing

```python
from nexus import ExecutionConfig, ResearchAgent

config = ExecutionConfig(
    provider="groq",
    log_tokens=True
)

agent = ResearchAgent(config)
result = agent.run("Your goal")

# Access detailed traces
print(f"Number of API calls: {len(agent.provider.traces)}")

for i, trace in enumerate(agent.provider.traces, 1):
    print(f"\nCall {i}: {trace.phase}")
    print(f"  Time: {trace.timestamp}")
    print(f"  Tokens in: {trace.tokens_input}")
    print(f"  Tokens out: {trace.tokens_output}")
    print(f"  Latency: {trace.latency_ms:.0f}ms")
```

### Custom Logging

```python
import logging
from nexus import create_agent

# Setup logging
logging.basicConfig(level=logging.DEBUG)
logger = logging.getLogger("nexus_app")

agent = create_agent("research", provider="groq")

logger.info(f"Starting research...")
result = agent.run("AI developments")
logger.info(f"Completed: {result['status']}")
logger.info(f"Tokens: {result['tokens_used']['total']}")
```

---

## Error Handling

### Try-Except Pattern

```python
from nexus import create_agent

try:
    agent = create_agent("research", provider="groq")
    result = agent.run("Your goal")
    
    if result['status'] != 'completed':
        print(f"Warning: {result.get('error', 'Unknown error')}")
    else:
        print(f"Success: {len(result['findings'])} findings")

except ValueError as e:
    print(f"Configuration error: {e}")

except Exception as e:
    print(f"Unexpected error: {e}")
```

### Retry Logic

```python
import time
from nexus import create_agent

def retry_research(goal: str, max_retries: int = 3):
    """Research with retry logic."""
    
    for attempt in range(max_retries):
        try:
            agent = create_agent("research", provider="groq")
            return agent.run(goal)
        
        except Exception as e:
            if attempt < max_retries - 1:
                wait_time = 2 ** attempt  # Exponential backoff
                print(f"Attempt {attempt + 1} failed: {e}")
                print(f"Retrying in {wait_time}s...")
                time.sleep(wait_time)
            else:
                raise

# Usage
result = retry_research("Your goal")
```

---

## Configuration Management

### Environment Variables

```bash
# .env file
GROQ_API_KEY=sk_...
ANTHROPIC_API_KEY=sk-ant-...
OPENAI_API_KEY=sk-...
NEXUS_DEFAULT_PROVIDER=groq
NEXUS_CAVEMAN_MODE=true
```

### Python Configuration

```python
from nexus import ExecutionConfig

# Load from environment
config = ExecutionConfig(
    provider=os.getenv("NEXUS_DEFAULT_PROVIDER", "groq"),
    caveman_mode=os.getenv("NEXUS_CAVEMAN_MODE", "true").lower() == "true",
    temperature=float(os.getenv("NEXUS_TEMPERATURE", "0.7"))
)

agent = ResearchAgent(config)
```

---

## Performance Optimization

### Caching

```python
from nexus import ExecutionConfig, create_agent

config = ExecutionConfig(
    provider="groq",
    enable_caching=True  # Enable response caching
)

agent = create_agent("research", provider="groq")

# First call - hits API
result1 = agent.run("AI trends")

# Second call with same goal - uses cache
result2 = agent.run("AI trends")
```

### Batch Processing

```python
from nexus import create_agent
from concurrent.futures import ThreadPoolExecutor

def process_goal(goal: str) -> dict:
    agent = create_agent("research", provider="groq")
    return agent.run(goal)

goals = ["Goal 1", "Goal 2", "Goal 3"]

# Process in parallel
with ThreadPoolExecutor(max_workers=3) as executor:
    results = list(executor.map(process_goal, goals))

print(f"Processed {len(results)} goals")
```

---

## Testing

### Unit Tests

```python
import pytest
from nexus import create_agent

def test_research_agent():
    """Test research agent."""
    agent = create_agent("research", provider="groq")
    result = agent.run("Simple test query")
    
    assert result['status'] == 'completed'
    assert result['tasks_completed'] > 0
    assert result['tokens_used']['total'] > 0

def test_analysis_agent():
    """Test analysis agent."""
    agent = create_agent("analysis", provider="groq")
    result = agent.run("Analyze this", "Sample data")
    
    assert result['status'] == 'completed'
    assert len(result['analysis']) > 0

def test_compression_agent():
    """Test compression agent."""
    agent = create_agent("compression", provider="groq")
    result = agent.run("Long text " * 100, compression_level="heavy")
    
    assert result['status'] == 'completed'
    assert result['compressed_size'] < result['original_size']
```

### Integration Tests

```python
import pytest
from nexus import create_agent

@pytest.mark.integration
def test_full_workflow():
    """Test full research workflow."""
    
    # Plan
    research_agent = create_agent("research", provider="groq")
    result = research_agent.run("Market analysis for AI agents")
    
    assert result['tasks_completed'] >= 3
    
    # Analyze findings
    findings_text = "\n".join(result['findings'])
    analysis_agent = create_agent("analysis", provider="groq")
    analysis = analysis_agent.run("Summarize key insights", findings_text)
    
    assert len(analysis['analysis']) > 0
    
    # Compress report
    compression_agent = create_agent("compression", provider="groq")
    compressed = compression_agent.run(result['report'], "heavy")
    
    assert len(compressed['compressed_content']) < len(result['report'])
```

---

## Troubleshooting

### Issue: API Key Not Found

```python
# Solution 1: Set environment variable
import os
os.environ["GROQ_API_KEY"] = "your-key-here"

# Solution 2: Pass explicitly
from nexus import ExecutionConfig
config = ExecutionConfig(provider="groq")
# Make sure GROQ_API_KEY is set in environment

# Solution 3: Check setup
from nexus_cli import cmd_config
cmd_config(type('args', (), {'command': 'config'})())
```

### Issue: Rate Limiting

```python
# Solution: Use different provider or add backoff
import time
from nexus import create_agent

agent = create_agent("research", provider="anthropic")  # Higher rate limit

try:
    result = agent.run("Your goal")
except Exception as e:
    if "rate_limit" in str(e):
        print("Rate limited, waiting...")
        time.sleep(60)
        result = agent.run("Your goal")
```

### Issue: High Token Usage

```python
# Solution: Use caveman mode
from nexus import ExecutionConfig, create_agent

# Bad: Verbose mode
config = ExecutionConfig(caveman_mode=False)
agent = create_agent("research", provider="groq")
result1 = agent.run("Your goal")  # Uses more tokens

# Good: Caveman mode
config = ExecutionConfig(caveman_mode=True)  # 75% fewer tokens
agent = create_agent("research", provider="groq")
result2 = agent.run("Your goal")
```

---

## Best Practices

1. **Always use caveman mode** for production (75% token savings)
2. **Start with Groq** for testing (free tier, fastest)
3. **Monitor token usage** to control costs
4. **Implement error handling** for production deployments
5. **Cache responses** when applicable
6. **Batch process** for efficiency
7. **Log execution traces** for debugging
8. **Test with sample data** before production

---

## Support

- 📖 [Full Documentation](README.md)
- 🐛 [Report Issues](https://github.com/nexus-ai/nexus/issues)
- 💬 [Ask Questions](https://github.com/nexus-ai/nexus/discussions)
- 🆘 [Troubleshooting Guide](troubleshooting.md)


# NEXUS Backend

[![Python](https://img.shields.io/badge/python-3.8+-blue.svg)](https://www.python.org/)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.104+-green.svg)](https://fastapi.tiangolo.com/)
[![Pydantic](https://img.shields.io/badge/Pydantic-2.5+-orange.svg)](https://pydantic-docs.helpmanual.io/)
[![pytest](https://img.shields.io/badge/pytest-7.4+-red.svg)](https://pytest.org/)

The backend component of NEXUS, built with **FastAPI**, **Pydantic**, and **Click**. Provides REST API endpoints, CLI interface, and core agent implementations.

## 🏗️ Architecture

```
backend/
├── nexus/                  # Main Python package
│   ├── __init__.py        # Package exports & version
│   ├── agents/            # Agent implementations
│   │   ├── __init__.py
│   │   ├── base.py        # Agent base class (Plan-Execute-Reflect)
│   │   └── implementations.py  # Research, Analysis, Compression agents
│   ├── providers/         # LLM provider interfaces
│   │   ├── __init__.py
│   │   ├── base.py        # LLMProvider abstract base class
│   │   └── implementations.py  # Groq, Anthropic, OpenAI providers
│   └── utils/             # Utilities & configuration
│       ├── __init__.py
│       ├── config.py      # ExecutionConfig, TraceCollector
│       └── templates.py   # PromptTemplate with caveman mode
├── api/                   # FastAPI application
│   ├── __init__.py
│   └── main.py            # REST API endpoints
├── cli/                   # Command-line interface
│   ├── __init__.py
│   └── main.py            # Click CLI commands
├── tests/                 # Test suite
│   ├── __init__.py
│   ├── test_agents.py     # Agent tests
│   ├── test_config.py     # Configuration tests
│   ├── test_providers.py  # Provider tests
│   └── test_templates.py  # Template tests
├── requirements.txt       # Python dependencies
├── setup.py              # Package setup
├── Dockerfile            # Container configuration
└── .dockerignore         # Docker ignore patterns
```

## 🚀 Quick Start

### Local Development
```bash
# Create virtual environment
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Run tests
python -m pytest tests/ -v --cov=nexus

# Start API server
uvicorn api.main:app --reload --port 8000

# Use CLI
python -m cli.main --help
```

### Docker Development
```bash
# Build image
docker build -t nexus-backend .

# Run container
docker run -p 8000:8000 nexus-backend

# Or use docker-compose (from project root)
docker-compose up backend
```

## 📦 Core Components

### Agent System

#### Base Agent (`nexus/agents/base.py`)
```python
from nexus.agents.base import Agent
from nexus import ExecutionConfig

class CustomAgent(Agent):
    def plan(self, task: str) -> str:
        """Break down task into steps"""
        return f"Planning: {task}"

    def execute(self, plan: str) -> str:
        """Execute the plan"""
        return f"Executing: {plan}"

    def reflect(self, result: str) -> str:
        """Reflect on results"""
        return f"Reflecting: {result}"

# Usage
config = ExecutionConfig(provider="groq", caveman_mode=True)
agent = CustomAgent(config)
result = agent.run("my task")
```

#### Specialized Agents
- **ResearchAgent**: Comprehensive topic research
- **AnalysisAgent**: Problem analysis and solutions
- **CompressionAgent**: Content summarization

### Provider System

#### Provider Factory (`nexus/providers/base.py`)
```python
from nexus.providers import ProviderFactory

# List available providers
providers = ProviderFactory.list_providers()  # ['groq', 'anthropic', 'openai']

# Create provider instance
groq_provider = ProviderFactory.create(ExecutionConfig(provider="groq"))
```

#### LLM Providers
- **GroqProvider**: Fast, affordable Llama models
- **AnthropicProvider**: Claude models with safety
- **OpenAIProvider**: GPT models

### Configuration System

#### ExecutionConfig (`nexus/utils/config.py`)
```python
from nexus import ExecutionConfig

config = ExecutionConfig(
    provider="groq",           # LLM provider
    model="llama2-70b-4096",   # Model name
    caveman_mode=True,         # Token optimization
    temperature=0.7,           # Creativity level
    max_iterations=10,         # Agent iterations
    timeout_seconds=300,       # Request timeout
    log_tokens=True,           # Token tracking
    enable_caching=True        # Response caching
)
```

### Template System

#### Prompt Templates (`nexus/utils/templates.py`)
```python
from nexus.utils.templates import PromptTemplate

# Caveman mode (75% token reduction)
caveman_prompt = PromptTemplate.caveman_prompt(
    "Please explain your reasoning step by step"
)
# Result: "Reason:"

# Get agent-specific prompts
research_prompt = PromptTemplate.get_prompt("research", caveman=True)
```

## 🔌 API Endpoints

### Agent Endpoints
```bash
# Research
POST /api/agents/research
{
  "topic": "quantum computing",
  "config": {"provider": "groq", "caveman_mode": true}
}

# Analysis
POST /api/agents/analyze
{
  "topic": "market analysis",
  "config": {"provider": "anthropic"}
}

# Compression
POST /api/agents/compress
{
  "content": "long text to summarize",
  "config": {"ratio": "high"}
}
```

### System Endpoints
```bash
# Health check
GET /api/health

# System info
GET /api/info

# Available providers
GET /api/providers
```

## 💻 CLI Commands

```bash
# Display help
python -m cli.main --help

# Research command
python -m cli.main research "AI ethics" --provider groq --caveman

# Analysis command
python -m cli.main analyze "solve equation" --depth deep

# Compression
python -m cli.main compress "article text" --ratio high

# Interactive mode
python -m cli.main interactive

# List providers
python -m cli.main providers

# System info
python -m cli.main info
```

## 🧪 Testing

### Run Test Suite
```bash
# All tests with coverage
python -m pytest tests/ -v --cov=nexus --cov-report=html

# Specific test file
python -m pytest tests/test_agents.py -v

# Run with different markers
python -m pytest -m "not slow"  # Skip slow tests
```

### Test Structure
- **test_agents.py**: Agent base class and implementations
- **test_config.py**: Configuration and tracing
- **test_providers.py**: Provider factory and implementations
- **test_templates.py**: Prompt templates and caveman mode

### Writing Tests
```python
import pytest
from nexus import ExecutionConfig
from nexus.agents import ResearchAgent

def test_research_agent():
    config = ExecutionConfig(provider="groq")
    agent = ResearchAgent(config)

    result = agent.run("test topic")

    assert result.success == True
    assert "phases" in result.data
    assert result.metrics.total_tokens > 0
```

## 📋 Dependencies

### Core Dependencies
- **fastapi** (0.104.1): Modern web framework
- **uvicorn** (0.24.0): ASGI server
- **pydantic** (2.5.0): Data validation
- **click** (8.1.7): CLI framework
- **rich** (13.7.0): Beautiful terminal output

### LLM Providers
- **groq** (0.4.2): Groq API client
- **anthropic** (0.7.8): Anthropic API client
- **openai** (1.3.9): OpenAI API client

### Development
- **pytest** (7.4.3): Testing framework
- **pytest-cov** (4.1.0): Coverage reporting
- **black** (23.12.0): Code formatting
- **mypy** (1.7.1): Type checking

## 🚢 Deployment

### Production Server
```bash
# Using uvicorn
uvicorn api.main:app --host 0.0.0.0 --port 8000 --workers 4

# Using gunicorn
gunicorn api.main:app -w 4 -k uvicorn.workers.UvicornWorker
```

### Docker Production
```dockerfile
FROM python:3.11-slim

WORKDIR /app
COPY requirements.txt .
RUN pip install -r requirements.txt

COPY . .
EXPOSE 8000

CMD ["uvicorn", "api.main:app", "--host", "0.0.0.0", "--port", "8000"]
```

### Environment Variables
```bash
# API Keys
GROQ_API_KEY=your_groq_key
ANTHROPIC_API_KEY=your_anthropic_key
OPENAI_API_KEY=your_openai_key

# Application
NEXUS_ENV=production
NEXUS_LOG_LEVEL=INFO
NEXUS_CORS_ORIGINS=https://yourdomain.com
```

## 🔧 Development

### Code Quality
```bash
# Format code
black nexus/ api/ cli/ tests/

# Type checking
mypy nexus/

# Lint code
flake8 nexus/ api/ cli/
```

### Adding New Features

#### New Agent
1. Create agent class in `nexus/agents/implementations.py`
2. Inherit from `Agent` base class
3. Implement `plan()`, `execute()`, `reflect()` methods
4. Add to `__init__.py` exports
5. Add API endpoint in `api/main.py`
6. Add CLI command in `cli/main.py`
7. Add comprehensive tests

#### New Provider
1. Create provider class in `nexus/providers/implementations.py`
2. Inherit from `LLMProvider` abstract base class
3. Implement `complete()` and `stream()` methods
4. Register in `ProviderFactory._providers`
5. Add to `__init__.py` exports
6. Add tests for provider functionality

### Performance Optimization
- Use `caveman_mode=True` for token efficiency
- Enable caching for repeated requests
- Monitor token usage with `log_tokens=True`
- Use appropriate model sizes for tasks

## 📊 Monitoring

### Health Checks
```bash
# API health
curl http://localhost:8000/api/health

# Detailed info
curl http://localhost:8000/api/info
```

### Metrics Tracking
- Token usage per request
- Latency measurements
- Success/failure rates
- Provider performance comparison

### Logging
```python
import logging

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger("nexus")

# Log agent execution
logger.info(f"Agent executed: {result.metrics.total_tokens} tokens")
```

## 🤝 Contributing

1. Follow the existing code structure
2. Add comprehensive tests for new features
3. Update documentation
4. Use type hints throughout
5. Follow PEP 8 style guidelines

## 📄 License

MIT License - see [LICENSE](../LICENSE) file for details.
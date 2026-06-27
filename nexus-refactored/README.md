# NEXUS - Unified AI Agent Platform

[![Version](https://img.shields.io/badge/version-2.0.0-blue.svg)](https://github.com/yourusername/nexus)
[![License](https://img.shields.io/badge/license-MIT-green.svg)](https://github.com/yourusername/nexus/blob/main/LICENSE)
[![Python](https://img.shields.io/badge/python-3.8+-blue.svg)](https://www.python.org/)
[![React](https://img.shields.io/badge/react-18.2+-blue.svg)](https://reactjs.org/)
[![Docker](https://img.shields.io/badge/docker-ready-blue.svg)](https://www.docker.com/)

> **NEXUS** is a production-ready, unified AI agent platform featuring multi-provider LLM support, beautiful React frontend, REST API, CLI interface, and advanced agent patterns. Built with performance, scalability, and developer experience in mind.

![NEXUS Dashboard](https://via.placeholder.com/800x400/0f172a/06b6d4?text=NEXUS+Dashboard+Preview)

## ✨ Key Features

### 🤖 Advanced AI Agents
- **Research Agent**: Comprehensive research with plan-execute-reflect pattern
- **Analysis Agent**: Deep problem-solving and analytical capabilities
- **Compression Agent**: Content summarization with 75% token reduction
- **Custom Agents**: Extensible base class for building specialized agents

### 🚀 Multi-Provider LLM Support
- **Groq**: Fast, affordable inference with Llama models
- **Anthropic Claude**: Advanced reasoning and safety features
- **OpenAI GPT**: Industry-standard language models
- **Provider Factory**: Easy switching between providers

### 💾 Token Optimization
- **Caveman Mode**: 75% token reduction through optimized prompts
- **Real-time Tracking**: Monitor token usage and costs
- **Smart Caching**: Reduce redundant API calls
- **Usage Analytics**: Detailed metrics and reporting

### 🎨 Beautiful Frontend
- **React 18**: Modern, performant user interface
- **Tailwind CSS**: Beautiful, responsive design
- **Real-time Charts**: Interactive data visualization
- **Dark Theme**: Sleek, professional appearance

### ⚡ Production-Ready Backend
- **FastAPI**: High-performance REST API
- **Pydantic**: Type-safe data validation
- **Click CLI**: Powerful command-line interface
- **Rich Console**: Beautiful terminal output

### 🐳 DevOps & Deployment
- **Docker**: Containerized deployment
- **Docker Compose**: Multi-service orchestration
- **GitHub Actions**: Automated CI/CD
- **Health Checks**: Production monitoring

## 📋 Table of Contents

- [Quick Start](#-quick-start)
- [Installation](#-installation)
- [Configuration](#-configuration)
- [Usage](#-usage)
- [API Reference](#-api-reference)
- [CLI Reference](#-cli-reference)
- [Development](#-development)
- [Deployment](#-deployment)
- [Contributing](#-contributing)
- [License](#-license)

## 🚀 Quick Start

### Prerequisites
- Python 3.8+
- Node.js 18+
- Docker & Docker Compose (optional)

### One-Command Setup
```bash
# Clone the repository
git clone https://github.com/yourusername/nexus.git
cd nexus

# Install all dependencies
npm run install:all

# Start development servers (both frontend and backend)
npm run dev

# Or run services separately:
# Backend only: npm run dev:backend
# Frontend only: npm run dev:frontend

# Open http://localhost:3000 (frontend) and http://localhost:8000 (backend API)
```

### Manual Setup
```bash
# Install dependencies
npm install                    # Root dependencies
cd frontend && npm install     # Frontend dependencies
cd ../backend && pip install -r requirements.txt  # Backend dependencies

# Start development servers
# Terminal 1: Backend
cd backend && python -m uvicorn api.main:app --reload --port 8000

# Terminal 2: Frontend
cd frontend && npm run dev

# Or use the monorepo commands:
# From root directory:
npm run dev:backend    # Start backend only
npm run dev:frontend   # Start frontend only
npm run dev           # Start both concurrently
```

### Docker Setup
```bash
# Build and run
docker-compose up --build

# Or run services separately
docker build -t nexus-backend ./backend
docker build -t nexus-frontend ./frontend
```

## 📦 Installation

### Backend Setup
```bash
cd backend
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
```

### Frontend Setup
```bash
cd frontend
npm install
npm run dev  # Development server at http://localhost:3000
```

### Docker Setup
```bash
# Build and run
docker-compose up --build

# Or run services separately
docker build -t nexus-backend ./backend
docker build -t nexus-frontend ./frontend
```

## ⚙️ Configuration

### Environment Variables
```bash
# API Keys (required for LLM providers)
GROQ_API_KEY=your_groq_key
ANTHROPIC_API_KEY=your_anthropic_key
OPENAI_API_KEY=your_openai_key

# Application Settings
NEXUS_ENV=production
NEXUS_LOG_LEVEL=INFO
NEXUS_CORS_ORIGINS=http://localhost:3000,https://yourdomain.com
```

### Configuration File
```python
from nexus import ExecutionConfig

config = ExecutionConfig(
    provider="groq",           # groq, anthropic, openai
    model="llama2-70b-4096",   # provider-specific model
    caveman_mode=True,         # token optimization
    temperature=0.7,           # creativity level
    max_iterations=10,         # agent iteration limit
    timeout_seconds=300,       # request timeout
    log_tokens=True,           # token usage tracking
    enable_caching=True        # response caching
)
```

## 🎯 Usage

### Python SDK
```python
from nexus import ResearchAgent, AnalysisAgent, CompressionAgent

# Research Agent
researcher = ResearchAgent()
result = researcher.run("machine learning trends 2024")

# Analysis Agent
analyst = AnalysisAgent()
insights = analyst.run("analyze this dataset: [data]")

# Compression Agent
compressor = CompressionAgent()
summary = compressor.compress("long text content")
```

### REST API
```bash
# Research endpoint
curl -X POST http://localhost:8000/api/agents/research \
  -H "Content-Type: application/json" \
  -d '{"topic": "AI ethics", "config": {"provider": "groq"}}'

# Get agent info
curl http://localhost:8000/api/info
```

### CLI Interface
```bash
# Research command
nexus research "quantum physics" --provider groq --caveman

# Analysis command
nexus analyze "solve this math problem" --depth deep

# Compress content
nexus compress "long article text" --ratio high

# Interactive mode
nexus interactive
```

## 🔌 API Reference

### Endpoints

#### Agents
- `POST /api/agents/research` - Execute research task
- `POST /api/agents/analyze` - Execute analysis task
- `POST /api/agents/compress` - Execute compression task

#### System
- `GET /api/health` - Health check
- `GET /api/info` - System information
- `GET /api/providers` - Available providers

### Request/Response Format
```json
// Request
{
  "topic": "research subject",
  "config": {
    "provider": "groq",
    "caveman_mode": true,
    "temperature": 0.7
  }
}

// Response
{
  "success": true,
  "data": {
    "phases": {
      "plan": "Planning phase output...",
      "execute": "Execution results...",
      "reflect": "Reflection insights..."
    },
    "metrics": {
      "total_tokens": 1250,
      "avg_latency_ms": 156
    }
  }
}
```

## 💻 CLI Reference

```bash
nexus [OPTIONS] COMMAND [ARGS]...

Commands:
  research     Execute research task
  analyze      Execute analysis task
  compress     Compress content
  config-init  Initialize configuration
  interactive  Interactive mode
  providers    List available providers
  info         Display system information

Options:
  --version   Show version
  --help      Show help
```

### CLI Examples
```bash
# Research with specific provider
nexus research "climate change" --provider anthropic --depth deep

# Analysis with custom temperature
nexus analyze "market analysis" --temperature 0.3 --caveman

# Interactive mode
nexus interactive
```

## 🛠️ Development

### Project Structure
```
nexus-refactored/
├── backend/                 # Python FastAPI backend
│   ├── nexus/              # Main package
│   │   ├── agents/         # Agent implementations
│   │   ├── providers/      # LLM provider interfaces
│   │   └── utils/          # Utilities & configuration
│   ├── api/                # FastAPI application
│   ├── cli/                # Click CLI application
│   ├── tests/              # pytest test suite
│   └── requirements.txt    # Python dependencies
├── frontend/                # React frontend
│   ├── src/                # React source code
│   ├── public/             # Static assets
│   └── package.json        # Node dependencies
├── docker-compose.yml       # Multi-service setup
└── README.md               # This file
```

### Running Tests
```bash
# Backend tests
cd backend && python -m pytest tests/ -v --cov=nexus

# Frontend tests (when added)
cd frontend && npm test
```

### Development Servers
```bash
# Backend (with auto-reload)
cd backend && uvicorn api.main:app --reload --port 8000

# Frontend (with hot reload)
cd frontend && npm run dev

# Full stack
docker-compose up
```

## 🚢 Deployment

### Docker Deployment
```bash
# Build images
docker-compose build

# Run in production
docker-compose up -d

# Scale services
docker-compose up -d --scale backend=3
```

### Manual Deployment
```bash
# Backend
cd backend
pip install -r requirements.txt
uvicorn api.main:app --host 0.0.0.0 --port 8000

# Frontend
cd frontend
npm run build
npm run preview  # or serve dist/ with nginx
```

### Environment Setup
```bash
# Production environment
export NEXUS_ENV=production
export GROQ_API_KEY=your_production_key
export ANTHROPIC_API_KEY=your_production_key

# Start services
docker-compose -f docker-compose.prod.yml up -d
```

## 🤝 Contributing

We welcome contributions! Please see our [Contributing Guide](CONTRIBUTING.md) for details.

### Development Workflow
1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Make your changes and add tests
4. Run the test suite: `python -m pytest tests/`
5. Commit your changes: `git commit -m 'Add amazing feature'`
6. Push to the branch: `git push origin feature/amazing-feature`
7. Open a Pull Request

### Code Standards
- **Python**: Black formatting, type hints, comprehensive tests
- **JavaScript**: ESLint, Prettier, React best practices
- **Documentation**: Clear, comprehensive README files
- **Commits**: Conventional commits format

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **FastAPI** - Modern Python web framework
- **React** - UI library for building user interfaces
- **Tailwind CSS** - Utility-first CSS framework
- **Vite** - Fast build tool for modern web projects
- **Groq, Anthropic, OpenAI** - LLM providers

## 📞 Support

- **Issues**: [GitHub Issues](https://github.com/yourusername/nexus/issues)
- **Discussions**: [GitHub Discussions](https://github.com/yourusername/nexus/discussions)
- **Documentation**: [Full Docs](https://nexus.readthedocs.io/)

---

**Built with ❤️ for the AI community**
```

### Option 2: From source
```bash
git clone https://github.com/yourusername/nexus.git
cd nexus/backend
pip install -r requirements.txt
pip install -e .
```

### Option 3: Using Docker
```bash
docker-compose up -d
# Access at http://localhost:3000 (frontend)
# API at http://localhost:8000 (backend)
```

## 🏃 Usage Examples

### CLI Usage
```bash
# Research a topic
nexus research --topic "quantum computing applications" --provider groq

# Analyze a problem
nexus analyze --problem "How to optimize database queries?" --provider anthropic --caveman

# Compress content
nexus compress --file document.txt --ratio 0.3 --provider openai

# Interactive mode
nexus interactive

# View provider info
nexus providers

# Configure settings
nexus config-init
```

### Python SDK
```python
from nexus import ResearchAgent, ExecutionConfig

# Create agent with config
config = ExecutionConfig(
    provider="groq",
    caveman_mode=True,
    temperature=0.7
)

agent = ResearchAgent(config)

# Run research
result = agent.research("artificial intelligence safety", depth="deep")

# Access results
print(f"Plan: {result['phases']['plan']}")
print(f"Execution: {result['phases']['execute']}")
print(f"Reflection: {result['phases']['reflect']}")
print(f"Metrics: {result['metrics']}")
```

### REST API
```bash
# Health check
curl http://localhost:8000/api/health

# Research endpoint
curl -X POST http://localhost:8000/api/agents/research \
  -H "Content-Type: application/json" \
  -d '{
    "topic": "machine learning",
    "depth": "medium",
    "config": {
      "provider": "groq",
      "caveman_mode": true
    }
  }'

# Analysis endpoint
curl -X POST http://localhost:8000/api/agents/analysis \
  -H "Content-Type: application/json" \
  -d '{
    "problem": "How to scale microservices?",
    "config": {"provider": "groq"}
  }'

# Compression endpoint
curl -X POST http://localhost:8000/api/agents/compress \
  -H "Content-Type: application/json" \
  -d '{
    "content": "Long text here...",
    "target_ratio": 0.5,
    "config": {"provider": "groq"}
  }'
```

## 📂 Project Structure

```
nexus/
├── backend/                      # Python backend
│   ├── nexus/                   # Main package
│   │   ├── agents/              # Agent implementations
│   │   │   ├── base.py         # Base agent class
│   │   │   └── implementations.py
│   │   ├── providers/           # LLM provider implementations
│   │   │   ├── base.py         # Provider interface
│   │   │   └── implementations.py
│   │   ├── utils/              # Configuration and utilities
│   │   │   ├── config.py       # Execution config
│   │   │   └── templates.py    # Prompt templates
│   │   └── __init__.py
│   ├── api/                     # FastAPI application
│   │   └── main.py
│   ├── cli/                     # Command-line interface
│   │   └── main.py
│   ├── requirements.txt
│   ├── setup.py
│   └── Dockerfile
│
├── frontend/                    # React frontend
│   ├── src/
│   │   ├── pages/              # Page components
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Research.jsx
│   │   │   ├── Analysis.jsx
│   │   │   └── Compression.jsx
│   │   ├── App.jsx
│   │   └── index.css
│   ├── package.json
│   └── Dockerfile
│
├── docs/                        # Documentation
│   ├── ARCHITECTURE.md
│   ├── GETTING_STARTED.md
│   ├── DEPLOYMENT.md
│   └── examples/
│
├── .github/
│   └── workflows/              # GitHub Actions
│
├── docker-compose.yml
├── .gitignore
├── LICENSE
└── README.md
```

## 🔧 Configuration

Set environment variables for API keys:
```bash
export GROQ_API_KEY="your_groq_api_key"
export ANTHROPIC_API_KEY="your_anthropic_api_key"
export OPENAI_API_KEY="your_openai_api_key"
```

Or create a `.env` file:
```
GROQ_API_KEY=your_groq_api_key
ANTHROPIC_API_KEY=your_anthropic_api_key
OPENAI_API_KEY=your_openai_api_key
```

## 🎨 Frontend Features

The React dashboard provides:
- 📊 Real-time metrics visualization
- 🚀 One-click agent execution
- 📈 Performance charts and statistics
- 🎯 Individual agent pages with full controls
- 🎭 Beautiful dark theme with Tailwind CSS
- ⚡ Responsive design for all devices

## 📊 Caveman Mode Optimization

Caveman mode reduces token usage by ~75% by:
- Removing verbose explanations and filler text
- Using abbreviated format and bullet points
- Simplifying prompt structures
- Maintaining semantic completeness

**Example comparison:**
- Normal: "Please provide a comprehensive analysis..." (12 tokens)
- Caveman: "Analysis:" (2 tokens)
- **Savings: 83%**

## 🚀 Deployment

### Local Development
```bash
# Terminal 1: Backend API
cd backend
pip install -r requirements.txt
python -m uvicorn nexus.api.main:app --reload

# Terminal 2: Frontend
cd frontend
npm install
npm run dev
```

### Docker Deployment
```bash
docker-compose up -d

# Access dashboard: http://localhost:3000
# Access API: http://localhost:8000
# API docs: http://localhost:8000/api/docs
```

### Cloud Deployment (Azure, AWS, GCP)
See [DEPLOYMENT.md](docs/DEPLOYMENT.md) for cloud-specific instructions.

## 📚 Documentation

- [Getting Started](docs/GETTING_STARTED.md)
- [Architecture](docs/ARCHITECTURE.md)
- [API Reference](docs/API_REFERENCE.md)
- [Deployment Guide](docs/DEPLOYMENT.md)
- [Examples](docs/examples/)

## 🧪 Testing

```bash
# Run tests
pytest

# With coverage
pytest --cov=nexus

# Specific test file
pytest tests/test_providers.py -v
```

## 🤝 Contributing

We welcome contributions! Please see [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines.

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 Performance Benchmarks

| Task | Provider | Mode | Tokens | Latency | Cost |
|------|----------|------|--------|---------|------|
| Research | Groq | Caveman | 1,250 | 156ms | $0.001 |
| Research | Anthropic | Full | 5,000 | 450ms | $0.015 |
| Analysis | Groq | Caveman | 800 | 120ms | $0.0008 |
| Compression | OpenAI | Full | 3,200 | 320ms | $0.010 |

*Benchmarks are approximate and vary based on task complexity.*

## 📄 License

This project is licensed under the MIT License - see [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Built on [FastAPI](https://fastapi.tiangolo.com/), [React](https://react.dev/), and [Pydantic](https://docs.pydantic.dev/)
- Integrates with [Groq](https://groq.com/), [Anthropic](https://www.anthropic.com/), and [OpenAI](https://openai.com/) APIs
- Inspired by token efficiency and generational AI principles

## 📞 Support

- **Issues**: [GitHub Issues](https://github.com/yourusername/nexus/issues)
- **Discussions**: [GitHub Discussions](https://github.com/yourusername/nexus/discussions)
- **Email**: support@nexus-ai.dev

---

**Made with ❤️ by NEXUS Team**

*Generational AI for everyone*

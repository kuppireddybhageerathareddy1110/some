# NEXUS Architecture

## Overview

NEXUS is a modular, production-ready AI agent platform designed for token efficiency, multi-provider support, and extensibility. The architecture follows a clear separation of concerns with distinct layers for configuration, providers, agents, APIs, and interfaces.

## System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                     User Interfaces                          │
│  ┌──────────────┬──────────────┬──────────────┐             │
│  │  Web Dashboard  │  REST API  │  CLI Tool  │             │
│  │  (React)        │ (FastAPI)  │ (Click)    │             │
│  └──────────────┴──────────────┴──────────────┘             │
└─────────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────────┐
│                    API Layer                                 │
│  ┌──────────────────────────────────────────────────────┐  │
│  │          FastAPI Application (main.py)              │  │
│  │  - REST endpoints                                   │  │
│  │  - Request validation (Pydantic)                    │  │
│  │  - CORS middleware                                  │  │
│  └──────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────────┐
│                    Agent Layer                               │
│  ┌──────────────┬──────────────┬──────────────┐             │
│  │ Research   │ Analysis   │ Compression   │             │
│  │ Agent      │ Agent      │ Agent         │             │
│  └──────────────┴──────────────┴──────────────┘             │
│           ↓                                                  │
│  ┌──────────────────────────────────────────────────────┐  │
│  │         Base Agent Class                             │  │
│  │  - Plan phase                                        │  │
│  │  - Execute phase                                     │  │
│  │  - Reflect phase (Plan-Execute-Reflect pattern)      │  │
│  │  - Execution history & tracing                       │  │
│  └──────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────────┐
│                   Provider Layer                             │
│  ┌──────────────┬──────────────┬──────────────┐             │
│  │  Groq      │  Anthropic   │  OpenAI    │             │
│  │  Provider  │  Provider    │  Provider  │             │
│  └──────────────┴──────────────┴──────────────┘             │
│           ↓                                                  │
│  ┌──────────────────────────────────────────────────────┐  │
│  │        Base Provider Class                           │  │
│  │  - Complete method                                   │  │
│  │  - Stream method                                     │  │
│  │  - Token tracking                                    │  │
│  └──────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────────┐
│                  Utilities Layer                             │
│  ┌──────────────┬──────────────┬──────────────┐             │
│  │ Configuration│ Templates   │ Tracing     │             │
│  │ - Config    │ - Prompts    │ - Traces    │             │
│  │ - Dataclass│ - Caveman    │ - Metrics   │             │
│  └──────────────┴──────────────┴──────────────┘             │
└─────────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────────┐
│                  External Services                           │
│  ┌──────────────┬──────────────┬──────────────┐             │
│  │  Groq API   │  Anthropic   │  OpenAI    │             │
│  │             │  API         │  API       │             │
│  └──────────────┴──────────────┴──────────────┘             │
└─────────────────────────────────────────────────────────────┘
```

## Core Components

### 1. Configuration Layer (`utils/config.py`)

**Responsibilities:**
- Centralized execution configuration
- Trace collection and metrics
- Runtime settings management

**Key Classes:**
- `ExecutionConfig` - Main configuration dataclass
- `ExecutionTrace` - Single execution trace
- `TraceCollector` - Aggregates traces and metrics

### 2. Provider Layer (`providers/`)

**Responsibilities:**
- Abstract LLM provider interface
- Concrete implementations for each provider
- Token counting and latency tracking
- Streaming support

**Key Classes:**
- `LLMProvider` - Abstract base class
- `GroqProvider` - Groq API implementation
- `AnthropicProvider` - Anthropic API implementation
- `OpenAIProvider` - OpenAI API implementation
- `ProviderFactory` - Factory for creating providers

**Design Pattern:** Factory Pattern + Strategy Pattern

### 3. Agent Layer (`agents/`)

**Responsibilities:**
- Implement specialized agent types
- Plan-Execute-Reflect workflow
- Execution history management
- Token usage tracking

**Key Classes:**
- `Agent` - Base agent class (implements PER)
- `ResearchAgent` - Topic research
- `AnalysisAgent` - Problem analysis
- `CompressionAgent` - Content compression

**Design Pattern:** Template Method Pattern + Plan-Execute-Reflect

### 4. API Layer (`api/main.py`)

**Responsibilities:**
- REST endpoint definitions
- Request/response validation
- Error handling
- Streaming support
- Health checks

**Endpoints:**
- `GET /api/health` - Health check
- `GET /api/info` - System information
- `POST /api/agents/research` - Research agent
- `POST /api/agents/analysis` - Analysis agent
- `POST /api/agents/compress` - Compression agent
- `POST /api/stream/*` - Streaming endpoints

### 5. CLI Layer (`cli/main.py`)

**Responsibilities:**
- Command-line interface
- User-friendly output formatting
- Configuration management
- Interactive mode

**Commands:**
- `research` - Execute research task
- `analyze` - Execute analysis task
- `compress` - Compress content
- `providers` - List available providers
- `config-init` - Initialize configuration
- `interactive` - Interactive mode

### 6. Template & Prompt Layer (`utils/templates.py`)

**Responsibilities:**
- Prompt template management
- Caveman mode optimization
- System prompt generation
- Token reduction strategies

**Features:**
- 75% token reduction via caveman mode
- Multiple template types (research, analysis, compression)
- Verbose and caveman modes

## Data Flow

### Typical Request Flow

```
1. User Input (Web/CLI/API)
   ↓
2. Request Validation (Pydantic)
   ↓
3. ExecutionConfig Creation
   ↓
4. ProviderFactory.create() → LLMProvider instance
   ↓
5. Agent instantiation with config + provider
   ↓
6. Agent.run() → Plan → Execute → Reflect
   ↓
7. TraceCollector collects metrics
   ↓
8. Response with results + metrics
```

### Agent Workflow (PER Pattern)

```
User Task Input
   ↓
PLAN PHASE:
- Break down task
- Create action plan
- Log trace
   ↓
EXECUTE PHASE:
- Perform task
- Call LLM provider
- Track tokens
   ↓
REFLECT PHASE:
- Evaluate results
- Identify improvements
- Final metrics
   ↓
Return Results + Metrics
```

## Key Design Patterns

### 1. Factory Pattern
**Used in:** `ProviderFactory`
- Abstracts provider creation
- Enables easy provider switching
- Supports dynamic registration

### 2. Strategy Pattern
**Used in:** `LLMProvider` implementations
- Different provider strategies
- Same interface, different implementations
- Runtime strategy selection

### 3. Template Method Pattern
**Used in:** Base `Agent` class
- Plan, Execute, Reflect phases
- Subclasses override specific phases
- Common workflow structure

### 4. Decorator Pattern (Implicit)
**Used in:** Caveman mode
- Transforms prompts
- Reduces token usage
- Transparent to users

## Scaling Considerations

### Horizontal Scaling
- Stateless API design
- Load balancer ready
- Docker container support
- Kubernetes deployment ready

### Vertical Scaling
- Efficient memory usage
- Minimal dependencies
- Caching support (Redis optional)
- Connection pooling

### Multi-Provider Support
- Easy provider addition
- Fallback mechanism
- Load distribution
- Cost optimization

## Security Considerations

### API Keys
- Environment variable management
- No hardcoded credentials
- Validation on startup
- Secure transmission to LLM services

### Input Validation
- Pydantic validation
- Type checking
- Size limits
- Rate limiting ready

### Error Handling
- Graceful degradation
- Detailed logging
- Exception handling
- Health checks

## Performance Optimization

### Token Efficiency
- Caveman mode (75% reduction)
- Prompt optimization
- Context caching
- Streaming support

### Latency Optimization
- Groq for speed (fastest provider)
- Connection pooling
- Async support
- Progressive loading

### Cost Optimization
- Provider selection
- Caveman mode
- Batch processing
- Caching strategy

## Extension Points

### Adding New Providers
1. Create class inheriting from `LLMProvider`
2. Implement `complete()` and `stream()`
3. Register with `ProviderFactory`

### Adding New Agents
1. Inherit from `Agent`
2. Override plan/execute/reflect if needed
3. Add to agents package

### Custom Prompts
1. Add templates to `PromptTemplate`
2. Update `utils/templates.py`
3. Use in agents

## Dependencies

### Backend
- **FastAPI** - Web framework
- **Pydantic** - Data validation
- **Click** - CLI framework
- **Rich** - Terminal formatting
- **groq/anthropic/openai** - LLM SDKs

### Frontend
- **React** - UI framework
- **React Router** - Routing
- **Recharts** - Charting
- **Tailwind CSS** - Styling
- **Axios** - HTTP client

## Directory Structure

```
nexus/
├── backend/
│   ├── nexus/
│   │   ├── agents/
│   │   │   ├── base.py          # Base agent class
│   │   │   ├── implementations.py # Specialized agents
│   │   │   └── __init__.py
│   │   ├── providers/
│   │   │   ├── base.py          # Provider interface
│   │   │   ├── implementations.py # Provider implementations
│   │   │   └── __init__.py
│   │   ├── utils/
│   │   │   ├── config.py        # Configuration
│   │   │   ├── templates.py     # Prompt templates
│   │   │   └── __init__.py
│   │   └── __init__.py
│   ├── api/
│   │   └── main.py              # FastAPI app
│   ├── cli/
│   │   └── main.py              # Click CLI
│   ├── requirements.txt
│   └── setup.py
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   └── index.css
│   ├── package.json
│   └── Dockerfile
└── docs/
    └── ARCHITECTURE.md
```

---

**NEXUS: Generational AI for Everyone** 🚀

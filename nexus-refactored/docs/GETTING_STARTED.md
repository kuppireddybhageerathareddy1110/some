# Getting Started with NEXUS

Welcome to NEXUS! This guide will help you get up and running in 5 minutes.

## Prerequisites

- Python 3.8+ (for backend)
- Node.js 16+ (for frontend)
- Docker (optional, for containerized deployment)
- API keys from at least one LLM provider:
  - [Groq](https://console.groq.com) (Recommended for getting started - free tier available)
  - [Anthropic](https://console.anthropic.com)
  - [OpenAI](https://platform.openai.com)

## Step 1: Get Your API Keys

### Groq (Recommended - Free & Fast)
1. Go to https://console.groq.com
2. Sign up or log in
3. Create an API key in the API keys section
4. Copy your API key

### Anthropic
1. Go to https://console.anthropic.com
2. Sign up or log in
3. Create an API key
4. Copy your API key

### OpenAI
1. Go to https://platform.openai.com
2. Sign up or log in
3. Create an API key in Account settings
4. Copy your API key

## Step 2: Setup Environment

### Option A: Local Development (Recommended for first-time users)

```bash
# Clone the repository
git clone https://github.com/yourusername/nexus.git
cd nexus

# Set API keys in terminal
export GROQ_API_KEY="your_groq_api_key_here"

# Or create a .env file
echo "GROQ_API_KEY=your_groq_api_key_here" > .env
```

### Option B: Docker (Recommended for production)

```bash
# Clone the repository
git clone https://github.com/yourusername/nexus.git
cd nexus

# Create .env file with API keys
cat > .env << EOF
GROQ_API_KEY=your_groq_api_key_here
ANTHROPIC_API_KEY=your_anthropic_api_key_here
OPENAI_API_KEY=your_openai_api_key_here
EOF

# Start with docker-compose
docker-compose up -d

# Access
# Frontend: http://localhost:3000
# API: http://localhost:8000
# API Docs: http://localhost:8000/api/docs
```

## Step 3: Use NEXUS

### Option A: Using the Web Dashboard

1. Start the frontend:
```bash
cd frontend
npm install
npm run dev
```

2. Start the backend:
```bash
cd backend
pip install -r requirements.txt
python -m uvicorn nexus.api.main:app --reload
```

3. Open http://localhost:5173 (frontend) in your browser

4. Click on any agent (Research, Analysis, Compression) to get started

### Option B: Using the CLI

```bash
# Install backend dependencies
cd backend
pip install -r requirements.txt
pip install -e .

# Research a topic
nexus research --topic "AI in healthcare"

# Analyze a problem
nexus analyze --problem "How to reduce latency in APIs?"

# Compress content
nexus compress --file document.txt --ratio 0.5

# Interactive mode
nexus interactive

# View available providers
nexus providers
```

### Option C: Using Python SDK

```python
from nexus import ResearchAgent, ExecutionConfig

# Create configuration
config = ExecutionConfig(
    provider="groq",          # Use groq, anthropic, or openai
    caveman_mode=True,        # 75% token reduction
    temperature=0.7
)

# Create agent
agent = ResearchAgent(config)

# Run research
result = agent.research(
    topic="quantum computing applications",
    depth="medium"
)

# Print results
print("Plan:", result['phases']['plan'])
print("Execution:", result['phases']['execute'])
print("Reflection:", result['phases']['reflect'])
print("Metrics:", result['metrics'])
```

### Option D: Using REST API

```bash
# Health check
curl http://localhost:8000/api/health

# Research
curl -X POST http://localhost:8000/api/agents/research \
  -H "Content-Type: application/json" \
  -d '{
    "topic": "machine learning basics",
    "depth": "medium",
    "config": {
      "provider": "groq",
      "caveman_mode": true
    }
  }'

# Full API documentation
# Open: http://localhost:8000/api/docs
```

## Step 4: Explore Features

### Research Agent
- Deep research on any topic
- Plan-execute-reflect pattern
- Token-efficient caveman mode
- Real-time metrics

### Analysis Agent
- Analyze complex problems
- Structured solutions
- Root cause analysis
- Implementation recommendations

### Compression Agent
- Compress documents and articles
- Text summarization
- Preserve key information
- Configurable compression ratio

## Understanding Caveman Mode

Caveman mode provides **75% token reduction** by:
- Minimizing verbose explanations
- Using abbreviated formats
- Focusing on essentials
- Maintaining accuracy

**Example:**
```
Normal: "Please provide a comprehensive analysis of the following..."
Caveman: "Analysis:"
Savings: 80% of tokens, same result!
```

## Common Patterns

### Pattern 1: Quick Research
```python
from nexus import ResearchAgent, ExecutionConfig

config = ExecutionConfig(provider="groq", caveman_mode=True)
agent = ResearchAgent(config)
result = agent.research("topic", depth="shallow")
```

### Pattern 2: Detailed Analysis
```python
from nexus import AnalysisAgent, ExecutionConfig

config = ExecutionConfig(provider="anthropic", caveman_mode=False)
agent = AnalysisAgent(config)
result = agent.analyze("complex problem")
```

### Pattern 3: Content Compression
```python
from nexus import CompressionAgent, ExecutionConfig

config = ExecutionConfig(provider="groq")
agent = CompressionAgent(config)
result = agent.compress(long_document, target_ratio=0.3)
```

## Troubleshooting

### Issue: "API key not set"
**Solution:** Set your API keys:
```bash
export GROQ_API_KEY="your_key"
# or use .env file
```

### Issue: "Connection refused"
**Solution:** Make sure backend is running:
```bash
python -m uvicorn nexus.api.main:app --reload
```

### Issue: "Module not found"
**Solution:** Install backend as editable package:
```bash
cd backend
pip install -e .
```

### Issue: "Port already in use"
**Solution:** Use different ports:
```bash
# API
python -m uvicorn nexus.api.main:app --port 8001

# Frontend
cd frontend
npm run dev -- --port 5174
```

## Next Steps

1. **Explore Documentation**
   - [Architecture Guide](ARCHITECTURE.md)
   - [API Reference](API_REFERENCE.md)
   - [Deployment Guide](DEPLOYMENT.md)

2. **Try Examples**
   - Check `docs/examples/` for more code samples
   - Run example scripts to see NEXUS in action

3. **Configure for Production**
   - Set up proper error handling
   - Configure logging
   - Set up monitoring

4. **Deploy to Cloud**
   - Docker support ready
   - See [Deployment Guide](DEPLOYMENT.md)

## Getting Help

- 📖 Read the [full documentation](../)
- 🐛 Report bugs on [GitHub Issues](https://github.com/yourusername/nexus/issues)
- 💬 Ask questions in [GitHub Discussions](https://github.com/yourusername/nexus/discussions)
- 📧 Email: support@nexus-ai.dev

---

**Happy exploring! 🚀**

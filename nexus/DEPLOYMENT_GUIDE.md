# 🚀 NEXUS Deployment & Technology Guide

## Quick Overview

**NEXUS** is a production-ready AI agent platform built from integrating:
- CAVEMAN (token efficiency) 
- Agentic Research Assistant (workflows)
- Multi-provider support
- Real-time monitoring

---

## 🏗️ Technology Stack

### Backend
- **Python 3.8+** - Core language
- **Groq/Anthropic/OpenAI** - LLM providers
- **Streamlit** - Web dashboard
- **Rich** - CLI formatting

### Key Libraries
- `groq` (0.4.1+) - Groq API client
- `anthropic` (0.7.1+) - Anthropic API client  
- `openai` (1.0.0+) - OpenAI API client
- `streamlit` (1.28.0+) - Web UI
- `plotly` (5.14.0+) - Visualization
- `pydantic` (2.0.0+) - Data validation
- `python-dotenv` (1.0.0+) - Environment management

### Deployment Options
- **Local** - Laptop/desktop execution
- **Docker** - Containerized deployment
- **AWS Lambda** - Serverless research
- **Google Cloud Functions** - GCP deployment
- **Azure Functions** - Azure deployment
- **Kubernetes** - Enterprise scaling

---

## 📦 Installation

### Method 1: Manual (5 minutes)
```bash
# Clone/download
git clone https://github.com/nexus-ai/nexus.git
cd nexus

# Install dependencies
pip install -r requirements.txt

# Set API key
export GROQ_API_KEY="sk_..."  # Get from console.groq.com

# Run
python nexus_cli.py showcase
```

### Method 2: Setup Wizard (Interactive)
```bash
python setup_wizard.py
# Guides through everything
```

### Method 3: Quick Start
```bash
python quickstart.py
# 5-minute interactive quick start
```

### Method 4: Docker
```bash
# Build
docker build -t nexus .

# Run research
docker run -e GROQ_API_KEY=sk_... nexus research "Goal"

# Run dashboard
docker run -p 8501:8501 -e GROQ_API_KEY=sk_... nexus-dashboard
```

---

## 🖥️ Running NEXUS

### CLI Usage
```bash
# Research
python nexus_cli.py research "What are AI trends in 2025?"

# Analysis
python nexus_cli.py analyze "Identify risks" --data report.txt

# Compression
python nexus_cli.py compress document.txt --level heavy

# Interactive demo
python nexus_cli.py showcase

# Configuration check
python nexus_cli.py config
```

### Python SDK Usage
```python
from nexus import ResearchAgent, ExecutionConfig

# Configure
config = ExecutionConfig(
    provider="groq",
    caveman_mode=True,
    max_iterations=10
)

# Create agent
agent = ResearchAgent(config)

# Run research
result = agent.run("Your research goal")

# Access results
print(result['report'])
print(result['tokens_used']['total'])
```

### Web Dashboard
```bash
streamlit run nexus_dashboard.py
# Opens at http://localhost:8501
```

---

## 🔌 Provider Configuration

### Groq (Recommended for Free Tier)
```bash
export GROQ_API_KEY="gsk_..."  # Get from console.groq.com
# Features: Free, 30 req/min, Fast (Llama 3.3)
```

### Anthropic
```bash
export ANTHROPIC_API_KEY="sk-ant-..."  # Get from console.anthropic.com
# Features: Claude 3.5 Haiku, $0.25/1M input tokens
```

### OpenAI
```bash
export OPENAI_API_KEY="sk-..."  # Get from platform.openai.com
# Features: GPT-4 models, $0.15/1M input tokens
```

### Multiple Providers
```bash
# Set all three
export GROQ_API_KEY="..."
export ANTHROPIC_API_KEY="..."
export OPENAI_API_KEY="..."

# Use in code
config = ExecutionConfig(provider="groq")  # Or anthropic, openai
```

---

## 📊 Architecture Overview

```
┌─────────────────────────────────────────────────┐
│          User Interfaces                        │
│  CLI    │  Python SDK  │  Web Dashboard         │
└─────────────────────────────────────────────────┘
                    ↓
┌─────────────────────────────────────────────────┐
│      NEXUS Core (nexus_core.py)                │
│  - Agents (Research, Analysis, Compression)    │
│  - Providers (Factory pattern)                 │
│  - Execution Config & Tracing                  │
│  - Prompt Templates (Caveman & Verbose)        │
└─────────────────────────────────────────────────┘
                    ↓
┌─────────────────────────────────────────────────┐
│        LLM Provider Layer                       │
│  Groq      │ Anthropic   │ OpenAI              │
│  (Free)    │ (Premium)   │ (Premium)           │
└─────────────────────────────────────────────────┘
```

---

## 🔐 Security Considerations

### API Keys
- Store in environment variables
- Use `.env` file locally (never commit!)
- Use secrets in production (AWS/GCP/Azure)
- Rotate regularly

### Data Privacy
- No data stored on NEXUS servers
- Everything processed in-memory
- Local execution by default
- Optional self-hosting

### Network Security
- HTTPS for all API calls
- SSL/TLS encryption
- No sensitive logging
- Audit trails available

---

## 📈 Performance Tuning

### Optimization Tips
1. **Use caveman_mode=True** (75% token savings)
2. **Batch process** for efficiency
3. **Enable caching** for repeated queries
4. **Monitor token usage** to control costs
5. **Use Groq** for free tier or performance

### Configuration for Performance
```python
config = ExecutionConfig(
    provider="groq",           # Fastest
    caveman_mode=True,         # 75% tokens
    temperature=0.3,           # Lower = faster
    max_iterations=5,          # Fewer = faster
    enable_caching=True,       # Avoid repeats
    log_tokens=True            # Track usage
)
```

---

## 🚨 Troubleshooting

### Issue: API Key Not Found
```bash
# Solution
export GROQ_API_KEY="your-key-here"
echo $GROQ_API_KEY  # Verify it's set

# Or use .env
echo "GROQ_API_KEY=sk_..." > .env
```

### Issue: Rate Limited
```python
# Solution: Use different provider or add backoff
from nexus import ExecutionConfig, ResearchAgent
import time

config = ExecutionConfig(provider="anthropic")  # Higher limits
try:
    agent = ResearchAgent(config)
    result = agent.run("goal")
except Exception as e:
    if "rate" in str(e):
        time.sleep(60)
        result = agent.run("goal")
```

### Issue: High Token Usage
```python
# Solution: Enable caveman mode
config = ExecutionConfig(
    caveman_mode=True,        # NOT False
    temperature=0.3           # Lower = cheaper
)
```

### Issue: Dashboard Not Loading
```bash
# Solution: Check port and refresh
streamlit run nexus_dashboard.py --server.port 8501
# Then visit http://localhost:8501
```

---

## 📦 Deployment Checklist

### Before Production
- [ ] Set API keys securely
- [ ] Test with sample data
- [ ] Monitor token usage first day
- [ ] Set up error handling
- [ ] Enable logging/tracing
- [ ] Configure backups
- [ ] Set up monitoring
- [ ] Document procedures

### Deployment
- [ ] Choose hosting (AWS/GCP/Azure/Local)
- [ ] Set up environment variables
- [ ] Configure resource limits
- [ ] Set up security groups
- [ ] Enable HTTPS
- [ ] Configure load balancing
- [ ] Set up auto-scaling
- [ ] Enable monitoring/alerts

### Post-Deployment
- [ ] Monitor error rates
- [ ] Track token usage
- [ ] Watch cost trends
- [ ] Gather user feedback
- [ ] Optimize based on usage
- [ ] Update documentation
- [ ] Schedule updates
- [ ] Plan next phase

---

## 🎯 Common Deployment Scenarios

### Scenario 1: Individual Researcher
```bash
# Local laptop execution
python quickstart.py
# or
python nexus_cli.py research "Your goal"

# Cost: Free (Groq) or $0.30 per 5-task research
```

### Scenario 2: Small Team
```bash
# Shared server with dashboard
streamlit run nexus_dashboard.py --server.address team-server.com

# Cost: Minimal ($0-50/month depending on usage)
```

### Scenario 3: Enterprise
```bash
# Docker + Kubernetes deployment
helm install nexus ./helm-chart
kubectl scale deployment nexus --replicas 5

# Cost: Infrastructure + API calls ($100-1000/month)
```

### Scenario 4: Batch Processing
```bash
# AWS Lambda for scalability
# Deploy via serverless framework
serverless deploy

# Cost: $0.20 per 1M requests + API calls
```

---

## 💰 Cost Estimation

### Free Tier
- **Provider:** Groq
- **Limit:** 30 requests/minute, 6000 requests/day
- **Daily capacity:** ~35 research goals
- **Monthly cost:** $0

### Moderate Use
- **Provider:** Groq → Anthropic
- **Daily:** 100 research goals
- **Monthly cost:** ~$30 (Anthropic)

### Heavy Use
- **Provider:** Anthropic + OpenAI mix
- **Daily:** 1000+ research goals
- **Monthly cost:** ~$300-500

### Enterprise
- **Provider:** Full setup + self-hosting
- **Daily:** Unlimited
- **Monthly cost:** $1000+ (mostly infrastructure)

**With caveman_mode:** Reduce all costs by 66%

---

## 📊 Monitoring Dashboard

Access web dashboard:
```bash
streamlit run nexus_dashboard.py
```

Features:
- 📈 Real-time token tracking
- 📊 Execution history
- 🎯 Success rate metrics
- 📉 Cost trends
- 🔄 Provider comparison
- 📝 Full execution details

---

## 🔄 Update & Maintenance

### Check Current Version
```python
import nexus
print(nexus.__version__)  # e.g., "1.0.0"
```

### Update Dependencies
```bash
pip install --upgrade -r requirements.txt
```

### Stay Updated
```bash
# Watch repository for updates
# GitHub: nexus-ai/nexus

# Subscribe to newsletter for announcements
# Email: updates@nexus-ai.com
```

---

## 🎓 Learning Resources

1. **README.md** - Main documentation
2. **PROJECT_INDEX.md** - Complete guide
3. **INTEGRATION_GUIDE.md** - Integration patterns
4. **MANIFESTO.md** - Vision & philosophy
5. **examples_research.py** - Working examples
6. **examples_analysis.py** - More examples

---

## 🆘 Support

### Documentation
- 📖 Complete README
- 📚 Integration guide
- 🎯 Project index

### Community
- 💬 GitHub Discussions
- 🐛 GitHub Issues
- 📧 Email support

---

## 🚀 Next Steps

1. **Install:** `python setup_wizard.py`
2. **Try:** `python nexus_cli.py showcase`
3. **Learn:** Read README.md
4. **Build:** Create your first agent
5. **Deploy:** Use deployment guide

---

**Questions?** Read the docs or open an issue.

**Ready to go?** Run: `python quickstart.py`


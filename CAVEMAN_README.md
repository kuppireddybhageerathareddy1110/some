# 🦴 CAVEMAN AGENT - QUICK START

Ultra-efficient AI research agent. Supports Groq & Anthropic free APIs.

## INSTALL

```bash
pip install anthropic groq rich --break-system-packages
```

## SETUP API KEY

### Option 1: Groq (RECOMMENDED - Fast & Free)
```bash
# Get key: https://console.groq.com/
export GROQ_API_KEY='your-key-here'
```

### Option 2: Anthropic
```bash
# Get key: https://console.anthropic.com/
export ANTHROPIC_API_KEY='your-key-here'
```

## RUN

```bash
python3 caveman_agent.py
```

## WHAT IT DO

1. **PLAN** - Break goal into tasks (caveman-compressed prompts)
2. **EXECUTE** - Do each task (context from previous)
3. **REFLECT** - Check progress every 2 tasks
4. **REPORT** - Generate final markdown report

## TOKEN EFFICIENCY

- Caveman mode = ~75% fewer tokens
- Compressed prompts (no fluff)
- Short context passing
- JSON-only responses
- Perfect for free APIs with rate limits

## MODELS

- **Groq**: Llama 3.3 70B (free, 30 req/min)
- **Anthropic**: Claude 3.5 Haiku (cheap, fast)

## EXAMPLE GOALS

- "Compare top 5 AI coding tools"
- "Research RAG best practices 2024"
- "Groq vs OpenAI vs Anthropic APIs"
- "How to build production LLM app"

## WHY CAVEMAN

Less words = less tokens = more requests on free tier.
Agent still smart. Just talk like caveman. 🦴

## OUTPUT

Report saved as: `caveman_report_YYYYMMDD_HHMMSS.md`

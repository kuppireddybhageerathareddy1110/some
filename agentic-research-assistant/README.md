# 🤖 Autonomous AI Research Assistant

An intelligent agentic system that autonomously plans, executes, and reflects on research tasks using Claude AI.

## 🎯 What This Does

This project demonstrates **true agentic AI workflows**:

1. **Planning Agent** - Breaks down research goals into actionable tasks
2. **Execution Agent** - Performs research and gathers information  
3. **Reflection Agent** - Evaluates progress and adjusts strategy
4. **Report Generation** - Synthesizes findings into comprehensive reports

## 🏗️ Architecture

```
User Goal → Planning → Execution Loop → Reflection → Final Report
                ↑            ↓              ↓
                └────────────┴──────────────┘
                     (Iterative Feedback)
```

### Key Agentic Features

- **Autonomous Task Decomposition** - AI breaks down complex goals
- **Iterative Execution** - Multi-step reasoning with context
- **Self-Reflection** - Evaluates own progress and adjusts
- **Memory System** - Maintains context across iterations
- **Dynamic Planning** - Adapts based on results

## 🚀 Quick Start

### 1. Get Your Free API Key

1. Visit [Anthropic Console](https://console.anthropic.com/)
2. Sign up (free tier available)
3. Navigate to API Keys
4. Generate a new key

### 2. Set Up Environment

```bash
# Clone/download the project
cd agentic-research-assistant

# Install dependencies
pip install -r requirements.txt

# Set your API key (choose one method):

# Option A: Export in terminal
export ANTHROPIC_API_KEY='your-api-key-here'

# Option B: Add to ~/.bashrc or ~/.zshrc
echo 'export ANTHROPIC_API_KEY="your-api-key-here"' >> ~/.bashrc
source ~/.bashrc

# Option C: Create .env file (if using python-dotenv)
echo 'ANTHROPIC_API_KEY=your-api-key-here' > .env
```

### 3. Run the Agent

```bash
python agent.py
```

### 4. Enter Your Research Goal

Examples:
- "Research the top 5 AI coding assistant tools and compare their features"
- "Investigate emerging trends in autonomous AI agents"
- "Analyze best practices for building LLM applications"

## 📊 Example Output

The agent will:

1. **Plan** - Create 3-5 specific tasks
2. **Execute** - Perform each task with context from previous steps
3. **Reflect** - Evaluate progress after every 2 tasks
4. **Generate** - Create a comprehensive Markdown report

Sample workflow:
```
🧠 Planning Agent
  Task 1: Search for top AI coding tools
  Task 2: Extract key features and pricing
  Task 3: Compare tools side-by-side
  Task 4: Generate recommendation report

⚡ Executing Task 1...
✓ Completed

🤔 Reflection Agent
  Goal Achieved: false
  Continue: true

⚡ Executing Task 2...
...

📄 Final Report Generated
✓ Saved to: research_report_20240418_143022.md
```

## 💡 Why This Project Matters

### Demonstrates Agentic AI Concepts

- **Autonomous Decision Making** - Agent decides what to do next
- **Multi-Agent Architecture** - Specialized agents for different roles
- **Iterative Improvement** - Learns and adapts during execution
- **Tool Orchestration** - Combines multiple AI capabilities

### Real-World Applications

- Automated research and analysis
- Content generation pipelines
- Market intelligence gathering
- Competitive analysis
- Technical documentation

## 🛠️ Tech Stack

- **Python 3.9+** - Core language
- **Anthropic Claude API** - AI reasoning (Claude 3.5 Haiku)
- **Rich** - Beautiful terminal UI
- **JSON** - Structured data exchange between agents

### Why Claude Haiku?

- ✅ **Fast** - Sub-second responses
- ✅ **Free Tier** - Generous limits for testing
- ✅ **Capable** - Strong reasoning for agentic tasks
- ✅ **Cost-Effective** - Perfect for demos and learning

## 📁 Project Structure

```
agentic-research-assistant/
├── agent.py              # Main agentic system
├── requirements.txt      # Python dependencies
├── README.md            # This file
└── research_report_*.md # Generated reports
```

## 🎥 Demo Features for Loom Video

When recording your demo, highlight:

1. **Input** - Show entering a research goal
2. **Planning** - Watch AI break it into tasks
3. **Execution** - See each task being performed
4. **Reflection** - Agent evaluating its own progress
5. **Output** - Final comprehensive report

### Sample Demo Script

```
"Let me show you an autonomous AI research assistant.

I'll enter a goal: 'Research top 5 AI coding tools'

Watch as the Planning Agent breaks this into specific tasks...
[Show planning output]

Now the Execution Agent performs each task autonomously...
[Show 1-2 task executions]

After every 2 tasks, the Reflection Agent evaluates progress...
[Show reflection decision]

Finally, a comprehensive report is generated automatically...
[Show final report]

All of this happened autonomously - the agent planned, executed, 
reflected, and adapted without human intervention."
```

## 🔧 Customization

### Modify Agent Behavior

Edit `agent.py`:

```python
# Change model (faster/slower)
self.model = "claude-3-5-haiku-20241022"  # Fast
# self.model = "claude-3-5-sonnet-20241022"  # More capable

# Adjust iteration limit
self.max_iterations = 5  # Default

# Modify task count in planning prompt
# Change "3-5 specific tasks" to "5-7 specific tasks"
```

### Add Real Web Search

Currently uses simulated search. To add real search:

```python
# Install: pip install duckduckgo-search

from duckduckgo_search import DDGS

def execute_task(self, task, context):
    if task['action'] == 'search':
        ddgs = DDGS()
        results = ddgs.text(task['description'], max_results=5)
        # Process results...
```

## 🎓 Learning Outcomes

Building this teaches:

- **Agent Architecture Design** - Multi-agent systems
- **LLM Orchestration** - Chaining AI calls effectively  
- **Prompt Engineering** - Getting structured outputs
- **Error Handling** - Robust API interactions
- **State Management** - Managing agent memory

## 🚧 Future Enhancements

Possible improvements:

- [ ] Real-time web search integration
- [ ] Vector database for memory
- [ ] Multi-agent collaboration
- [ ] Web UI with FastAPI + React
- [ ] Export to PDF/DOCX
- [ ] User feedback loop
- [ ] Cost tracking and optimization

## 📝 Submission Checklist

For your project submission:

- ✅ Code runs without errors
- ✅ README explains architecture
- ✅ Demo shows end-to-end workflow
- ✅ Loom video covers key concepts
- ✅ Document shows thought process

## 🤝 Support

If you encounter issues:

1. Check API key is set correctly: `echo $ANTHROPIC_API_KEY`
2. Verify internet connection
3. Ensure Python 3.9+ is installed
4. Check Anthropic API status

## 📄 License

MIT License - Free to use and modify

## 🎯 Key Takeaways for Evaluation

This project demonstrates:

1. **Agentic Thinking** - Not just prompts, but autonomous systems
2. **Modular Architecture** - Separated planning, execution, reflection
3. **Iterative Improvement** - Self-correcting workflows
4. **Production Mindset** - Error handling, logging, output management
5. **Scalability** - Easy to extend with more agents/tools

---

**Built to showcase autonomous AI agent design and execution.**

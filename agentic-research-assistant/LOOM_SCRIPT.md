# Loom Video Script: Autonomous AI Research Assistant

**Target Duration:** 7-9 minutes  
**Tone:** Professional but conversational, enthusiastic about the tech

---

## Opening (30 seconds)

**[Camera on, smiling]**

"Hi! I'm [Your Name], and I built an autonomous AI research assistant that demonstrates true agentic workflows. 

In the next 8 minutes, I'll show you:
- How it autonomously plans research tasks
- Executes them with iterative reasoning
- And reflects on its own progress

Let's dive in!"

**[Screen share begins - show terminal/IDE]**

---

## Section 1: Problem Statement (1 minute)

**[Show SUBMISSION.md - Problem section]**

"The problem I wanted to solve is that research is really tedious. You search, you read, you extract information, you synthesize - and you do this over and over.

I thought: what if an AI agent could do all of this autonomously? Not just answer questions, but actually plan a research strategy, execute it, and adapt based on what it finds.

That's what I built."

**[Highlight key pain points on screen]**

---

## Section 2: Architecture Overview (90 seconds)

**[Show whiteboard/diagram or draw in real-time]**

"Here's how the system works. It's built around three specialized agents:

**1. Planning Agent**  
This takes your high-level goal - like 'research AI coding tools' - and breaks it into specific tasks. Search, analyze, compare, generate report.

**2. Execution Agent**  
This actually performs each task. But here's the key - it gets context from ALL previous tasks. So each step is smarter than the last.

**3. Reflection Agent**  
This checks progress every couple of tasks. Is the goal achieved? Should we continue? Should we adjust?

These three agents work in a loop: Plan → Execute → Reflect → Repeat.

This is inspired by the ReAct pattern - Reasoning plus Acting - but I simplified it to be clear and debuggable."

**[Point to each component as you explain]**

---

## Section 3: Code Walkthrough (90 seconds)

**[Show agent.py - scroll slowly through key sections]**

"Let me show you the actual code. 

Here's the Planning Agent. It takes a goal and returns structured JSON - a list of tasks with IDs, actions, descriptions.

**[Scroll to planning method]**

Notice the prompt engineering here. I'm very explicit: 'Return ONLY JSON, no other text.' This ensures reliable parsing.

**[Scroll to execution method]**

Here's the Execution Agent. See how it builds context? It includes results from all previous tasks. This is how the agent gets smarter over time.

**[Scroll to reflection method]**

And here's Reflection. It evaluates: goal achieved? Continue? The agent can decide to stop early if the goal is met, or keep going if needed.

This separation of concerns - planning, execution, reflection - makes the system modular and easier to improve."

**[Show brief highlight of error handling]**

"Oh, and I added robust error handling because LLMs are probabilistic. Sometimes they add markdown formatting, so I strip that before parsing JSON."

---

## Section 4: Live Demo (2-3 minutes)

**[Switch to terminal, full screen]**

"Okay, let's see it in action!

**[Run the agent]**

```bash
python agent.py
```

I'm going to give it this goal: 'Research the top 5 AI coding assistant tools and compare their features.'

**[Type goal or hit enter for default]**

Watch what happens...

**[As the agent runs, narrate each phase]**

**Planning Phase:**
"Okay, the Planning Agent is analyzing the goal... and here are the tasks it created:
1. Search for tools
2. Extract key features
3. Compare side-by-side
4. Generate recommendations

Nice! Clear, logical sequence."

**Execution Phase:**
"Now it's executing Task 1... searching for tools...
**[Wait for result]**
Great! It found GitHub Copilot, Cursor, Tabnine, Codeium, CodeWhisperer.

Task 2 - extracting features...
See how it's building on the previous result? It knows which tools to analyze because Task 1 told it."

**Reflection Phase:**
"After 2 tasks, the Reflection Agent kicks in...
**[Read the reflection output]**
'Goal achieved: false. Continue: true. Reasoning: Need to complete comparison and report.'

The agent just decided to keep going. This is autonomous decision-making."

**[Let it continue through remaining tasks]**

"Task 3... comparing tools...
Task 4... generating final report...

And here's the final comprehensive report!"

**[Show the report output - scroll through it]**

"Look at this - executive summary, detailed comparison table, recommendations. All generated autonomously.

And it saved it as a Markdown file I can share or convert to PDF."

**[Show the saved file]**

---

## Section 5: Key Decisions & Tradeoffs (90 seconds)

**[Switch back to camera + screen or just screen]**

"Let me explain a few key decisions I made:

**Why multiple agents instead of one big prompt?**

Separation of concerns. Each agent has a specific job. This makes the system:
- Easier to debug
- Easier to improve  
- More reliable

If the Execution Agent fails, I know exactly where to look.

**Why Claude Haiku instead of GPT-4 or Sonnet?**

Speed and cost. Haiku is 5-10x faster and way cheaper. For agentic systems that make multiple API calls, this matters.

Plus, Haiku is plenty capable for task planning and execution.

**Why reflection every 2 tasks?**

Balance. Too often wastes tokens. Too rare risks going off-track. Every 2 tasks is the sweet spot.

**Why max 5 iterations?**

Cost control and sanity checking. Without a limit, the agent could run indefinitely and rack up costs.

**What I'd improve with more time:**

1. Add real web search instead of simulated results
2. Use a vector database for long-term memory
3. Build a web UI for better visualization
4. Add human-in-the-loop approval gates
5. Support multi-agent collaboration"

---

## Section 6: Why This Matters (60 seconds)

**[Camera on, passionate delivery]**

"So why does this matter?

This demonstrates the future of AI systems. We're moving from:
- 'Answer this question' → 'Achieve this goal'
- 'Single prompt' → 'Autonomous workflows'
- 'AI tool' → 'AI agent'

This exact architecture can be applied to:
- Market research for businesses
- Legal case analysis
- Competitive intelligence
- Academic literature reviews

Anywhere you need autonomous research and synthesis.

What I'm most proud of is that this isn't just a demo. It's a foundation. I can extend this with more agents, more tools, more capabilities.

**[Show enthusiasm]**

I built this from first principles to really understand how agentic AI works - not just using a framework, but designing the orchestration myself.

And that's what makes it powerful for learning and teaching."

---

## Closing (30 seconds)

**[Camera on, confident closing]**

"Thanks for watching! To recap:

I built an autonomous AI research assistant with:
- Multi-agent architecture
- Iterative reasoning
- Self-reflection
- Real-world applications

The code is clean, well-documented, and ready to run.

If you want to try it yourself, check out the README for setup instructions.

Thanks!"

**[End recording]**

---

## Post-Recording Checklist

Before submitting your Loom:

- [ ] Audio is clear (no background noise)
- [ ] Screen recording is readable (1080p minimum)
- [ ] Video is 7-10 minutes (don't rush, don't drag)
- [ ] Demo actually runs successfully
- [ ] You sound enthusiastic but not frantic
- [ ] Key points are clearly explained
- [ ] Link is set to "Anyone with the link can view"

---

## Pro Tips for Recording

1. **Do a dry run first** - Practice the demo flow
2. **Have the code pre-loaded** - Don't waste time opening files
3. **Use a good mic** - Built-in laptop mic is usually fine, but test first
4. **Smile when on camera** - It shows in your voice even if people don't see you
5. **Pause between sections** - Makes editing easier if needed
6. **Have water nearby** - 8 minutes is a long time to talk
7. **Close notifications** - Slack, email, everything
8. **Show genuine excitement** - This is cool tech, let that come through!

---

## If Something Goes Wrong During Demo

**Plan B Script:**

"Oops, looks like there's an API issue. Let me show you the expected output instead..."

**[Have a pre-recorded successful run or screenshots ready]**

The key is to stay calm and professional. They care more about your explanation than perfect execution.

---

## After Recording

1. Watch it yourself once through
2. Check that all key points were covered
3. Verify the link works in an incognito window
4. Add to your submission form

Good luck! You've got this. 🚀

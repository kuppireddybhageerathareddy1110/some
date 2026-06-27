# Quick Setup Guide - Step by Step

## ⚡ 5-Minute Setup

Follow these exact steps to get running:

---

## Step 1: Get Your API Key (2 minutes)

1. Go to: https://console.anthropic.com/
2. Click "Sign Up" (free tier available)
3. Verify your email
4. Go to "API Keys" in the dashboard
5. Click "Create Key"
6. **Copy the key** - you'll only see it once!

---

## Step 2: Download the Project (30 seconds)

**Option A: If you have git**
```bash
git clone <your-repo-url>
cd agentic-research-assistant
```

**Option B: Download ZIP**
1. Download the project files
2. Extract to a folder
3. Open terminal/command prompt in that folder

---

## Step 3: Install Dependencies (1 minute)

```bash
# Install required packages
pip install -r requirements.txt

# Or if pip3:
pip3 install -r requirements.txt

# Or if you get permission errors:
pip install --user -r requirements.txt
```

**If you get errors:**
- Windows: `python -m pip install -r requirements.txt`
- Mac/Linux: `python3 -m pip install -r requirements.txt`

---

## Step 4: Set Your API Key (1 minute)

**Choose ONE method:**

### Method A: Export (Temporary - just for testing)

**Mac/Linux:**
```bash
export ANTHROPIC_API_KEY='your-api-key-here'
```

**Windows (Command Prompt):**
```cmd
set ANTHROPIC_API_KEY=your-api-key-here
```

**Windows (PowerShell):**
```powershell
$env:ANTHROPIC_API_KEY="your-api-key-here"
```

### Method B: Add to Shell Config (Permanent)

**Mac/Linux (bash):**
```bash
echo 'export ANTHROPIC_API_KEY="your-api-key-here"' >> ~/.bashrc
source ~/.bashrc
```

**Mac (zsh - default on newer Macs):**
```bash
echo 'export ANTHROPIC_API_KEY="your-api-key-here"' >> ~/.zshrc
source ~/.zshrc
```

**Verify it worked:**
```bash
echo $ANTHROPIC_API_KEY
```
You should see your key printed.

---

## Step 5: Run the Agent (30 seconds)

```bash
python agent.py

# Or:
python3 agent.py
```

You should see:
```
╔══════════════════════════════════════════════════════════╗
║                                                          ║
║        🤖 Autonomous AI Research Assistant 🤖           ║
║                                                          ║
╚══════════════════════════════════════════════════════════╝
```

---

## Step 6: Try It!

When prompted, either:
- Press Enter to use the default example
- Or type your own research goal

Example goals:
```
Research the top 5 AI coding assistant tools and compare their features
Investigate emerging trends in autonomous AI agents for 2024
Analyze best practices for building production-ready LLM applications
```

---

## Troubleshooting

### "ANTHROPIC_API_KEY not found"

**Fix:**
```bash
# Check if it's set:
echo $ANTHROPIC_API_KEY

# If empty, set it again:
export ANTHROPIC_API_KEY='your-key-here'
```

### "No module named 'anthropic'"

**Fix:**
```bash
pip install anthropic rich --break-system-packages

# Or:
pip install --user anthropic rich
```

### "Connection error" or "API error"

**Possible causes:**
1. Invalid API key - double check it
2. No internet connection
3. Free tier limit reached (unlikely for testing)

**Check API key is valid:**
```bash
curl https://api.anthropic.com/v1/messages \
  -H "x-api-key: $ANTHROPIC_API_KEY" \
  -H "anthropic-version: 2023-06-01" \
  -H "content-type: application/json" \
  -d '{"model":"claude-3-5-haiku-20241022","max_tokens":10,"messages":[{"role":"user","content":"Hi"}]}'
```

If you see a response with "content", your key works!

### "Permission denied"

**Fix:**
```bash
chmod +x agent.py
```

### Python version too old

**Check version:**
```bash
python --version
# or
python3 --version
```

**Need 3.9 or higher.** If older:
- Mac: `brew install python3`
- Windows: Download from python.org
- Linux: `sudo apt install python3.9`

---

## Running Your First Demo

1. **Start the agent:**
   ```bash
   python agent.py
   ```

2. **Use default example** (press Enter)

3. **Watch it work:**
   - Planning phase
   - Execution phase (multiple tasks)
   - Reflection phase
   - Final report generation

4. **Check output:**
   - Report is displayed in terminal
   - Also saved as `research_report_TIMESTAMP.md`

5. **Open the saved report:**
   ```bash
   # Mac:
   open research_report_*.md
   
   # Windows:
   notepad research_report_*.md
   
   # Linux:
   xdg-open research_report_*.md
   ```

---

## For Your Loom Recording

**Before you start recording:**

1. Close all unnecessary apps
2. Disable notifications (Do Not Disturb mode)
3. Clean up desktop/terminal
4. Have the project open and ready
5. Test the demo once to make sure it works
6. Have your API key ready (don't show it on screen!)

**During recording:**

1. Don't show your actual API key on screen
2. Either:
   - Set it before recording, or
   - Blur/hide it if you set it during recording

**Pro tip:** Record in 1080p, use a good mic, smile!

---

## Quick Reference

| Command | What it does |
|---------|-------------|
| `python agent.py` | Run the agent |
| `export ANTHROPIC_API_KEY='...'` | Set API key (Mac/Linux) |
| `set ANTHROPIC_API_KEY=...` | Set API key (Windows) |
| `pip install -r requirements.txt` | Install dependencies |
| `echo $ANTHROPIC_API_KEY` | Check if key is set |

---

## Cost & Usage

**Free Tier Limits:**
- Claude API gives free credits to start
- Each run costs ~$0.02-0.04
- You can run this 100+ times on free tier

**Token Usage per Run:**
- Approx 8,000-12,000 tokens
- Varies based on complexity

**To minimize cost:**
- Use shorter research goals
- Reduce max_iterations in code (currently 5)
- Use Haiku model (already selected - fastest/cheapest)

---

## Next Steps After Setup

1. ✅ Run the demo successfully
2. ✅ Read through SUBMISSION.md
3. ✅ Review LOOM_SCRIPT.md
4. ✅ Record your Loom video
5. ✅ Fill out the submission form

---

## Need Help?

**Common issues:**
- API key not working → Regenerate in console.anthropic.com
- Dependencies won't install → Try `pip install --user ...`
- Script won't run → Check Python version (need 3.9+)

**Still stuck?**
- Double-check each step above
- Make sure you're in the project directory
- Try restarting your terminal

---

You're all set! 🚀

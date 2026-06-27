#!/usr/bin/env python3
"""
NEXUS Quick Start - Get up and running in 5 minutes!
"""

import os
import sys
from pathlib import Path


def main():
    print("\n" + "=" * 70)
    print("🌟 NEXUS - Universal AI Agent Platform 🌟")
    print("=" * 70)
    print("\nWelcome! Let's get you started in 5 minutes.\n")
    
    # Step 1: Check Python
    print("✓ Step 1: Checking Python...")
    if sys.version_info < (3, 8):
        print(f"❌ Python 3.8+ required (you have {sys.version_info.major}.{sys.version_info.minor})")
        return 1
    print(f"  ✅ Python {sys.version_info.major}.{sys.version_info.minor} OK\n")
    
    # Step 2: Check dependencies
    print("✓ Step 2: Checking dependencies...")
    required_modules = ["rich", "groq"]
    optional_modules = ["anthropic", "openai", "streamlit"]
    
    missing = []
    for module in required_modules:
        try:
            __import__(module)
        except ImportError:
            missing.append(module)
    
    if missing:
        print(f"  ⚠️  Missing required: {', '.join(missing)}")
        print(f"  Installing...")
        os.system(f"{sys.executable} -m pip install {' '.join(missing)} -q")
        print(f"  ✅ Installed\n")
    else:
        print(f"  ✅ All required modules present\n")
    
    # Step 3: API Key setup
    print("✓ Step 3: Setting up API key...")
    
    if os.getenv("GROQ_API_KEY"):
        print(f"  ✅ GROQ_API_KEY already set\n")
    else:
        print(f"  ℹ️  Get free API key from https://console.groq.com/keys")
        api_key = input("  Paste your GROQ_API_KEY: ").strip()
        
        if api_key:
            os.environ["GROQ_API_KEY"] = api_key
            
            # Save to .env
            env_file = Path(".env")
            if env_file.exists():
                content = env_file.read_text()
            else:
                content = ""
            
            if "GROQ_API_KEY" not in content:
                content += f"GROQ_API_KEY={api_key}\n"
                env_file.write_text(content)
            
            print(f"  ✅ API key saved\n")
        else:
            print(f"  ⏭️  Skipped (you can set it later)\n")
    
    # Step 4: Show options
    print("=" * 70)
    print("✅ Setup Complete! Choose what to do next:\n")
    
    print("1️⃣  Run Interactive Demo")
    print("   python nexus_cli.py showcase\n")
    
    print("2️⃣  Perform Research")
    print("   python nexus_cli.py research 'Your research goal'\n")
    
    print("3️⃣  Launch Dashboard")
    print("   streamlit run nexus_dashboard.py\n")
    
    print("4️⃣  Run Examples")
    print("   python examples_research.py\n")
    
    print("5️⃣  Read Documentation")
    print("   cat README.md\n")
    
    choice = input("What would you like to do? (1-5): ").strip()
    
    commands = {
        "1": "python nexus_cli.py showcase",
        "2": "python nexus_cli.py research 'Latest AI developments in 2025'",
        "3": "streamlit run nexus_dashboard.py",
        "4": "python examples_research.py",
        "5": "cat README.md"
    }
    
    if choice in commands:
        print(f"\nRunning: {commands[choice]}\n")
        os.system(commands[choice])
    else:
        print("\n(You can run any of the commands above)")
    
    print("\n" + "=" * 70)
    print("🚀 Happy researching!")
    print("=" * 70 + "\n")
    
    return 0


if __name__ == "__main__":
    sys.exit(main())

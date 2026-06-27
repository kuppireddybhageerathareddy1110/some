#!/usr/bin/env python3
"""
NEXUS Setup & Installation Guide
Complete setup instructions for different platforms and use cases.
"""

import os
import sys
import subprocess
from pathlib import Path


def print_header(text):
    """Print formatted header."""
    print(f"\n{'=' * 70}")
    print(f"  {text}")
    print(f"{'=' * 70}\n")


def check_python_version():
    """Check Python version."""
    print_header("Python Version Check")
    
    version = sys.version_info
    min_version = (3, 8)
    
    current = f"{version.major}.{version.minor}"
    minimum = f"{min_version[0]}.{min_version[1]}"
    
    print(f"  Current Python: {current}")
    print(f"  Required: ≥{minimum}")
    
    if version >= min_version:
        print("  ✅ Python version OK")
        return True
    else:
        print(f"  ❌ Please install Python {minimum} or higher")
        return False


def install_dependencies():
    """Install required dependencies."""
    print_header("Installing Dependencies")
    
    req_file = Path(__file__).parent / "requirements.txt"
    
    if not req_file.exists():
        print(f"  ❌ requirements.txt not found at {req_file}")
        return False
    
    print(f"  Installing from {req_file.name}...\n")
    
    try:
        subprocess.run(
            [sys.executable, "-m", "pip", "install", "-r", str(req_file)],
            check=True
        )
        print("\n  ✅ Dependencies installed successfully")
        return True
    except subprocess.CalledProcessError as e:
        print(f"\n  ❌ Failed to install dependencies: {e}")
        return False


def setup_api_keys():
    """Setup API keys interactively."""
    print_header("API Keys Setup")
    
    print("  Choose which API to set up:\n")
    print("  1) Groq (Free, 30 req/min) - Recommended for getting started")
    print("  2) Anthropic (Claude, paid)")
    print("  3) OpenAI (GPT-4, paid)")
    print("  4) All of the above")
    print("  5) Skip for now (you can set later)\n")
    
    choice = input("  Enter choice (1-5): ").strip()
    
    keys_to_setup = {
        "1": ["GROQ_API_KEY"],
        "2": ["ANTHROPIC_API_KEY"],
        "3": ["OPENAI_API_KEY"],
        "4": ["GROQ_API_KEY", "ANTHROPIC_API_KEY", "OPENAI_API_KEY"],
        "5": []
    }
    
    keys = keys_to_setup.get(choice, [])
    
    for key_name in keys:
        print(f"\n  {key_name}")
        print(f"  Get from:")
        
        if key_name == "GROQ_API_KEY":
            print(f"    → https://console.groq.com/keys")
        elif key_name == "ANTHROPIC_API_KEY":
            print(f"    → https://console.anthropic.com/account/keys")
        elif key_name == "OPENAI_API_KEY":
            print(f"    → https://platform.openai.com/account/api-keys")
        
        api_key = input(f"  Paste your {key_name}: ").strip()
        
        if api_key:
            # Set in environment
            os.environ[key_name] = api_key
            
            # Try to write to .env file
            env_file = Path(".env")
            
            if env_file.exists():
                content = env_file.read_text()
            else:
                content = ""
            
            if key_name not in content:
                content += f"\n{key_name}={api_key}\n"
                env_file.write_text(content)
                print(f"  ✅ Saved to .env file")
            
            print(f"  ✅ {key_name} is set")
        else:
            print(f"  ⏭️  Skipped")


def verify_installation():
    """Verify installation works."""
    print_header("Verifying Installation")
    
    print("  Testing imports...\n")
    
    modules = [
        ("nexus_core", "NEXUS Core"),
        ("nexus_cli", "NEXUS CLI"),
        ("groq", "Groq"),
        ("anthropic", "Anthropic"),
        ("openai", "OpenAI"),
        ("streamlit", "Streamlit"),
        ("rich", "Rich"),
    ]
    
    all_ok = True
    
    for module_name, display_name in modules:
        try:
            __import__(module_name)
            print(f"  ✅ {display_name:20} OK")
        except ImportError:
            print(f"  ⚠️  {display_name:20} Not installed (optional)")
            if module_name not in ["nexus_core", "nexus_cli"]:
                all_ok = True  # Optional modules
            else:
                all_ok = False
    
    if all_ok:
        print("\n  ✅ Installation verified!")
    else:
        print("\n  ❌ Some required modules missing")
    
    return all_ok


def show_next_steps():
    """Show next steps."""
    print_header("Next Steps")
    
    print("  🎯 Try these commands:\n")
    
    print("  1️⃣  Run CLI help:")
    print("     python nexus_cli.py --help\n")
    
    print("  2️⃣  Run showcase demo:")
    print("     python nexus_cli.py showcase\n")
    
    print("  3️⃣  Try research agent:")
    print('     python nexus_cli.py research "Your research goal"\n')
    
    print("  4️⃣  Launch web dashboard:")
    print("     streamlit run nexus_dashboard.py\n")
    
    print("  5️⃣  Run examples:")
    print("     python examples_research.py")
    print("     python examples_analysis.py\n")
    
    print("  📚 Read documentation:")
    print("     cat README.md\n")


def setup_bash_alias():
    """Setup bash alias for easy access."""
    print_header("Bash Alias Setup (Optional)")
    
    print("  You can create an alias for easier access:\n")
    
    shell_file = Path.home() / ".bashrc"
    if not shell_file.exists():
        shell_file = Path.home() / ".zshrc"
    
    if shell_file.exists():
        alias_line = f'alias nexus="python {Path(__file__).parent / "nexus_cli.py"}"'
        
        print(f"  Add this to {shell_file.name}:\n")
        print(f"  {alias_line}\n")
        
        choice = input("  Add automatically? (y/n): ").strip().lower()
        
        if choice == "y":
            content = shell_file.read_text()
            if alias_line not in content:
                shell_file.write_text(content + f"\n{alias_line}\n")
                print(f"  ✅ Alias added!")
                print(f"  👉 Run 'source {shell_file.name}' to activate")
            else:
                print(f"  ℹ️  Alias already exists")


def main():
    """Main setup flow."""
    print("\n")
    print("╔═══════════════════════════════════════════════════════════╗")
    print("║                  🌟 NEXUS Setup 🌟                       ║")
    print("║        Universal AI Agent Platform - v1.0              ║")
    print("║                                                          ║")
    print("║  Token Efficient • Multi-Provider • Production Ready    ║")
    print("╚═══════════════════════════════════════════════════════════╝")
    
    steps = [
        ("Check Python Version", check_python_version),
        ("Install Dependencies", install_dependencies),
        ("Setup API Keys", setup_api_keys),
        ("Verify Installation", verify_installation),
    ]
    
    for step_name, step_func in steps:
        try:
            if not step_func():
                print(f"\n❌ Setup failed at: {step_name}")
                return False
        except KeyboardInterrupt:
            print(f"\n❌ Setup cancelled")
            return False
        except Exception as e:
            print(f"\n❌ Error during {step_name}: {e}")
            return False
    
    print("\n")
    setup_bash_alias()
    show_next_steps()
    
    print("\n" + "=" * 70)
    print("✅ NEXUS installation complete!")
    print("=" * 70)
    print("\n🚀 Happy researching!\n")
    
    return True


if __name__ == "__main__":
    success = main()
    sys.exit(0 if success else 1)

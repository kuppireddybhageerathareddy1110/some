"""
NEXUS Setup Configuration
"""

from setuptools import setup, find_packages

with open("README.md", "r", encoding="utf-8") as fh:
    long_description = fh.read()

setup(
    name="nexus-ai",
    version="2.0.0",
    author="NEXUS Team",
    description="Unified AI Agent Platform with Multi-Provider LLM Support",
    long_description=long_description,
    long_description_content_type="text/markdown",
    url="https://github.com/yourusername/nexus",
    packages=find_packages(),
    classifiers=[
        "Development Status :: 4 - Beta",
        "Intended Audience :: Developers",
        "License :: OSI Approved :: MIT License",
        "Programming Language :: Python :: 3",
        "Programming Language :: Python :: 3.8",
        "Programming Language :: Python :: 3.9",
        "Programming Language :: Python :: 3.10",
        "Programming Language :: Python :: 3.11",
        "Programming Language :: Python :: 3.12",
    ],
    python_requires=">=3.8",
    install_requires=[
        "fastapi>=0.104.0",
        "uvicorn[standard]>=0.24.0",
        "pydantic>=2.5.0",
        "click>=8.1.0",
        "rich>=13.7.0",
        "groq>=0.4.0",
        "anthropic>=0.7.0",
        "openai>=1.3.0",
        "python-dotenv>=1.0.0",
        "requests>=2.31.0",
    ],
    entry_points={
        "console_scripts": [
            "nexus=nexus.cli.main:cli",
            "nexus-api=nexus.api.main:app",
        ],
    },
)

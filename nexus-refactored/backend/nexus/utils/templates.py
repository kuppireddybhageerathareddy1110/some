"""
Prompt templates with caveman mode optimization (75% token reduction).
"""

from typing import Dict, Any


class PromptTemplate:
    """Prompt templates with caveman mode (token-optimized)."""
    
    @staticmethod
    def caveman_prompt(base_prompt: str) -> str:
        """Convert prompt to caveman mode (~75% token reduction)."""
        replacements = {
            # Verbose explanations → minimal
            "Please explain your reasoning step by step": "Reason:",
            "Let me break this down for you": "Steps:",
            "First of all, I want to clarify": "Note:",
            "In conclusion": "→",
            "Furthermore": "+",
            "Additionally": "Also:",
            "Therefore": "∴",
            " the fact that ": " ",
            " the reason why ": " ",
            "analyze carefully": "analyze",
            "thoroughly examine": "examine",
            "provide detailed information": "info:",
            "in my opinion": "IMO:",
            "it is important to note": "⚠",
            "I would like to point out": "→",
        }
        
        result = base_prompt
        for verbose, caveman in replacements.items():
            result = result.replace(verbose, caveman)
        
        return result.strip()
    
    @staticmethod
    def research_prompt_caveman() -> str:
        """Caveman research template."""
        return """Analyze: {topic}
Steps:
1. Key findings (3-5 bullets)
2. Evidence (sources/data)
3. Implications (practical use)
Format: Compact. No verbose explanations."""
    
    @staticmethod
    def research_prompt_full() -> str:
        """Full verbose research template."""
        return """Please analyze the following topic comprehensively: {topic}

Please provide:
1. An executive summary of the main findings
2. Detailed analysis of key points with supporting evidence
3. Relevant sources and references
4. Practical implications and recommendations
5. Any limitations or considerations

Please explain your reasoning step by step and be thorough in your analysis."""
    
    @staticmethod
    def analysis_prompt_caveman() -> str:
        """Caveman analysis template."""
        return """Analyze: {topic}
→ Problem
→ Root causes (top 3)
→ Solutions (pros/cons)
→ Recommendation
Format: Bullets only."""
    
    @staticmethod
    def analysis_prompt_full() -> str:
        """Full verbose analysis template."""
        return """Please provide a comprehensive analysis of: {topic}

Include:
1. Problem statement and context
2. Root cause analysis
3. Affected stakeholders or areas
4. Potential solutions with pros and cons for each
5. Recommended approach with justification
6. Implementation considerations
7. Risk assessment

Please explain your reasoning step by step."""
    
    @staticmethod
    def compression_prompt_caveman() -> str:
        """Caveman compression template."""
        return """Compress to essentials:
{content}

Output: Core concepts only. Max 50% of input length."""
    
    @staticmethod
    def compression_prompt_full() -> str:
        """Full verbose compression template."""
        return """Please summarize and compress the following content while preserving all essential information:

{content}

Provide:
1. Key concepts and main points
2. Critical details that must be retained
3. Areas that can be condensed
4. A compressed version using clear, concise language

Please ensure the compressed version maintains semantic completeness while reducing verbosity."""
    
    @staticmethod
    def get_prompt(mode: str, template_type: str, **kwargs) -> str:
        """Get appropriate prompt template."""
        if mode == "caveman":
            if template_type == "research":
                return PromptTemplate.research_prompt_caveman().format(**kwargs)
            elif template_type == "analysis":
                return PromptTemplate.analysis_prompt_caveman().format(**kwargs)
            elif template_type == "compression":
                return PromptTemplate.compression_prompt_caveman().format(**kwargs)
        else:  # full/verbose
            if template_type == "research":
                return PromptTemplate.research_prompt_full().format(**kwargs)
            elif template_type == "analysis":
                return PromptTemplate.analysis_prompt_full().format(**kwargs)
            elif template_type == "compression":
                return PromptTemplate.compression_prompt_full().format(**kwargs)
        
        raise ValueError(f"Unknown template: {template_type}")
    
    @staticmethod
    def system_prompt_caveman() -> str:
        """Caveman system prompt."""
        return """You are NEXUS, an efficient AI agent.
- Be direct and concise
- Use bullets and short phrases
- No unnecessary explanations
- Focus on actionable insights
- Maximize information density per token"""
    
    @staticmethod
    def system_prompt_full() -> str:
        """Full verbose system prompt."""
        return """You are NEXUS, a comprehensive AI research and analysis agent.

Your capabilities:
- Deep research and analysis
- Multi-perspective evaluation
- Evidence-based reasoning
- Risk assessment
- Practical recommendations

Please provide thorough, well-reasoned responses with detailed explanations of your thinking process."""

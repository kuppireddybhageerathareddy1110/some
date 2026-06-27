#!/usr/bin/env python3
"""
NEXUS Web Dashboard
Real-time monitoring, visualization, and control of Nexus agents.
Built with FastAPI + Streamlit for beautiful, interactive experience.
"""

import json
from datetime import datetime
from typing import List, Dict, Any
from pathlib import Path

try:
    import streamlit as st
    from streamlit_option_menu import option_menu
except ImportError:
    print("Install: pip install streamlit streamlit-option-menu")
    import sys
    sys.exit(1)

import plotly.graph_objects as go
import plotly.express as px

from nexus_core import (
    ExecutionConfig, ResearchAgent, AnalysisAgent, 
    CompressionAgent, ProviderFactory
)


# Page config
st.set_page_config(
    page_title="NEXUS Dashboard",
    page_icon="🌟",
    layout="wide",
    initial_sidebar_state="expanded"
)

# Custom CSS
st.markdown("""
<style>
    .main { padding: 2rem; }
    .stMetric { background-color: #f0f2f6; padding: 1rem; border-radius: 0.5rem; }
    .header { color: #0066ff; font-size: 2.5rem; font-weight: bold; }
</style>
""", unsafe_allow_html=True)


def init_session_state():
    """Initialize session state variables."""
    if "execution_history" not in st.session_state:
        st.session_state.execution_history = []
    if "current_traces" not in st.session_state:
        st.session_state.current_traces = []


def header():
    """Display main header."""
    col1, col2 = st.columns([3, 1])
    with col1:
        st.markdown('<div class="header">🌟 NEXUS Dashboard</div>', unsafe_allow_html=True)
        st.markdown("*Universal AI Agent Platform - 75% Token Efficiency*")
    with col2:
        st.metric("Status", "Active", delta="+" + str(len(st.session_state.execution_history)))


def sidebar():
    """Sidebar configuration."""
    with st.sidebar:
        st.markdown("### ⚙️ Configuration")
        
        provider = st.selectbox(
            "LLM Provider",
            ["groq", "anthropic", "openai"],
            help="Choose your LLM provider"
        )
        
        caveman_mode = st.toggle(
            "Caveman Mode (75% savings)",
            value=True,
            help="Ultra-efficient token usage"
        )
        
        temperature = st.slider(
            "Temperature",
            min_value=0.0,
            max_value=1.0,
            value=0.7,
            step=0.1
        )
        
        max_iterations = st.slider(
            "Max Iterations",
            min_value=1,
            max_value=20,
            value=10
        )
        
        st.divider()
        st.markdown("### 📊 Statistics")
        
        total_executions = len(st.session_state.execution_history)
        st.metric("Total Executions", total_executions)
        
        if st.session_state.execution_history:
            total_tokens = sum(
                e.get("tokens_used", {}).get("total", 0) 
                for e in st.session_state.execution_history
            )
            st.metric("Total Tokens Used", f"{total_tokens:,}")
        
        return {
            "provider": provider,
            "caveman_mode": caveman_mode,
            "temperature": temperature,
            "max_iterations": max_iterations
        }


def page_research(config: Dict[str, Any]):
    """Research agent page."""
    st.header("🔍 Research Agent")
    st.write("Autonomous research with planning, execution, and reflection.")
    
    col1, col2 = st.columns([3, 1])
    
    with col1:
        goal = st.text_area(
            "Research Goal",
            placeholder="What would you like to research?",
            height=100
        )
    
    with col2:
        st.markdown("### Options")
        decompose_tasks = st.number_input("Tasks to decompose into:", 3, 10, 5)
    
    if st.button("🚀 Start Research", type="primary", use_container_width=True):
        if not goal:
            st.error("Please enter a research goal")
            return
        
        with st.spinner("🧠 Agent is thinking..."):
            try:
                exec_config = ExecutionConfig(
                    provider=config["provider"],
                    caveman_mode=config["caveman_mode"],
                    temperature=config["temperature"],
                    max_iterations=config["max_iterations"]
                )
                
                agent = ResearchAgent(exec_config)
                result = agent.run(goal)
                
                # Store execution
                st.session_state.execution_history.append({
                    "type": "research",
                    "goal": goal,
                    "timestamp": datetime.now().isoformat(),
                    "result": result,
                    "tokens_used": result.get("tokens_used", {}),
                    "status": result.get("status")
                })
                
                # Display results
                st.success("✅ Research Complete!")
                
                # Metrics
                col1, col2, col3 = st.columns(3)
                with col1:
                    st.metric("Tasks Completed", result.get("tasks_completed", 0))
                with col2:
                    tokens = result.get("tokens_used", {})
                    st.metric("Input Tokens", f"{tokens.get('input', 0):,}")
                with col3:
                    st.metric("Output Tokens", f"{tokens.get('output', 0):,}")
                
                # Report
                st.markdown("### 📋 Report")
                st.markdown(result.get("report", "No report generated"))
                
                # Findings
                st.markdown("### 🎯 Findings")
                for i, finding in enumerate(result.get("findings", []), 1):
                    with st.expander(f"Finding {i}"):
                        st.write(finding)
                
            except Exception as e:
                st.error(f"❌ Error: {str(e)}")


def page_analysis(config: Dict[str, Any]):
    """Analysis agent page."""
    st.header("📊 Analysis Agent")
    st.write("Deep analysis and insights from data.")
    
    col1, col2 = st.columns([2, 1])
    
    with col1:
        goal = st.text_area(
            "Analysis Goal",
            placeholder="What would you like to analyze?",
            height=100
        )
    
    with col2:
        st.markdown("### Data Source")
        data_source = st.radio(
            "Data input method",
            ["Paste Text", "Upload File"]
        )
    
    data = ""
    if data_source == "Paste Text":
        data = st.text_area("Data to analyze", height=150)
    else:
        uploaded_file = st.file_uploader("Upload file")
        if uploaded_file:
            data = uploaded_file.getvalue().decode("utf-8")
            st.success(f"✓ Loaded {uploaded_file.name}")
    
    if st.button("🔬 Run Analysis", type="primary", use_container_width=True):
        if not goal or not data:
            st.error("Please enter goal and provide data")
            return
        
        with st.spinner("🧠 Analyzing..."):
            try:
                exec_config = ExecutionConfig(
                    provider=config["provider"],
                    caveman_mode=config["caveman_mode"],
                    temperature=config["temperature"]
                )
                
                agent = AnalysisAgent(exec_config)
                result = agent.run(goal, data)
                
                st.session_state.execution_history.append({
                    "type": "analysis",
                    "goal": goal,
                    "timestamp": datetime.now().isoformat(),
                    "result": result,
                    "tokens_used": result.get("tokens_used", {}),
                    "status": result.get("status")
                })
                
                st.success("✅ Analysis Complete!")
                
                col1, col2, col3 = st.columns(3)
                with col1:
                    tokens = result.get("tokens_used", {})
                    st.metric("Total Tokens", f"{tokens.get('total', 0):,}")
                with col2:
                    st.metric("Input Tokens", f"{tokens.get('input', 0):,}")
                with col3:
                    st.metric("Output Tokens", f"{tokens.get('output', 0):,}")
                
                st.markdown("### 💡 Analysis Results")
                st.markdown(result.get("analysis", "No analysis generated"))
                
            except Exception as e:
                st.error(f"❌ Error: {str(e)}")


def page_compression(config: Dict[str, Any]):
    """Compression agent page."""
    st.header("🗜️ Compression Agent")
    st.write("Compress content while preserving meaning (up to 75% reduction).")
    
    col1, col2 = st.columns([3, 1])
    
    with col1:
        content = st.text_area(
            "Content to compress",
            placeholder="Paste text, code, or documentation to compress...",
            height=200
        )
    
    with col2:
        st.markdown("### Options")
        level = st.selectbox(
            "Compression Level",
            ["light", "medium", "heavy"],
            help="light=50%, medium=50%, heavy=75%"
        )
    
    if st.button("🗜️ Compress", type="primary", use_container_width=True):
        if not content:
            st.error("Please enter content to compress")
            return
        
        with st.spinner("Compressing..."):
            try:
                exec_config = ExecutionConfig(
                    provider=config["provider"],
                    caveman_mode=True,
                    temperature=0.3
                )
                
                agent = CompressionAgent(exec_config)
                result = agent.run(content, level)
                
                st.session_state.execution_history.append({
                    "type": "compression",
                    "goal": f"Compression ({level})",
                    "timestamp": datetime.now().isoformat(),
                    "result": result,
                    "tokens_used": result.get("tokens_used", {}),
                    "status": result.get("status")
                })
                
                st.success("✅ Compression Complete!")
                
                # Metrics
                col1, col2, col3, col4 = st.columns(4)
                with col1:
                    st.metric("Original Size", f"{result['original_size']} chars")
                with col2:
                    st.metric("Compressed Size", f"{result['compressed_size']} chars")
                with col3:
                    st.metric("Ratio", result['compression_ratio'])
                with col4:
                    tokens = result.get("tokens_used", {})
                    st.metric("Tokens Used", f"{tokens.get('total', 0):,}")
                
                # Visualization
                st.markdown("### 📊 Size Comparison")
                fig = go.Figure(data=[
                    go.Bar(name="Original", x=["Size"], y=[result['original_size']]),
                    go.Bar(name="Compressed", x=["Size"], y=[result['compressed_size']])
                ])
                fig.update_layout(height=300, showlegend=True)
                st.plotly_chart(fig, use_container_width=True)
                
                # Content comparison
                col1, col2 = st.columns(2)
                with col1:
                    st.markdown("### Original")
                    with st.expander("Show original", expanded=False):
                        st.text(content)
                with col2:
                    st.markdown("### Compressed")
                    with st.expander("Show compressed", expanded=True):
                        st.text(result['compressed_content'])
                
                # Download
                st.download_button(
                    label="📥 Download Compressed",
                    data=result['compressed_content'],
                    file_name="compressed.txt"
                )
                
            except Exception as e:
                st.error(f"❌ Error: {str(e)}")


def page_dashboard(config: Dict[str, Any]):
    """Main dashboard page."""
    st.header("📈 Dashboard")
    st.write("Real-time monitoring and statistics.")
    
    if not st.session_state.execution_history:
        st.info("ℹ️ No executions yet. Try running an agent!")
        return
    
    # Summary metrics
    col1, col2, col3, col4 = st.columns(4)
    
    total_executions = len(st.session_state.execution_history)
    total_tokens = sum(
        e.get("tokens_used", {}).get("total", 0) 
        for e in st.session_state.execution_history
    )
    success_count = sum(
        1 for e in st.session_state.execution_history 
        if e.get("status") == "completed"
    )
    avg_tokens = total_tokens // total_executions if total_executions > 0 else 0
    
    with col1:
        st.metric("Total Executions", total_executions)
    with col2:
        st.metric("Total Tokens", f"{total_tokens:,}")
    with col3:
        st.metric("Success Rate", f"{success_count}/{total_executions}")
    with col4:
        st.metric("Avg Tokens", f"{avg_tokens:,}")
    
    # Charts
    col1, col2 = st.columns(2)
    
    with col1:
        # Execution types
        types = [e.get("type", "unknown") for e in st.session_state.execution_history]
        type_counts = {}
        for t in types:
            type_counts[t] = type_counts.get(t, 0) + 1
        
        fig = px.pie(
            values=list(type_counts.values()),
            names=list(type_counts.keys()),
            title="Execution Types"
        )
        st.plotly_chart(fig, use_container_width=True)
    
    with col2:
        # Token usage over time
        tokens_over_time = [
            e.get("tokens_used", {}).get("total", 0)
            for e in st.session_state.execution_history
        ]
        
        fig = go.Figure(
            data=[go.Scatter(y=tokens_over_time, mode='lines+markers')]
        )
        fig.update_layout(
            title="Token Usage Over Time",
            yaxis_title="Tokens",
            height=400
        )
        st.plotly_chart(fig, use_container_width=True)
    
    # Execution history
    st.markdown("### 📜 Execution History")
    
    for i, execution in enumerate(reversed(st.session_state.execution_history[-20:]), 1):
        with st.expander(
            f"#{i} - {execution['type'].upper()} - {execution.get('timestamp', 'N/A')[:16]}"
        ):
            st.write(f"**Goal:** {execution.get('goal', 'N/A')[:100]}")
            tokens = execution.get("tokens_used", {})
            st.write(f"**Tokens:** {tokens.get('total', 0):,} (in: {tokens.get('input', 0)}, out: {tokens.get('output', 0)})")
            st.write(f"**Status:** {execution.get('status', 'unknown')}")


def page_settings(config: Dict[str, Any]):
    """Settings page."""
    st.header("⚙️ Settings")
    
    col1, col2 = st.columns(2)
    
    with col1:
        st.markdown("### API Keys")
        st.warning("Never share your API keys!")
        
        if st.checkbox("Manage API Keys"):
            import os
            
            groq_key = st.text_input(
                "GROQ_API_KEY",
                value=os.getenv("GROQ_API_KEY", ""),
                type="password"
            )
            
            anthropic_key = st.text_input(
                "ANTHROPIC_API_KEY",
                value=os.getenv("ANTHROPIC_API_KEY", ""),
                type="password"
            )
            
            openai_key = st.text_input(
                "OPENAI_API_KEY",
                value=os.getenv("OPENAI_API_KEY", ""),
                type="password"
            )
            
            if st.button("Save Keys"):
                if groq_key:
                    os.environ["GROQ_API_KEY"] = groq_key
                if anthropic_key:
                    os.environ["ANTHROPIC_API_KEY"] = anthropic_key
                if openai_key:
                    os.environ["OPENAI_API_KEY"] = openai_key
                st.success("✓ Keys saved to environment")
    
    with col2:
        st.markdown("### About NEXUS")
        st.info("""
        **NEXUS v1.0** - Universal AI Agent Platform
        
        • 75% token efficiency via caveman mode
        • Multi-provider support
        • Production-ready agents
        • Real-time monitoring
        
        [GitHub](https://github.com) | [Docs](https://docs.nexus.ai)
        """)


def main():
    """Main app."""
    init_session_state()
    config = sidebar()
    
    # Top navigation
    with st.container():
        pages = ["Dashboard", "Research", "Analysis", "Compression", "Settings"]
        
        selected = option_menu(
            menu_title=None,
            options=pages,
            icons=["📈", "🔍", "📊", "🗜️", "⚙️"],
            orientation="horizontal",
            default_index=0,
            styles={
                "container": {"padding": "0!important", "background-color": "#fafafa"},
                "icon": {"color": "orange", "font-size": "25px"},
                "nav-link": {"font-size": "16px", "text-align": "center"},
            }
        )
    
    st.divider()
    
    # Route to pages
    if selected == "Dashboard":
        page_dashboard(config)
    elif selected == "Research":
        page_research(config)
    elif selected == "Analysis":
        page_analysis(config)
    elif selected == "Compression":
        page_compression(config)
    elif selected == "Settings":
        page_settings(config)


if __name__ == "__main__":
    main()

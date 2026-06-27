"""
FastAPI REST API for NEXUS agents.
"""

from fastapi import FastAPI, HTTPException, BackgroundTasks
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from typing import Optional, Dict, Any
import asyncio
from nexus import (
    ExecutionConfig,
    ResearchAgent,
    AnalysisAgent,
    CompressionAgent,
)

# Initialize FastAPI app
app = FastAPI(
    title="NEXUS AI Agent API",
    description="Unified AI Agent Platform with Multiple LLM Providers",
    version="2.0.0",
    docs_url="/api/docs",
    openapi_url="/api/openapi.json"
)

# Add CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ============================================================================
# Data Models
# ============================================================================

class ConfigRequest(BaseModel):
    """Configuration for agent execution."""
    provider: str = Field("groq", description="LLM provider: groq, anthropic, openai")
    model: Optional[str] = Field(None, description="Specific model name")
    caveman_mode: bool = Field(True, description="Enable 75% token reduction")
    temperature: float = Field(0.7, ge=0.0, le=1.0, description="Temperature (0-1)")


class ResearchRequest(BaseModel):
    """Research agent request."""
    topic: str = Field(..., description="Topic to research")
    depth: str = Field("medium", description="Research depth: shallow, medium, deep")
    config: ConfigRequest = Field(default_factory=ConfigRequest)


class AnalysisRequest(BaseModel):
    """Analysis agent request."""
    problem: str = Field(..., description="Problem to analyze")
    config: ConfigRequest = Field(default_factory=ConfigRequest)


class CompressionRequest(BaseModel):
    """Compression agent request."""
    content: str = Field(..., description="Content to compress")
    target_ratio: float = Field(0.5, ge=0.1, le=1.0, description="Target compression ratio")
    config: ConfigRequest = Field(default_factory=ConfigRequest)


class HealthResponse(BaseModel):
    """Health check response."""
    status: str
    version: str
    providers: list


# ============================================================================
# Health & Info Endpoints
# ============================================================================

@app.get("/api/health", response_model=HealthResponse)
async def health_check():
    """Health check endpoint."""
    return {
        "status": "healthy",
        "version": "2.0.0",
        "providers": ["groq", "anthropic", "openai"]
    }


@app.get("/api/info")
async def get_info():
    """Get NEXUS information."""
    return {
        "name": "NEXUS",
        "version": "2.0.0",
        "description": "Unified AI Agent Platform",
        "features": [
            "Multi-provider LLM support",
            "75% token efficiency (caveman mode)",
            "Plan-execute-reflect pattern",
            "Real-time token tracking",
            "Streaming support"
        ],
        "providers": {
            "groq": "Fastest, most affordable",
            "anthropic": "Claude AI",
            "openai": "GPT models"
        },
        "agents": {
            "research": "Comprehensive topic research",
            "analysis": "Problem analysis and solutions",
            "compression": "Content compression and summarization"
        }
    }


# ============================================================================
# Research Agent Endpoints
# ============================================================================

@app.post("/api/agents/research")
async def research(request: ResearchRequest):
    """Execute research task."""
    try:
        config = ExecutionConfig(
            provider=request.config.provider,
            model=request.config.model,
            caveman_mode=request.config.caveman_mode,
            temperature=request.config.temperature
        )
        
        agent = ResearchAgent(config)
        result = agent.research(request.topic, request.depth)
        
        return {
            "status": "success",
            "data": result,
            "metrics": agent.trace_collector.summary()
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


# ============================================================================
# Analysis Agent Endpoints
# ============================================================================

@app.post("/api/agents/analysis")
async def analyze(request: AnalysisRequest):
    """Execute analysis task."""
    try:
        config = ExecutionConfig(
            provider=request.config.provider,
            model=request.config.model,
            caveman_mode=request.config.caveman_mode,
            temperature=request.config.temperature
        )
        
        agent = AnalysisAgent(config)
        result = agent.analyze(request.problem)
        
        return {
            "status": "success",
            "data": result,
            "metrics": agent.trace_collector.summary()
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


# ============================================================================
# Compression Agent Endpoints
# ============================================================================

@app.post("/api/agents/compress")
async def compress(request: CompressionRequest):
    """Compress content."""
    try:
        config = ExecutionConfig(
            provider=request.config.provider,
            model=request.config.model,
            caveman_mode=request.config.caveman_mode,
            temperature=request.config.temperature
        )
        
        agent = CompressionAgent(config)
        result = agent.compress(request.content, request.target_ratio)
        
        return {
            "status": "success",
            "data": result,
            "metrics": agent.trace_collector.summary()
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.post("/api/agents/summarize")
async def summarize(request: CompressionRequest):
    """Summarize content."""
    try:
        config = ExecutionConfig(
            provider=request.config.provider,
            model=request.config.model,
            caveman_mode=request.config.caveman_mode,
            temperature=request.config.temperature
        )
        
        agent = CompressionAgent(config)
        result = agent.summarize(request.content, style="bullets")
        
        return {
            "status": "success",
            "data": result,
            "metrics": agent.trace_collector.summary()
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


# ============================================================================
# Streaming Endpoints
# ============================================================================

@app.post("/api/stream/research")
async def stream_research(request: ResearchRequest):
    """Stream research results."""
    try:
        from fastapi.responses import StreamingResponse
        
        config = ExecutionConfig(
            provider=request.config.provider,
            model=request.config.model,
            caveman_mode=request.config.caveman_mode,
            temperature=request.config.temperature
        )
        
        agent = ResearchAgent(config)
        
        async def generate():
            # Get plan
            plan = agent.plan(request.topic)
            yield f"data: {{'phase': 'plan', 'content': {repr(plan)}}}\n\n"
            
            # Get execution
            execution = agent.execute(request.topic, plan)
            yield f"data: {{'phase': 'execution', 'content': {repr(execution)}}}\n\n"
            
            # Get reflection
            reflection = agent.reflect(request.topic, execution)
            yield f"data: {{'phase': 'reflection', 'content': {repr(reflection)}}}\n\n"
        
        return StreamingResponse(generate(), media_type="text/event-stream")
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


# ============================================================================
# Root Endpoint
# ============================================================================

@app.get("/")
async def root():
    """Root endpoint."""
    return {
        "message": "Welcome to NEXUS API",
        "version": "2.0.0",
        "docs": "/api/docs",
        "health": "/api/health"
    }


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)

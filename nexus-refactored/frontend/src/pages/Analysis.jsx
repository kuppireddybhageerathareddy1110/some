import React, { useState } from 'react';

function Analysis() {
  const [problem, setProblem] = useState('');
  const [provider, setProvider] = useState('groq');
  const [caveman, setCaveman] = useState(true);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    
    try {
      const response = await fetch('http://localhost:8000/api/agents/analysis', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          problem,
          config: {
            provider,
            caveman_mode: caveman,
            temperature: 0.7
          }
        })
      });
      
      if (!response.ok) throw new Error('API request failed');
      const data = await response.json();
      setResult(data.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg p-8 text-white">
        <h1 className="text-4xl font-bold mb-2">Analysis Agent</h1>
        <p className="text-purple-100">Deep analysis and problem solving with structured insights</p>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Input Panel */}
        <div className="lg:col-span-1">
          <form onSubmit={handleSubmit} className="bg-slate-800 rounded-lg p-6 border border-slate-700 space-y-4">
            <div>
              <label className="block text-white font-semibold mb-2">Problem Statement</label>
              <textarea
                value={problem}
                onChange={(e) => setProblem(e.target.value)}
                placeholder="Describe the problem you want to analyze..."
                className="w-full bg-slate-700 text-white rounded px-4 py-3 border border-slate-600 focus:border-pink-500 focus:outline-none"
                rows="5"
                required
              />
            </div>

            <div>
              <label className="block text-white font-semibold mb-2">LLM Provider</label>
              <select
                value={provider}
                onChange={(e) => setProvider(e.target.value)}
                className="w-full bg-slate-700 text-white rounded px-4 py-3 border border-slate-600 focus:border-pink-500 focus:outline-none"
              >
                <option value="groq">Groq - Fast & Affordable</option>
                <option value="anthropic">Anthropic - Claude</option>
                <option value="openai">OpenAI - GPT</option>
              </select>
            </div>

            <div className="flex items-center space-x-3">
              <input
                type="checkbox"
                id="caveman"
                checked={caveman}
                onChange={(e) => setCaveman(e.target.checked)}
                className="w-5 h-5 rounded accent-pink-600"
              />
              <label htmlFor="caveman" className="text-white cursor-pointer">
                Caveman Mode (75% token reduction)
              </label>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 disabled:opacity-50 text-white font-semibold py-3 rounded transition"
            >
              {loading ? 'Analyzing...' : 'Analyze Problem'}
            </button>
          </form>

          {/* Analysis Framework */}
          <div className="bg-slate-800 rounded-lg p-6 border border-slate-700 mt-6">
            <h3 className="text-white font-semibold mb-4">📊 Analysis Framework</h3>
            <ul className="text-slate-300 text-sm space-y-2">
              <li>✓ Problem identification</li>
              <li>✓ Root cause analysis</li>
              <li>✓ Solution discovery</li>
              <li>✓ Recommendations</li>
              <li>✓ Implementation plan</li>
            </ul>
          </div>
        </div>

        {/* Results Panel */}
        <div className="lg:col-span-2">
          {error && (
            <div className="bg-red-900 border border-red-700 rounded-lg p-6 text-red-100">
              <p className="font-semibold">Error: {error}</p>
            </div>
          )}

          {loading && (
            <div className="bg-slate-800 rounded-lg p-6 border border-slate-700 text-center">
              <div className="inline-block animate-spin">⚙️</div>
              <p className="text-white mt-4">Analyzing problem...</p>
            </div>
          )}

          {result && !loading && (
            <div className="space-y-4">
              {/* Analysis Results */}
              <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
                <h3 className="text-pink-400 font-semibold mb-3 flex items-center">
                  <span className="mr-2">📋</span> Analysis Results
                </h3>
                <p className="text-slate-300 whitespace-pre-wrap text-sm">{result.analysis}</p>
              </div>

              {/* Metrics */}
              <div className="grid grid-cols-2 gap-4">
                <MetricBox 
                  label="Input Tokens" 
                  value={result.metrics?.total_tokens_in || 0}
                />
                <MetricBox 
                  label="Output Tokens" 
                  value={result.metrics?.total_tokens_out || 0}
                />
                <MetricBox 
                  label="Total Tokens" 
                  value={result.metrics?.total_tokens || 0}
                />
                <MetricBox 
                  label="Avg Latency" 
                  value={`${Math.round(result.metrics?.avg_latency_ms || 0)}ms`}
                />
              </div>

              {/* Mode Info */}
              <div className="bg-slate-700 rounded-lg p-4 border border-slate-600">
                <p className="text-slate-300 text-sm">
                  <span className="font-semibold">Mode:</span> {caveman ? '🎯 Caveman (Token-Optimized)' : '📖 Full Detail'}
                </p>
              </div>
            </div>
          )}

          {!loading && !result && !error && (
            <div className="bg-slate-800 rounded-lg p-6 border border-slate-700 text-center">
              <p className="text-slate-400">Enter a problem and click "Analyze Problem" to begin</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function MetricBox({ label, value }) {
  return (
    <div className="bg-slate-700 rounded-lg p-4 border border-slate-600">
      <p className="text-slate-400 text-sm">{label}</p>
      <p className="text-white font-bold text-xl mt-1">{value}</p>
    </div>
  );
}

export default Analysis;

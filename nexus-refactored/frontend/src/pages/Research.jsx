import React, { useState } from 'react';

function Research() {
  const [topic, setTopic] = useState('');
  const [depth, setDepth] = useState('medium');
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
      const response = await fetch('http://localhost:8000/api/agents/research', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          topic,
          depth,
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
      <div className="bg-gradient-to-r from-blue-600 to-cyan-600 rounded-lg p-8 text-white">
        <h1 className="text-4xl font-bold mb-2">Research Agent</h1>
        <p className="text-blue-100">Comprehensive research on any topic using plan-execute-reflect pattern</p>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Input Panel */}
        <div className="lg:col-span-1">
          <form onSubmit={handleSubmit} className="bg-slate-800 rounded-lg p-6 border border-slate-700 space-y-4">
            <div>
              <label className="block text-white font-semibold mb-2">Research Topic</label>
              <textarea
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="Enter your research topic..."
                className="w-full bg-slate-700 text-white rounded px-4 py-3 border border-slate-600 focus:border-cyan-500 focus:outline-none"
                rows="4"
                required
              />
            </div>

            <div>
              <label className="block text-white font-semibold mb-2">Research Depth</label>
              <select
                value={depth}
                onChange={(e) => setDepth(e.target.value)}
                className="w-full bg-slate-700 text-white rounded px-4 py-3 border border-slate-600 focus:border-cyan-500 focus:outline-none"
              >
                <option value="shallow">Shallow - Quick overview</option>
                <option value="medium">Medium - Balanced depth</option>
                <option value="deep">Deep - Comprehensive analysis</option>
              </select>
            </div>

            <div>
              <label className="block text-white font-semibold mb-2">LLM Provider</label>
              <select
                value={provider}
                onChange={(e) => setProvider(e.target.value)}
                className="w-full bg-slate-700 text-white rounded px-4 py-3 border border-slate-600 focus:border-cyan-500 focus:outline-none"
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
                className="w-5 h-5 rounded accent-cyan-600"
              />
              <label htmlFor="caveman" className="text-white cursor-pointer">
                Caveman Mode (75% token reduction)
              </label>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 disabled:opacity-50 text-white font-semibold py-3 rounded transition"
            >
              {loading ? 'Researching...' : 'Start Research'}
            </button>
          </form>

          {/* Quick Tips */}
          <div className="bg-slate-800 rounded-lg p-6 border border-slate-700 mt-6">
            <h3 className="text-white font-semibold mb-4">💡 Tips</h3>
            <ul className="text-slate-300 text-sm space-y-2">
              <li>• Be specific with your topic</li>
              <li>• Use caveman mode for cost savings</li>
              <li>• Groq is fastest, Anthropic is most detailed</li>
              <li>• Deeper research takes longer</li>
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
              <p className="text-white mt-4">Researching topic...</p>
            </div>
          )}

          {result && !loading && (
            <div className="space-y-4">
              {/* Planning Phase */}
              <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
                <h3 className="text-cyan-400 font-semibold mb-3 flex items-center">
                  <span className="mr-2">📋</span> Planning Phase
                </h3>
                <p className="text-slate-300 whitespace-pre-wrap text-sm">{result.phases?.plan}</p>
              </div>

              {/* Execution Phase */}
              <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
                <h3 className="text-green-400 font-semibold mb-3 flex items-center">
                  <span className="mr-2">⚡</span> Execution Phase
                </h3>
                <p className="text-slate-300 whitespace-pre-wrap text-sm">{result.phases?.execute}</p>
              </div>

              {/* Reflection Phase */}
              <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
                <h3 className="text-yellow-400 font-semibold mb-3 flex items-center">
                  <span className="mr-2">🤔</span> Reflection Phase
                </h3>
                <p className="text-slate-300 whitespace-pre-wrap text-sm">{result.phases?.reflect}</p>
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
            </div>
          )}

          {!loading && !result && !error && (
            <div className="bg-slate-800 rounded-lg p-6 border border-slate-700 text-center">
              <p className="text-slate-400">Enter a topic and click "Start Research" to begin</p>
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

export default Research;

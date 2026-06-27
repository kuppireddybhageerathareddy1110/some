import React, { useState } from 'react';

function Compression() {
  const [content, setContent] = useState('');
  const [targetRatio, setTargetRatio] = useState(0.5);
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
      const response = await fetch('http://localhost:8000/api/agents/compress', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          content,
          target_ratio: targetRatio,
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
      <div className="bg-gradient-to-r from-orange-600 to-red-600 rounded-lg p-8 text-white">
        <h1 className="text-4xl font-bold mb-2">Compression Agent</h1>
        <p className="text-orange-100">Compress and summarize content while preserving key information</p>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Input Panel */}
        <div className="lg:col-span-1">
          <form onSubmit={handleSubmit} className="bg-slate-800 rounded-lg p-6 border border-slate-700 space-y-4">
            <div>
              <label className="block text-white font-semibold mb-2">Content to Compress</label>
              <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Paste your content here..."
                className="w-full bg-slate-700 text-white rounded px-4 py-3 border border-slate-600 focus:border-orange-500 focus:outline-none"
                rows="5"
                required
              />
              <p className="text-slate-400 text-sm mt-2">{content.length} characters</p>
            </div>

            <div>
              <label className="block text-white font-semibold mb-2">
                Target Compression Ratio: {Math.round(targetRatio * 100)}%
              </label>
              <input
                type="range"
                min="0.1"
                max="1.0"
                step="0.1"
                value={targetRatio}
                onChange={(e) => setTargetRatio(parseFloat(e.target.value))}
                className="w-full"
              />
              <p className="text-slate-400 text-sm mt-2">
                Target size: ~{Math.round(content.length * targetRatio)} characters
              </p>
            </div>

            <div>
              <label className="block text-white font-semibold mb-2">LLM Provider</label>
              <select
                value={provider}
                onChange={(e) => setProvider(e.target.value)}
                className="w-full bg-slate-700 text-white rounded px-4 py-3 border border-slate-600 focus:border-orange-500 focus:outline-none"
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
                className="w-5 h-5 rounded accent-orange-600"
              />
              <label htmlFor="caveman" className="text-white cursor-pointer">
                Caveman Mode (75% token reduction)
              </label>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700 disabled:opacity-50 text-white font-semibold py-3 rounded transition"
            >
              {loading ? 'Compressing...' : 'Compress Content'}
            </button>
          </form>

          {/* Tips */}
          <div className="bg-slate-800 rounded-lg p-6 border border-slate-700 mt-6">
            <h3 className="text-white font-semibold mb-4">💡 Tips</h3>
            <ul className="text-slate-300 text-sm space-y-2">
              <li>• 50% ratio: Half the size</li>
              <li>• 30% ratio: Very compact</li>
              <li>• Works with articles, docs, code</li>
              <li>• Preserves key information</li>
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
              <p className="text-white mt-4">Compressing content...</p>
            </div>
          )}

          {result && !loading && (
            <div className="space-y-4">
              {/* Compression Stats */}
              <div className="grid grid-cols-2 gap-4">
                <StatBox 
                  label="Original Size" 
                  value={`${result.original_length} chars`}
                  icon="📄"
                />
                <StatBox 
                  label="Compressed Size" 
                  value={`${result.compressed_length} chars`}
                  icon="📦"
                />
                <StatBox 
                  label="Compression Ratio" 
                  value={`${Math.round(result.compression_ratio * 100)}%`}
                  icon="📊"
                />
                <StatBox 
                  label="Space Saved" 
                  value={`${Math.round((1 - result.compression_ratio) * 100)}%`}
                  icon="💾"
                />
              </div>

              {/* Side-by-side comparison */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-slate-800 rounded-lg p-4 border border-slate-700">
                  <h3 className="text-slate-400 text-sm font-semibold mb-2">Original (Preview)</h3>
                  <p className="text-slate-300 text-xs line-clamp-6">{result.original}</p>
                </div>
                <div className="bg-slate-800 rounded-lg p-4 border border-slate-700">
                  <h3 className="text-orange-400 text-sm font-semibold mb-2">Compressed</h3>
                  <p className="text-slate-300 text-xs line-clamp-6 whitespace-pre-wrap">{result.compressed}</p>
                </div>
              </div>

              {/* Full Compressed Text */}
              <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
                <h3 className="text-orange-400 font-semibold mb-3 flex items-center">
                  <span className="mr-2">📝</span> Full Compressed Text
                </h3>
                <p className="text-slate-300 whitespace-pre-wrap text-sm bg-slate-900 p-4 rounded">{result.compressed}</p>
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
              <p className="text-slate-400">Paste content and click "Compress Content" to begin</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function StatBox({ label, value, icon }) {
  return (
    <div className="bg-slate-700 rounded-lg p-4 border border-slate-600">
      <p className="text-slate-400 text-sm">{label}</p>
      <p className="text-white font-bold text-lg mt-1 flex items-center">
        <span className="mr-2">{icon}</span>{value}
      </p>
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

export default Compression;

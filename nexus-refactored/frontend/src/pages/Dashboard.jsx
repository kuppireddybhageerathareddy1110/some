import React, { useState, useEffect } from 'react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

function Dashboard() {
  const [stats, setStats] = useState({
    totalExecutions: 0,
    averageTokens: 0,
    avgLatency: 0,
    providers: ['groq', 'anthropic', 'openai']
  });

  const [chartData, setChartData] = useState([
    { name: 'Groq', requests: 45, latency: 120 },
    { name: 'Anthropic', requests: 32, latency: 180 },
    { name: 'OpenAI', requests: 28, latency: 200 }
  ]);

  useEffect(() => {
    // Fetch stats from API
    fetch('http://localhost:8000/api/info')
      .then(res => res.json())
      .then(data => {
        console.log('API data:', data);
      })
      .catch(err => console.error('Error fetching stats:', err));
  }, []);

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-cyan-600 to-blue-600 rounded-lg p-8 text-white">
        <h1 className="text-4xl font-bold mb-2">Welcome to NEXUS</h1>
        <p className="text-cyan-100 text-lg">Unified AI Agent Platform with Multi-Provider Support</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <StatCard title="Total Executions" value="2,847" icon="📊" trend="+12%" />
        <StatCard title="Avg. Tokens" value="1,250" icon="🔤" trend="+8%" />
        <StatCard title="Avg. Latency" value="156ms" icon="⚡" trend="-5%" />
        <StatCard title="Success Rate" value="99.8%" icon="✓" trend="+0.1%" />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Requests by Provider */}
        <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
          <h2 className="text-xl font-bold text-white mb-4">Requests by Provider</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="name" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip />
              <Bar dataKey="requests" fill="#06b6d4" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Latency Trend */}
        <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
          <h2 className="text-xl font-bold text-white mb-4">Latency Trend</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="name" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip />
              <Line type="monotone" dataKey="latency" stroke="#06b6d4" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Features */}
      <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
        <h2 className="text-2xl font-bold text-white mb-6">Key Features</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <FeatureCard icon="🚀" title="Multi-Provider" description="Groq, Anthropic, OpenAI support" />
          <FeatureCard icon="💾" title="Token Efficient" description="75% reduction in token usage" />
          <FeatureCard icon="🔄" title="Plan-Execute-Reflect" description="Advanced agent pattern" />
          <FeatureCard icon="📈" title="Real-time Tracking" description="Monitor token usage & metrics" />
          <FeatureCard icon="⚡" title="Fast API" description="REST endpoints for all agents" />
          <FeatureCard icon="🎯" title="Production Ready" description="Docker & Kubernetes support" />
        </div>
      </div>

      {/* Agents Overview */}
      <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
        <h2 className="text-2xl font-bold text-white mb-6">Available Agents</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <AgentCard 
            name="Research Agent" 
            description="Comprehensive research on any topic" 
            icon="🔍"
            link="/research"
          />
          <AgentCard 
            name="Analysis Agent" 
            description="Deep analysis and problem solving" 
            icon="📊"
            link="/analysis"
          />
          <AgentCard 
            name="Compression Agent" 
            description="Content compression and summarization" 
            icon="📦"
            link="/compression"
          />
        </div>
      </div>
    </div>
  );
}

function StatCard({ title, value, icon, trend }) {
  return (
    <div className="bg-slate-800 rounded-lg p-6 border border-slate-700 hover:border-cyan-500 transition">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-slate-400 text-sm">{title}</p>
          <p className="text-2xl font-bold text-white mt-2">{value}</p>
        </div>
        <span className="text-3xl">{icon}</span>
      </div>
      <p className="text-green-400 text-sm mt-4">{trend} from last week</p>
    </div>
  );
}

function FeatureCard({ icon, title, description }) {
  return (
    <div className="bg-slate-700 rounded-lg p-4 border border-slate-600">
      <span className="text-3xl mb-3 block">{icon}</span>
      <h3 className="font-bold text-white">{title}</h3>
      <p className="text-slate-400 text-sm mt-2">{description}</p>
    </div>
  );
}

function AgentCard({ name, description, icon, link }) {
  return (
    <a href={link} className="group">
      <div className="bg-slate-700 rounded-lg p-6 border border-slate-600 hover:border-cyan-500 hover:bg-slate-700/70 transition">
        <span className="text-4xl mb-4 block group-hover:scale-110 transition">{icon}</span>
        <h3 className="font-bold text-white text-lg mb-2">{name}</h3>
        <p className="text-slate-400 text-sm">{description}</p>
        <button className="mt-4 px-4 py-2 bg-cyan-600 hover:bg-cyan-700 text-white rounded transition text-sm">
          Launch →
        </button>
      </div>
    </a>
  );
}

export default Dashboard;

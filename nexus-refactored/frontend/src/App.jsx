import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import Research from './pages/Research';
import Analysis from './pages/Analysis';
import Compression from './pages/Compression';
import './App.css';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
        {/* Header */}
        <header className="bg-slate-900 border-b border-slate-700 sticky top-0 z-50">
          <nav className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">N</span>
              </div>
              <span className="text-white font-bold text-xl">NEXUS</span>
            </Link>
            
            <div className="flex items-center space-x-6">
              <a href="/" className="text-slate-300 hover:text-white transition">Dashboard</a>
              <Link to="/research" className="text-slate-300 hover:text-white transition">Research</Link>
              <Link to="/analysis" className="text-slate-300 hover:text-white transition">Analysis</Link>
              <Link to="/compression" className="text-slate-300 hover:text-white transition">Compress</Link>
            </div>
            
            <div className="text-sm text-slate-400">v2.0.0</div>
          </nav>
        </header>

        {/* Main Content */}
        <main className="max-w-7xl mx-auto px-4 py-8">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/research" element={<Research />} />
            <Route path="/analysis" element={<Analysis />} />
            <Route path="/compression" element={<Compression />} />
          </Routes>
        </main>

        {/* Footer */}
        <footer className="bg-slate-900 border-t border-slate-700 mt-16 py-8">
          <div className="max-w-7xl mx-auto px-4 text-center text-slate-400 text-sm">
            <p>NEXUS 2.0 - Unified AI Agent Platform</p>
            <p className="mt-2">© 2024 NEXUS Team. MIT License.</p>
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default App;

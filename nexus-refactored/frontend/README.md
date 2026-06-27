# NEXUS Frontend

[![React](https://img.shields.io/badge/React-18.2+-blue.svg)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-5.0+-purple.svg)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.3+-cyan.svg)](https://tailwindcss.com/)

Beautiful, modern React frontend for NEXUS AI Agent Platform. Built with **React 18**, **Vite**, and **Tailwind CSS** for optimal performance and developer experience.

## 🎨 Features

### ✨ Modern UI/UX
- **Dark Theme**: Sleek, professional design
- **Responsive**: Works perfectly on all devices
- **Real-time Updates**: Live metrics and status
- **Smooth Animations**: Fluid transitions and interactions

### 📊 Interactive Dashboard
- **Live Charts**: Recharts-powered data visualization
- **Agent Metrics**: Token usage, latency, success rates
- **Provider Analytics**: Performance comparison across LLMs
- **Real-time Stats**: Dynamic updates from backend API

### 🤖 Agent Interfaces
- **Research Page**: Comprehensive topic research interface
- **Analysis Page**: Problem-solving and analysis tools
- **Compression Page**: Content summarization interface
- **Unified UX**: Consistent experience across all agents

### ⚡ Performance Optimized
- **Vite Build**: Lightning-fast development and builds
- **Code Splitting**: Optimized bundle sizes
- **Lazy Loading**: Components load on demand
- **Modern React**: Hooks, Suspense, and concurrent features

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation
```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Open http://localhost:3000
```

### Build for Production
```bash
# Build optimized bundle
npm run build

# Preview production build
npm run preview
```

### Docker Development
```bash
# Build image
docker build -t nexus-frontend .

# Run container
docker run -p 3000:3000 nexus-frontend

# Or use docker-compose (from project root)
docker-compose up frontend
```

## 🏗️ Project Structure

```
frontend/
├── public/                 # Static assets
│   └── vite.svg           # Vite logo
├── src/                   # React source code
│   ├── App.jsx           # Main app component with routing
│   ├── App.css           # Additional styles
│   ├── main.jsx          # React entry point
│   ├── index.css         # Global styles with Tailwind
│   ├── components/       # Reusable components (future)
│   └── pages/            # Page components
│       ├── Dashboard.jsx # Main dashboard with charts
│       ├── Research.jsx  # Research agent interface
│       ├── Analysis.jsx  # Analysis agent interface
│       └── Compression.jsx # Compression agent interface
├── package.json          # Dependencies and scripts
├── vite.config.js        # Vite configuration
├── tailwind.config.js    # Tailwind CSS configuration
├── postcss.config.js     # PostCSS configuration
├── index.html            # HTML entry point
└── Dockerfile            # Container configuration
```

## 🎯 Core Components

### App.jsx - Main Application
```jsx
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import Research from './pages/Research';
// ... other imports

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
        {/* Navigation Header */}
        <header className="bg-slate-900 border-b border-slate-700">
          <nav className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg">
                <span className="text-white font-bold text-lg">N</span>
              </div>
              <span className="text-white font-bold text-xl">NEXUS</span>
            </Link>
            {/* Navigation links */}
          </nav>
        </header>

        {/* Main content with routing */}
        <main className="max-w-7xl mx-auto px-4 py-8">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/research" element={<Research />} />
            {/* Other routes */}
          </Routes>
        </main>
      </div>
    </Router>
  );
}
```

### Dashboard.jsx - Analytics Dashboard
```jsx
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, ResponsiveContainer } from 'recharts';

function Dashboard() {
  const [stats, setStats] = useState({
    totalExecutions: 0,
    averageTokens: 0,
    avgLatency: 0
  });

  const [chartData, setChartData] = useState([
    { name: 'Groq', requests: 45, latency: 120 },
    { name: 'Anthropic', requests: 32, latency: 180 },
    { name: 'OpenAI', requests: 28, latency: 200 }
  ]);

  // Fetch data from API
  useEffect(() => {
    fetch('http://localhost:8000/api/info')
      .then(res => res.json())
      .then(data => console.log('API data:', data));
  }, []);

  return (
    <div className="space-y-8">
      {/* Welcome section */}
      <div className="bg-gradient-to-r from-cyan-600 to-blue-600 rounded-lg p-8 text-white">
        <h1 className="text-4xl font-bold">Welcome to NEXUS</h1>
        <p>Unified AI Agent Platform</p>
      </div>

      {/* Stats cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <StatCard title="Total Executions" value="2,847" icon="📊" />
        {/* More stat cards */}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-slate-800 rounded-lg p-6">
          <h2 className="text-xl font-bold text-white mb-4">Requests by Provider</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={chartData}>
              <CartesianGrid stroke="#334155" />
              <XAxis dataKey="name" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Bar dataKey="requests" fill="#06b6d4" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
```

### Agent Pages - Research/Analysis/Compression
```jsx
function Research() {
  const [topic, setTopic] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch('http://localhost:8000/api/agents/research', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          topic,
          config: { provider: 'groq', caveman_mode: true }
        })
      });

      const data = await response.json();
      setResult(data.data);
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-cyan-600 rounded-lg p-8 text-white">
        <h1 className="text-4xl font-bold">Research Agent</h1>
        <p>Comprehensive research with plan-execute-reflect pattern</p>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="bg-slate-800 rounded-lg p-6 space-y-4">
        <div>
          <label className="block text-white font-semibold mb-2">Research Topic</label>
          <textarea
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            className="w-full bg-slate-700 text-white rounded px-4 py-3"
            rows="4"
            required
          />
        </div>

        <button type="submit" disabled={loading} className="btn-primary">
          {loading ? 'Researching...' : 'Start Research'}
        </button>
      </form>

      {/* Results */}
      {result && (
        <div className="space-y-4">
          <div className="bg-slate-800 rounded-lg p-6">
            <h3 className="text-cyan-400 font-semibold mb-3">📋 Planning Phase</h3>
            <p className="text-slate-300">{result.phases?.plan}</p>
          </div>
          {/* Execution and Reflection phases */}
        </div>
      )}
    </div>
  );
}
```

## 🎨 Styling & Design

### Tailwind CSS Configuration
```javascript
// tailwind.config.js
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        slate: {
          50: '#f8fafc', 100: '#f1f5f9', 200: '#e2e8f0',
          300: '#cbd5e1', 400: '#94a3b8', 500: '#64748b',
          600: '#475569', 700: '#334155', 800: '#1e293b',
          900: '#0f172a',
        },
        cyan: { /* cyan color palette */ },
        blue: { /* blue color palette */ },
      },
    },
  },
  plugins: [],
}
```

### Custom CSS Classes
```css
/* src/App.css */
.stat-card {
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.stat-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.3);
}

.btn-primary {
  background: linear-gradient(135deg, #06b6d4 0%, #3b82f6 100%);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.btn-primary:hover {
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(6, 182, 212, 0.4);
}
```

## 🔌 API Integration

### Backend Connection
```javascript
// API base configuration
const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:8000';

// Agent API calls
const api = {
  async research(topic, config) {
    const response = await fetch(`${API_BASE}/api/agents/research`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ topic, config })
    });
    return response.json();
  },

  async getStats() {
    const response = await fetch(`${API_BASE}/api/info`);
    return response.json();
  }
};
```

### Environment Variables
```bash
# .env.local
VITE_API_URL=http://localhost:8000
VITE_APP_TITLE=NEXUS AI Platform
```

## 📱 Responsive Design

### Mobile-First Approach
```jsx
{/* Responsive grid */}
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
  {/* Content adapts to screen size */}
</div>

{/* Mobile navigation */}
<div className="flex flex-col md:flex-row space-y-4 md:space-y-0 md:space-x-6">
  {/* Navigation items */}
</div>
```

### Breakpoint Strategy
- **sm**: 640px+ (small tablets)
- **md**: 768px+ (tablets)
- **lg**: 1024px+ (laptops)
- **xl**: 1280px+ (desktops)

## ⚡ Performance Optimization

### Code Splitting
```javascript
// Lazy load pages
const Dashboard = lazy(() => import('./pages/Dashboard'));
const Research = lazy(() => import('./pages/Research'));

// Wrap with Suspense
<Suspense fallback={<div>Loading...</div>}>
  <Routes>
    <Route path="/" element={<Dashboard />} />
    <Route path="/research" element={<Research />} />
  </Routes>
</Suspense>
```

### Image Optimization
```jsx
// Use modern image formats
<img
  src="/assets/logo.webp"
  alt="NEXUS Logo"
  loading="lazy"
  className="w-10 h-10"
/>
```

## 🧪 Testing (Future)

### Component Testing
```bash
# Install testing dependencies
npm install -D @testing-library/react @testing-library/jest-dom vitest

# Run tests
npm test
```

### Test Structure
```
src/
├── components/
│   └── __tests__/
│       └── Button.test.jsx
├── pages/
│   └── __tests__/
│       └── Dashboard.test.jsx
└── utils/
    └── __tests__/
        └── api.test.js
```

## 🚢 Deployment

### Production Build
```bash
# Build optimized bundle
npm run build

# Output in dist/ directory
# - index.html
# - assets/ (JS, CSS bundles)
# - Optimized and minified
```

### Serve Static Files
```bash
# Using serve
npx serve dist

# Using nginx
server {
  listen 80;
  server_name yourdomain.com;
  root /path/to/dist;
  index index.html;

  location / {
    try_files $uri $uri/ /index.html;
  }
}
```

### Docker Production
```dockerfile
FROM nginx:alpine
COPY dist/ /usr/share/nginx/html/
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

## 🔧 Development Tools

### Available Scripts
```json
{
  "scripts": {
    "dev": "vite",                    // Development server
    "build": "vite build",           // Production build
    "preview": "vite preview",       // Preview production build
    "lint": "eslint src",            // Lint code
    "format": "prettier --write src" // Format code
  }
}
```

### ESLint Configuration
```javascript
// .eslintrc.js
export default {
  env: { browser: true, es2020: true },
  extends: [
    'eslint:recommended',
    'plugin:react/recommended',
    'plugin:react/jsx-runtime',
    'plugin:react-hooks/recommended',
  ],
  parserOptions: { ecmaVersion: 'latest', sourceType: 'module' },
  settings: { react: { version: '18.2' } },
  plugins: ['react-refresh'],
  rules: {
    'react-refresh/only-export-components': 'warn',
  },
}
```

## 🎯 Best Practices

### Component Structure
```jsx
// Prefer functional components with hooks
function MyComponent({ prop }) {
  const [state, setState] = useState(initialValue);

  useEffect(() => {
    // Side effects
  }, [dependencies]);

  return (
    <div>
      {/* JSX */}
    </div>
  );
}

// Export with display name
MyComponent.displayName = 'MyComponent';
```

### State Management
```jsx
// Local state for component-specific data
const [formData, setFormData] = useState({});

// Context for app-wide state (future)
const AppContext = createContext();

// Custom hooks for reusable logic
function useApi(endpoint) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);

  // API logic

  return { data, loading };
}
```

### Error Handling
```jsx
function MyComponent() {
  const [error, setError] = useState(null);

  const handleAction = async () => {
    try {
      await riskyOperation();
    } catch (err) {
      setError(err.message);
    }
  };

  if (error) {
    return <ErrorMessage message={error} onRetry={handleAction} />;
  }

  return <div>{/* Normal content */}</div>;
}
```

## 🤝 Contributing

### Development Workflow
1. Install dependencies: `npm install`
2. Start dev server: `npm run dev`
3. Make changes to components
4. Test in browser at `http://localhost:3000`
5. Format code: `npm run format`
6. Lint code: `npm run lint`
7. Create pull request

### Code Standards
- Use functional components with hooks
- Follow React best practices
- Use Tailwind CSS for styling
- Maintain responsive design
- Write clean, readable JSX
- Use meaningful component names

### Adding New Features
1. Create component in appropriate directory
2. Add routing in `App.jsx` if needed
3. Update navigation if required
4. Test across different screen sizes
5. Ensure accessibility compliance

## 📄 License

MIT License - see [LICENSE](../LICENSE) file for details.
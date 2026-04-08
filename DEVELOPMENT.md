# Development Guide

Complete guide for developers working on the Vehana AI Agent Dashboard.

## Table of Contents

1. [Environment Setup](#environment-setup)
2. [Project Architecture](#project-architecture)
3. [Code Style & Conventions](#code-style--conventions)
4. [Component Development](#component-development)
5. [State Management](#state-management)
6. [API Integration](#api-integration)
7. [Testing](#testing)
8. [Debugging](#debugging)
9. [Performance Optimization](#performance-optimization)

## Environment Setup

### Prerequisites
- Node.js 16+ LTS
- Git
- Code editor (VS Code recommended)

### Initial Setup

```bash
# Clone repository
git clone <repo-url>
cd vehana-ai-agent-dashboard

# Install dependencies
npm install
# or
bun install

# Create .env file
cp .env.example .env

# Start development server
npm run dev
```

### VS Code Extensions (Recommended)
- ES7+ React/Redux/React-Native snippets
- Tailwind CSS IntelliSense
- ESLint
- Prettier
- TypeScript Vue Plugin

## Project Architecture

### Layer Architecture

```
┌─────────────────────────────────────┐
│   UI Components (pages, components) │
├─────────────────────────────────────┤
│   State Management (Zustand)        │
├─────────────────────────────────────┤
│   Services & Utilities              │
├─────────────────────────────────────┤
│   Types & Constants                 │
├─────────────────────────────────────┤
│   External Services (API, etc)      │
└─────────────────────────────────────┘
```

### Key Directories

| Directory | Purpose | Example |
|-----------|---------|---------|
| `src/components/` | Reusable UI components | Sidebar, Topbar, Cards |
| `src/pages/` | Page-level components | Dashboard, Agents |
| `src/services/` | API and external services | api.ts |
| `src/store/` | Global state (Zustand) | appStore.ts |
| `src/types/` | TypeScript type definitions | index.ts |
| `src/utils/` | Helper functions | formatting.ts |
| `src/constants/` | App constants | integrations.ts, mockData.ts |
| `src/test/` | Test files | setup.ts, *.test.ts |

## Code Style & Conventions

### TypeScript

- Always use TypeScript - no `any` type unless absolutely necessary
- Define interfaces for props
- Use strict null checks
- Export interfaces for prop types

```typescript
// ✅ Good
interface AgentCardProps {
  agent: Agent;
  onClick: (agent: Agent) => void;
}

function AgentCard({ agent, onClick }: AgentCardProps) {
  return <div onClick={() => onClick(agent)}>{agent.name}</div>;
}

// ❌ Bad
function AgentCard(props: any) {
  return <div onClick={() => props.onClick(props.agent)}>{props.agent.name}</div>;
}
```

### Naming Conventions

- **Components**: PascalCase (e.g., `AgentCard.tsx`)
- **Functions**: camelCase (e.g., `formatDuration()`)
- **Constants**: UPPER_SNAKE_CASE (e.g., `API_DELAY`)
- **Types/Interfaces**: PascalCase (e.g., `AgentProps`)
- **Enums**: PascalCase (e.g., `AgentStatus`)

### Imports

```typescript
// Order: external → internal → relative
import React from 'react';
import { useAppStore } from '@store/appStore';
import { formatDate } from '@utils/formatting';
import Card from './Card';
```

### Comments

- Use JSDoc for functions and complex logic
- Keep comments concise and meaningful
- Avoid redundant comments

```typescript
/**
 * Calculates success rate percentage for an agent
 * @param succeeded - Number of successful calls
 * @param total - Total number of calls
 * @returns Success rate as percentage (0-100)
 */
function calculateSuccessRate(succeeded: number, total: number): number {
  return total === 0 ? 0 : (succeeded / total) * 100;
}
```

## Component Development

### Functional Components

Always use functional components with hooks:

```typescript
interface AgentListProps {
  agents: Agent[];
  onSelectAgent: (agent: Agent) => void;
}

export default function AgentList({ agents, onSelectAgent }: AgentListProps) {
  const [searchQuery, setSearchQuery] = React.useState('');

  const filtered = agents.filter(a => 
    a.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-4">
      <input
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        placeholder="Search agents..."
        className="w-full px-4 py-2 border rounded-lg"
      />
      {filtered.map(agent => (
        <AgentCard
          key={agent.id}
          agent={agent}
          onClick={() => onSelectAgent(agent)}
        />
      ))}
    </div>
  );
}
```

### Hook Guidelines

- Custom hooks start with `use` prefix
- Extract complex logic into custom hooks
- Keep hooks focused and single-purpose

```typescript
// ✅ Custom hook example
function useAgentMetrics(agentId: string) {
  const [metrics, setMetrics] = React.useState<AgentMetric | null>(null);
  const [loading, setLoading] = React.useState(false);

  React.useEffect(() => {
    const fetchMetrics = async () => {
      setLoading(true);
      const data = await agentService.getMetrics(agentId);
      setMetrics(data);
      setLoading(false);
    };
    
    fetchMetrics();
  }, [agentId]);

  return { metrics, loading };
}
```

## State Management

### Using Zustand Store

```typescript
import { useAppStore } from '@store/appStore';

function MyComponent() {
  // Select only needed state to avoid unnecessary re-renders
  const { agents, selectedAgent, setSelectedAgent } = useAppStore(
    state => ({
      agents: state.agents,
      selectedAgent: state.selectedAgent,
      setSelectedAgent: state.setSelectedAgent,
    })
  );

  return (
    <div>
      {agents.map(agent => (
        <button key={agent.id} onClick={() => setSelectedAgent(agent)}>
          {agent.name}
        </button>
      ))}
    </div>
  );
}
```

### Adding New State

1. Define interface in store
2. Initialize in `create()` callback
3. Add action functions
4. Export from store

```typescript
// In src/store/appStore.ts
interface AppStore {
  notifications: Notification[];
  addNotification: (notification: Notification) => void;
  removeNotification: (id: string) => void;
}

export const useAppStore = create<AppStore>((set) => ({
  notifications: [],
  
  addNotification: (notification) =>
    set((state) => ({
      notifications: [...state.notifications, notification],
    })),
  
  removeNotification: (id) =>
    set((state) => ({
      notifications: state.notifications.filter(n => n.id !== id),
    })),
}));
```

## API Integration

### Mock API (Current)

All API calls use mock data in `src/services/api.ts`:

```typescript
export const agentService = {
  async getAll(): Promise<Agent[]> {
    await delay(API_DELAY);
    return MOCK_AGENTS;
  },
};
```

### Switching to Real API

To connect to a real backend:

1. Update `src/services/api.ts` to use `axios` or `fetch`
2. Configure API base URL in `.env`
3. Update error handling
4. Add authentication headers

```typescript
import axios from 'axios';

const apiClient = axios.create({
  baseURL: process.env.VITE_API_BASE_URL,
});

// Add auth interceptor
apiClient.interceptors.request.use(config => {
  const token = localStorage.getItem('authToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const agentService = {
  async getAll(): Promise<Agent[]> {
    const response = await apiClient.get('/agents');
    return response.data;
  },
};
```

## Testing

### Test File Structure

```typescript
// src/pages/__tests__/Dashboard.test.tsx
import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import Dashboard from '../Dashboard';

describe('Dashboard', () => {
  beforeEach(() => {
    // Setup before each test
  });

  it('should render welcome message', () => {
    render(
      <BrowserRouter>
        <Dashboard />
      </BrowserRouter>
    );
    
    expect(screen.getByText(/Welcome/i)).toBeInTheDocument();
  });

  it('should display agent stats', async () => {
    render(
      <BrowserRouter>
        <Dashboard />
      </BrowserRouter>
    );
    
    await waitFor(() => {
      expect(screen.getByText(/Total Agents/i)).toBeInTheDocument();
    });
  });
});
```

### Running Tests

```bash
# Run all tests
npm run test

# Run in watch mode
npm run test -- --watch

# Run specific test file
npm run test -- Dashboard.test.ts

# Generate coverage report
npm run test:coverage
```

## Debugging

### VS Code Debugger

Add to `.vscode/launch.json`:

```json
{
  "version": "0.2.0",
  "configurations": [
    {
      "type": "chrome",
      "request": "launch",
      "name": "Launch Chrome against localhost",
      "url": "http://localhost:3000",
      "webRoot": "${workspaceFolder}/src",
      "sourceMapPathOverride": {
        "webpack:///src/*": "${webspaceRoot}/src/*"
      }
    }
  ]
}
```

### Console Logging

```typescript
// Development console logging
if (process.env.NODE_ENV === 'development') {
  console.log('Debug info');
}
```

### React DevTools

Use React DevTools browser extension to:
- Inspect component tree
- View props and state
- Track re-renders

### Redux/Zustand DevTools

Zustand state can be inspected via browser console:

```javascript
// In browser console
store.getState() // view current state
store.subscribe(state => console.log(state)) // watch changes
```

## Performance Optimization

### Code Splitting

```typescript
import React from 'react';

const Dashboard = React.lazy(() => import('@pages/Dashboard'));
const Agents = React.lazy(() => import('@pages/Agents'));

// Use with Suspense
<React.Suspense fallback={<Loading />}>
  <Dashboard />
</React.Suspense>
```

### Memoization

```typescript
import { memo } from 'react';

const AgentCard = memo(function AgentCard({ agent }: AgentCardProps) {
  return <div>{agent.name}</div>;
});

export default AgentCard;
```

### useCallback

```typescript
const handleSelectAgent = React.useCallback((agent: Agent) => {
  setSelectedAgent(agent);
}, []);
```

### Build Optimization

```bash
# Analyze bundle
npm run build -- --analyze

# View production build
npm run preview
```

---

**Happy coding! 🚀**

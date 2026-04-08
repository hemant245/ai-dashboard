# Architecture & Design Documentation

Comprehensive architecture overview of the Vehana AI Agent Dashboard.

## System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                        React Application                         │
│                                                                   │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │                    UI Layer                              │  │
│  │  ┌─────────────┐  ┌──────────────┐  ┌──────────────┐   │  │
│  │  │ Components  │  │ Pages        │  │ Modals       │   │  │
│  │  └─────────────┘  └──────────────┘  └──────────────┘   │  │
│  └────────────────────▲─────────────────────────────────────┘  │
│                       │                                          │
│  ┌────────────────────┼──────────────────────────────────────┐  │
│  │   State Management (Zustand)                             │  │
│  │         │                                                │  │
│  │   ┌─────┴─────────────────────────────────────────┐     │  │
│  │   │ Global State                                 │     │  │
│  │   ├─ User & Auth                                 │     │  │
│  │   ├─ Agents                                      │     │  │
│  │   ├─ UI State                                    │     │  │
│  │   └─ Subscriptions                               │     │  │
│  └────────────────────▲─────────────────────────────────────┘  │
│                       │                                          │
│  ┌────────────────────┼──────────────────────────────────────┐  │
│  │   Services Layer                                         │  │
│  │  ┌───────────┬──────────────┬────────────┬────────────┐  │  │
│  │  │ Agents    │ Campaigns    │ Phone #s   │ Integrations
│  │  │ Call Logs │ Knowledge    │            │            │  │  │
│  │  └───────────┴──────────────┴────────────┴────────────┘  │  │
│  └────────────────────▲─────────────────────────────────────┘  │
│                       │                                          │
│  ┌────────────────────┼──────────────────────────────────────┐  │
│  │   Utils & Helpers                                        │  │
│  │  ┌──────────────┬──────────────┬──────────────────┐      │  │
│  │  │ Formatting   │ Subscription │ Data Processing  │      │  │
│  │  └──────────────┴──────────────┴──────────────────┘      │  │
│  └────────────────────▲─────────────────────────────────────┘  │
│                       │                                          │
└───────────────────────┼──────────────────────────────────────────┘
                        │
         ┌──────────────┴──────────────┐
         │                             │
    ┌────▼────┐              ┌────────▼──────┐
    │ Mock API │              │ Real Backend  │
    │ (Local)  │              │ (Future)      │
    └──────────┘              └───────────────┘
```

## Data Flow

### Create Agent Flow

```
User Input (Form)
   ↓
Form Validation
   ↓
API Service (api.ts)
   ↓
Mock/Real Backend
   ↓
Response Processing
   ↓
Zustand Store Update
   ↓
UI Re-render
   ↓
Success Toast/Notification
```

### Call Log Retrieval Flow

```
User Navigates to Call Logs
   ↓
Component Mounts (useEffect)
   ↓
Call callLogService.getAll()
   ↓
Simulate API Delay
   ↓
Return Mock Call Logs
   ↓
Update Component State
   ↓
Render Call List
```

## Component Hierarchy

```
App
├── Layout
│   ├── Sidebar
│   │   ├── Logo
│   │   ├── Navigation Items
│   │   ├── User Profile
│   │   └── Account Links
│   ├── Topbar
│   │   ├── Page Title
│   │   ├── Search Bar
│   │   ├── Notifications
│   │   └── User Menu
│   └── Outlet (Page Router)
│       ├── Dashboard
│       │   ├── Stats Cards
│       │   ├── Recent Calls
│       │   ├── Top Agents
│       │   └── Quick Actions
│       ├── Agents
│       │   ├── Agent Grid
│       │   ├── Agent Cards
│       │   └── Agent Detail Modal
│       ├── Integrations
│       │   ├── Integration Category
│       │   ├── Integration Cards
│       │   └── Config Modal
│       ├── Settings
│       │   └── Settings Tabs
│       │       ├── General
│       │       ├── Billing
│       │       ├── API
│       │       ├── Webhooks
│       │       └── Team
│       └── Other Pages
```

## State Management

### Zustand Store Structure

```typescript
interface AppStore {
  // User & Authentication
  user: User | null;
  isAuthenticated: boolean;
  subscriptionTier: SubscriptionTier;
  enabledModules: ModuleFeature[];

  // UI State
  sidebarOpen: boolean;
  currentPage: string;
  themeMode: 'light' | 'dark';

  // Data
  agents: Agent[];
  selectedAgent: Agent | null;

  // Actions
  setUser: (user: User | null) => void;
  canAccessModule: (module: ModuleFeature) => boolean;
  // ... more actions
}
```

### Subscription Logic

```
User Subscription Tier
   ↓
Access Module?
   ├─ Yes → canAccessModule() returns true
   └─ No → canAccessModule() returns false
           Show "Upgrade Required" UI
           Suggest upgrade tier
```

## Type System

### Core Types

```
User (id, email, name, subscriptionTier, enabledModules)
├─ subscriptionTier: 'free' | 'starter' | 'professional' | 'enterprise'
├─ enabledModules: ModuleFeature[]
└─ ModuleFeature: 'agents' | 'campaigns' | 'phone_numbers' | ...

Agent (id, name, description, status, systemPrompt, ...)
├─ status: 'active' | 'inactive' | 'paused' | 'training'
├─ model: string (GPT-4, Claude, etc.)
├─ language: string
├─ integrations: IntegrationType[]
└─ PhoneNumbers: string[]

Call Log (id, agentId, callerNumber, status, duration, ...)
├─ status: 'completed' | 'missed' | 'failed' | 'in-progress'
├─ transcript: string
├─ aiSummary: string
└─ satisfactionScore: number

Integration (id, type, name, status, config, agentIds)
├─ type: IntegrationType
├─ status: 'connected' | 'disconnected' | 'pending' | 'error'
└─ config: Record<string, any>

Campaign (id, name, agentId, phoneNumberId, status, ...)
├─ status: 'draft' | 'scheduled' | 'running' | 'completed' | 'paused'
├─ contactCount: number
└─ successRate: number

KnowledgeBase (id, name, description, fileName, fileUrl, ...)
├─ fileType: string
├─ agentIds: string[]
└─ chunks: number (for RAG)
```

## API Service Layer

### Service Pattern

```typescript
export const serviceName = {
  async getAll(): Promise<Entity[]> { },
  async getById(id: string): Promise<Entity | null> { },
  async create(data: Partial<Entity>): Promise<Entity> { },
  async update(id: string, updates: Partial<Entity>): Promise<Entity | null> { },
  async delete(id: string): Promise<boolean> { },
};
```

### Mock API Delay

Simulates real backend latency:
```typescript
const API_DELAY = 500; // 500ms
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));
```

## Authentication & Authorization

### Current Implementation (Demo)

```typescript
// app/store.ts
const user = {
  id: 'user-1',
  email: 'demo@vehana.ai',
  subscriptionTier: 'professional',
  enabledModules: ['agents', 'campaigns', ...],
};
```

### Future Real Implementation

```
1. User Login
   ↓
2. Request JWT Token
   ↓
3. Store in localStorage/sessionStorage
   ↓
4. Add to API Headers
   ↓
5. Handle Token Refresh
   ↓
6. Redirect on Expiry
```

## Performance Optimizations

### Current

- Component memoization with `React.memo`
- State selector in Zustand to prevent unnecessary re-renders
- CSS-in-JS minimization with Tailwind
- Tree shaking of unused exports

### Future

- Code splitting with React.lazy()
- Image lazy loading
- Virtual scrolling for large lists
- Service worker caching
- GraphQL for optimized queries

## Styling Strategy

### Tailwind CSS

- Utility-first approach
- Custom theme in `tailwind.config.ts`
- Dark mode support
- Responsive design (mobile-first)

### CSS Custom Variables

```css
:root {
  --accent: #1a5bc4;
  --accent-light: #e8f0fe;
  --green: #16a34a;
  /* ... more */
}
```

## Testing Strategy

### Test Pyramid

```
E2E Tests (Cypress)
   ├─ Full user flows
   └─ Critical paths
        ↑

Component Tests (React Testing Library)
   ├─ Component behavior
   ├─ User events
   └─ Props handling
        ↑

Unit Tests (Vitest)
   ├─ Utility functions
   ├─ Formatting
   └─ Calculations
```

### Test Organization

```
src/
├── __tests__/
│   ├── unit/
│   │   ├── formatting.test.ts
│   │   └── utils.test.ts
│   ├── components/
│   │   ├── Sidebar.test.tsx
│   │   └── Topbar.test.tsx
│   └── pages/
│       ├── Dashboard.test.tsx
│       └── Agents.test.tsx
```

## Deployment

### Build Process

```
Source Code
   ↓
TypeScript Compilation
   ↓
React Compilation
   ↓
Tree Shaking
   ↓
Minification
   ↓
CSS Optimization
   ↓
dist/ (Production Bundle)
```

### Environment Configuration

```
.env.development
.env.staging
.env.production

Process: npm run build -- --mode production
Output: Optimized dist/ folder
```

## Security Considerations

### Current (Demo)

- No authentication required
- Mock API only
- No sensitive data storage

### Production Requirements

- [ ] JWT token-based auth
- [ ] HTTPS only
- [ ] CORS configuration
- [ ] Environment variable encryption
- [ ] Rate limiting
- [ ] Input validation
- [ ] Output encoding
- [ ] CSRF protection
- [ ] Dependency scanning
- [ ] Security headers

### API Key Management

```
.env (local, never committed)
├─ VITE_API_KEY=sk_live_xxxx
└─ Never exposed to client

Environment Variables (Deployment)
├─ Set in deployment platform
└─ Injected at runtime
```

## Scalability Considerations

### Current Limitations

- Mock data limited to ~1000 items
- No pagination
- All data in memory
- No database

### Future Improvements

- [ ] Pagination with infinite scroll
- [ ] Server-side filtering/sorting
- [ ] Caching strategy (Redis)
- [ ] Database optimization (indexes)
- [ ] Background jobs for async tasks
- [ ] Real-time updates (WebSocket)
- [ ] CDN for static assets
- [ ] Load balancing
- [ ] Database replication

## Monitoring & Logging

### Current

- Console.log for debugging
- React DevTools for inspection

### Future

- [ ] Error tracking (Sentry)
- [ ] Analytics (Google Analytics, Mixpanel)
- [ ] Performance monitoring (Datadog)
- [ ] Log aggregation (ELK Stack)
- [ ] User session replay (LogRocket)

---

**Last Updated**: April 2024
**Maintained By**: Vehana Engineering Team

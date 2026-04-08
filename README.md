# Vehana AI Agent Dashboard

**A modern, full-featured React dashboard for managing, creating, and deploying AI agents with seamless integrations.**

## 🚀 Features

- **Agent Management**: Create, configure, and manage multiple AI agents
- **Call Analytics**: Track call metrics, duration, success rates, and detailed transcripts
- **Integration Hub**: Connect with 8+ third-party platforms (Slack, Teams, WhatsApp, etc.)
- **Knowledge Base**: Upload and manage documents for agent reference
- **Campaign Management**: Create and execute bulk calling campaigns
- **Subscription Tiers**: Free, Starter, Professional, and Enterprise plans with feature restrictions
- **Call Logs**: Comprehensive call history with transcripts and summaries
- **Real-time Dashboard**: Live updates and streaming data
- **Dark Mode Support**: Full dark theme support
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile

## 📋 Tech Stack

- **Frontend**: React 18 + TypeScript
- **Styling**: Tailwind CSS
- **State Management**: Zustand
- **Routing**: React Router v6
- **Build Tool**: Vite
- **Testing**: Vitest + React Testing Library
- **Package Manager**: bun (or npm/yarn)

## 🏗️ Project Structure

```
src/
├── components/          # Reusable React components
│   ├── Layout.tsx      # Main layout wrapper
│   ├── Sidebar.tsx     # Navigation sidebar
│   └── Topbar.tsx      # Top navigation bar
├── pages/              # Page components
│   ├── Dashboard.tsx
│   ├── Agents.tsx
│   ├── Integrations.tsx
│   ├── Settings.tsx
│   └── ...
├── services/           # API service layer
│   └── api.ts          # Mock API endpoints
├── store/              # Global state management
│   └── appStore.ts    # Zustand store
├── types/              # TypeScript type definitions
│   └── index.ts        # All app types
├── utils/              # Utility functions
│   ├── formatting.ts   # Format utility functions
│   └── subscriptionUtils.ts
├── constants/          # Constants and configuration
│   ├── integrations.ts # Integration configs
│   └── mockData.ts     # Mock data for demo
├── test/               # Test files
│   └── setup.ts        # Test setup
└── App.tsx             # Main app component
```

## 🚀 Quick Start

### Prerequisites
- Node.js 16+
- npm, yarn, or bun

### Installation

```bash
# Navigate to project
cd vehana-ai-agent-dashboard

# Install dependencies
npm install
# or
bun install

# Start development server
npm run dev
# or
bun dev
```

The app will open at `http://localhost:3000`

## 📦 Available Scripts

```bash
# Development
npm run dev              # Start dev server

# Build
npm run build            # Build for production
npm run preview          # Preview production build

# Testing
npm run test             # Run tests
npm run test:ui          # Run tests with UI
npm run test:coverage    # Generate coverage report

# Code Quality
npm run lint             # Run ESLint
npm run type-check       # Run TypeScript type checking
```

## 🎨 Design System

### Colors
- Primary: `#1a5bc4` (Blue)
- Success: `#16a34a` (Green)
- Warning: `#b45309` (Amber)
- Danger: `#b91c1c` (Red)

### Typography
- Font: Segoe UI, System UI
- Base Font Size: 14px

### Spacing
- xs: 2px, sm: 4px, md: 8px, lg: 12px, xl: 16px

## 🔐 Authentication & Subscription

The app includes built-in subscription tier management:

### Subscription Tiers

| Feature | Free | Starter | Professional | Enterprise |
|---------|------|---------|---|---|
| Agents | 3 | 10 | 50 | Unlimited |
| Campaigns | ❌ | 5 | 50 | Unlimited |
| Phone Numbers | ❌ | 2 | 10 | Unlimited |
| Knowledge Base | 3 | 20 | 100 | Unlimited |
| Integrations | ❌ | 2 | 10 | Unlimited |
| API Access | ❌ | ✅ | ✅ | ✅ |
| Webhooks | ❌ | 5 | 50 | Unlimited |

### Module Access

The `canAccessModule()` function in Zustand store checks if a feature is available for the current subscription tier.

```typescript
const { canAccessModule } = useAppStore();

if (canAccessModule('campaigns')) {
  // Show campaigns feature
}
```

## 🤖 Creating Agents

Agents can be created with:
- Name and description
- System prompt (instructions for AI behavior)
- Opening message (first message to caller)
- AI model selection (GPT-4, Claude, etc.)
- Language support
- Temperature and token limits
- Integration assignments

## 🔌 Integration Configuration

### Supported Integrations
1. **REST API** - Direct API integration
2. **Webhooks** - Event-based real-time updates
3. **Email** - SendGrid integration
4. **SMS** - Twilio SMS
5. **WhatsApp** - WhatsApp Business API
6. **Telegram** - Telegram Bot
7. **Slack** - Slack notifications
8. **Microsoft Teams** - Teams integration

### Adding New Integration

1. Add integration config to `src/constants/integrations.ts`:
```typescript
yourIntegration: {
  id: 'your-integration',
  type: 'api',
  name: 'Your Integration',
  status: 'disconnected',
  config: { /* config */ },
  icon: '🔌',
  bgColor: 'bg-blue-100',
}
```

2. Update integration service in `src/services/api.ts`
3. Add UI component for configuration

## 📊 Mock Data

The app comes with comprehensive mock data for demo purposes:
- 3 sample agents with realistic metrics
- 6 call logs with transcripts and summaries
- 4 campaigns at various stages
- 4 phone numbers across different regions
- Pre-configured integrations

Toggle between real API and mock data in `src/services/api.ts`.

## 🧪 Testing

### Running Tests

```bash
# Run all tests
npm run test

# Run with UI
npm run test:ui

# Generate coverage
npm run test:coverage
```

### Test Structure

```typescript
// Example test
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import Dashboard from '@pages/Dashboard';

describe('Dashboard', () => {
  it('should render welcome message', () => {
    render(<Dashboard />);
    expect(screen.getByText(/Welcome back/i)).toBeInTheDocument();
  });
});
```

## 🌓 Dark Mode

Toggle dark mode via the theme button in the topbar. Theme preference is stored in Zustand store.

```typescript
const { themeMode, toggleTheme } = useAppStore();
```

## 🛠️ Customization

### Adding New Pages

1. Create page file in `src/pages/YourPage.tsx`
2. Add route in `src/App.tsx`
3. Add navigation item in `src/constants/integrations.ts`

### Modifying Styles

All styles use Tailwind CSS classes. Global styles in `src/index.css`.

### Configuration

Environment variables in `.env`:
```
VITE_API_BASE_URL=http://localhost:8000/api
VITE_APP_NAME=Vehana AI Agent Dashboard
VITE_ENVIRONMENT=development
```

## 📱 Responsive Design

Built with mobile-first approach:
- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

## 🔄 State Management

Global state using Zustand:
```typescript
import { useAppStore } from '@store/appStore';

function MyComponent() {
  const { user, agents, setSelectedAgent } = useAppStore();
  
  return (
    // component JSX
  );
}
```

## 📈 Performance

- Code splitting with React.lazy()
- Image optimization
- CSS minification
- Tree shaking of unused code

## 🤝 Contributing

1. Create feature branch
2. Make changes
3. Run tests: `npm run test`
4. Run linter: `npm run lint`
5. Commit with clear messages
6. Push and create PR

## 📄 License

MIT License

## 🆘 Support

For issues, questions, or feature requests:
- Create an issue on GitHub
- Check existing documentation
- Contact support@vehana.ai

## 🔮 Future Roadmap

- [ ] Real backend API integration
- [ ] Advanced analytics with charts
- [ ] Custom agent templates
- [ ] Multi-language support
- [ ] Advanced permission system
- [ ] API documentation dashboard
- [ ] Call recording playback
- [ ] AI model fine-tuning interface
- [ ] Automated transcription
- [ ] Real-time call transfer

---

**Built with ❤️ by the Vehana Team**

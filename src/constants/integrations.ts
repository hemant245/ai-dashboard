import { Integration, FeatureConfig, ModuleFeature, SubscriptionTier } from '@types';

// Integration Types with Icons and Metadata
export const INTEGRATION_CONFIGS: Record<string, Integration & { icon: string; bgColor: string }> = {
  api: {
    id: 'api',
    type: 'api',
    name: 'REST API',
    description: 'Direct API integration for custom applications',
    status: 'connected',
    agentIds: [],
    isActive: true,
    config: {
      baseUrl: 'https://api.vehana.ai/v1',
      version: '1.0',
      rateLimit: 1000,
    },
    icon: '🔌',
    bgColor: 'bg-blue-100',
  },
  webhook: {
    id: 'webhook',
    type: 'webhook',
    name: 'Webhooks',
    description: 'Real-time event notifications via webhooks',
    status: 'connected',
    agentIds: [],
    isActive: true,
    config: {
      events: ['call.started', 'call.completed', 'agent.created'],
    },
    icon: '🔔',
    bgColor: 'bg-purple-100',
  },
  email: {
    id: 'email',
    type: 'email',
    name: 'Email',
    description: 'Send calls and notifications via email',
    status: 'disconnected',
    agentIds: [],
    isActive: false,
    config: {
      provider: 'sendgrid',
      from: 'noreply@vehana.ai',
    },
    icon: '📧',
    bgColor: 'bg-red-100',
  },
  sms: {
    id: 'sms',
    type: 'sms',
    name: 'SMS',
    description: 'Send SMS notifications to users',
    status: 'disconnected',
    agentIds: [],
    isActive: false,
    config: {
      provider: 'twilio',
    },
    icon: '💬',
    bgColor: 'bg-green-100',
  },
  whatsapp: {
    id: 'whatsapp',
    type: 'whatsapp',
    name: 'WhatsApp',
    description: 'Integrate with WhatsApp Business API',
    status: 'disconnected',
    agentIds: [],
    isActive: false,
    config: {
      provider: 'twilio',
      businessAccountId: '',
    },
    icon: '💬',
    bgColor: 'bg-green-100',
  },
  telegram: {
    id: 'telegram',
    type: 'telegram',
    name: 'Telegram',
    description: 'Send notifications via Telegram Bot',
    status: 'disconnected',
    agentIds: [],
    isActive: false,
    config: {
      botToken: '',
    },
    icon: '✈️',
    bgColor: 'bg-cyan-100',
  },
  slack: {
    id: 'slack',
    type: 'slack',
    name: 'Slack',
    description: 'Sync conversations and notifications with Slack',
    status: 'disconnected',
    agentIds: [],
    isActive: false,
    config: {
      webhookUrl: '',
      channelId: '',
    },
    icon: '🎯',
    bgColor: 'bg-yellow-100',
  },
  teams: {
    id: 'teams',
    type: 'teams',
    name: 'Microsoft Teams',
    description: 'Integrate with Microsoft Teams',
    status: 'disconnected',
    agentIds: [],
    isActive: false,
    config: {
      webhookUrl: '',
    },
    icon: '👥',
    bgColor: 'bg-indigo-100',
  },
};

// Feature Configuration - Subscription-based
export const FEATURE_CONFIGS: Record<ModuleFeature, FeatureConfig> = {
  agents: {
    module: 'agents',
    freeAllowed: true,
    starterAllowed: true,
    professionalAllowed: true,
    enterpriseAllowed: true,
    limits: { free: 3, starter: 10, professional: 50, enterprise: -1 },
  },
  campaigns: {
    module: 'campaigns',
    freeAllowed: false,
    starterAllowed: true,
    professionalAllowed: true,
    enterpriseAllowed: true,
    limits: { starter: 5, professional: 50, enterprise: -1 },
  },
  phone_numbers: {
    module: 'phone_numbers',
    freeAllowed: false,
    starterAllowed: true,
    professionalAllowed: true,
    enterpriseAllowed: true,
    limits: { starter: 2, professional: 10, enterprise: -1 },
  },
  knowledge_base: {
    module: 'knowledge_base',
    freeAllowed: true,
    starterAllowed: true,
    professionalAllowed: true,
    enterpriseAllowed: true,
    limits: { free: 3, starter: 20, professional: 100, enterprise: -1 },
  },
  analytics: {
    module: 'analytics',
    freeAllowed: true,
    starterAllowed: true,
    professionalAllowed: true,
    enterpriseAllowed: true,
  },
  integrations: {
    module: 'integrations',
    freeAllowed: false,
    starterAllowed: true,
    professionalAllowed: true,
    enterpriseAllowed: true,
    limits: { starter: 2, professional: 10, enterprise: -1 },
  },
  api_access: {
    module: 'api_access',
    freeAllowed: false,
    starterAllowed: true,
    professionalAllowed: true,
    enterpriseAllowed: true,
  },
  webhooks: {
    module: 'webhooks',
    freeAllowed: false,
    starterAllowed: true,
    professionalAllowed: true,
    enterpriseAllowed: true,
    limits: { starter: 5, professional: 50, enterprise: -1 },
  },
};

// Subscription Plans
export const SUBSCRIPTION_PLANS: Record<SubscriptionTier, { name: string; price: number; description: string }> = {
  free: {
    name: 'Free',
    price: 0,
    description: 'Perfect for testing and learning',
  },
  starter: {
    name: 'Starter',
    price: 99,
    description: 'Great for small teams',
  },
  professional: {
    name: 'Professional',
    price: 299,
    description: 'For growing businesses',
  },
  enterprise: {
    name: 'Enterprise',
    price: 0,
    description: 'Custom pricing for large organizations',
  },
};

// Agent Models Available
export const AI_MODELS = [
  { id: 'gpt-4', name: 'GPT-4', provider: 'OpenAI', description: 'Most capable model' },
  { id: 'gpt-3.5-turbo', name: 'GPT-3.5 Turbo', provider: 'OpenAI', description: 'Fast and cost-effective' },
  { id: 'claude-3-opus', name: 'Claude 3 Opus', provider: 'Anthropic', description: 'Highly intelligent' },
  { id: 'claude-3-sonnet', name: 'Claude 3 Sonnet', provider: 'Anthropic', description: 'Balanced' },
];

// Supported Languages
export const LANGUAGES = [
  { code: 'en', name: 'English' },
  { code: 'es', name: 'Spanish' },
  { code: 'fr', name: 'French' },
  { code: 'de', name: 'German' },
  { code: 'hi', name: 'Hindi' },
  { code: 'pt', name: 'Portuguese' },
  { code: 'zh', name: 'Chinese' },
  { code: 'ja', name: 'Japanese' },
  { code: 'ko', name: 'Korean' },
  { code: 'ru', name: 'Russian' },
];

// Call Statuses with Colors
export const CALL_STATUS_COLORS: Record<string, string> = {
  completed: 'bg-green-100 text-green-800',
  missed: 'bg-red-100 text-red-800',
  failed: 'bg-red-100 text-red-800',
  'in-progress': 'bg-yellow-100 text-yellow-800',
};

// Agent Status Colors
export const AGENT_STATUS_COLORS: Record<string, string> = {
  active: 'bg-green-100 text-green-800',
  inactive: 'bg-gray-100 text-gray-800',
  paused: 'bg-yellow-100 text-yellow-800',
  training: 'bg-blue-100 text-blue-800',
};

// Mock Navigation Items
export const MAIN_NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: '📊', badge: null },
  { id: 'agents', label: 'My Agents', icon: '🤖', badge: 3 },
  { id: 'campaigns', label: 'Campaigns', icon: '📢', badge: null },
  { id: 'phone-numbers', label: 'Phone Numbers', icon: '☎️', badge: null },
  { id: 'call-logs', label: 'Call Logs', icon: '📞', badge: null },
  { id: 'knowledge-base', label: 'Knowledge Base', icon: '📚', badge: null },
  { id: 'analytics', label: 'Analytics', icon: '📈', badge: null },
  { id: 'integrations', label: 'Integrations', icon: '🔗', badge: null },
];

export const SETTINGS_NAV_ITEMS = [
  { id: 'general', label: 'General', icon: '⚙️' },
  { id: 'billing', label: 'Billing', icon: '💳' },
  { id: 'api', label: 'API Keys', icon: '🔑' },
  { id: 'webhooks', label: 'Webhooks', icon: '🔔' },
  { id: 'team', label: 'Team Members', icon: '👥' },
];

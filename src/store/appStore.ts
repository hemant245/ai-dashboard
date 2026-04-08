/**
 * Global Store using Zustand
 * Manages app state for agents, user preferences, authentication, etc.
 */

import { create } from 'zustand';
import { Agent, User, SubscriptionTier, ModuleFeature } from '@types';
import { MOCK_AGENTS } from '@constants/mockData';

interface AppStore {
  // User & Auth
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
  setAuthenticated: (authenticated: boolean) => void;
  setSubscriptionTier: (tier: SubscriptionTier) => void;
  setEnabledModules: (modules: ModuleFeature[]) => void;
  toggleSidebar: () => void;
  setCurrentPage: (page: string) => void;
  toggleTheme: () => void;
  setAgents: (agents: Agent[]) => void;
  addAgent: (agent: Agent) => void;
  updateAgent: (agent: Agent) => void;
  deleteAgent: (agentId: string) => void;
  setSelectedAgent: (agent: Agent | null) => void;
  canAccessModule: (module: ModuleFeature) => boolean;
  checkModuleLimit: (module: ModuleFeature) => { allowed: boolean; current: number; limit: number | null };
}

export const useAppStore = create<AppStore>((set, get) => ({
  // Initial State
  user: {
    id: 'user-1',
    email: 'demo@vehana.ai',
    name: 'Demo User',
    avatar: 'https://i.pravatar.cc/150?u=demo@vehana.ai',
    subscriptionTier: 'professional',
    enabledModules: [
      'agents',
      'campaigns',
      'phone_numbers',
      'knowledge_base',
      'analytics',
      'integrations',
      'api_access',
      'webhooks',
    ],
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date(),
  },
  isAuthenticated: true,
  subscriptionTier: 'professional',
  enabledModules: [
    'agents',
    'campaigns',
    'phone_numbers',
    'knowledge_base',
    'analytics',
    'integrations',
    'api_access',
    'webhooks',
  ],
  sidebarOpen: true,
  currentPage: 'dashboard',
  themeMode: 'light',
  agents: MOCK_AGENTS,
  selectedAgent: null,

  // Actions
  setUser: (user) => set({ user }),
  setAuthenticated: (isAuthenticated) => set({ isAuthenticated }),
  setSubscriptionTier: (tier) => set({ subscriptionTier: tier }),
  setEnabledModules: (modules) => set({ enabledModules: modules }),
  toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
  setCurrentPage: (page) => set({ currentPage: page }),
  toggleTheme: () => set((state) => ({ themeMode: state.themeMode === 'light' ? 'dark' : 'light' })),
  setAgents: (agents) => set({ agents }),

  addAgent: (agent) =>
    set((state) => ({
      agents: [...state.agents, agent],
    })),

  updateAgent: (updatedAgent) =>
    set((state) => ({
      agents: state.agents.map((agent) => (agent.id === updatedAgent.id ? updatedAgent : agent)),
      selectedAgent: state.selectedAgent?.id === updatedAgent.id ? updatedAgent : state.selectedAgent,
    })),

  deleteAgent: (agentId) =>
    set((state) => ({
      agents: state.agents.filter((agent) => agent.id !== agentId),
      selectedAgent: state.selectedAgent?.id === agentId ? null : state.selectedAgent,
    })),

  setSelectedAgent: (agent) => set({ selectedAgent: agent }),

  canAccessModule: (module: ModuleFeature) => {
    const state = get();
    return state.enabledModules.includes(module);
  },

  checkModuleLimit: (module: ModuleFeature) => {
    const state = get();
    const tier = state.subscriptionTier;

    // Define limits per tier
    const limits: Record<ModuleFeature, Record<SubscriptionTier, number | null>> = {
      agents: { free: 3, starter: 10, professional: 50, enterprise: -1 },
      campaigns: { free: 0, starter: 5, professional: 50, enterprise: -1 },
      phone_numbers: { free: 0, starter: 2, professional: 10, enterprise: -1 },
      knowledge_base: { free: 3, starter: 20, professional: 100, enterprise: -1 },
      analytics: { free: 0, starter: 0, professional: 0, enterprise: -1 },
      integrations: { free: 0, starter: 2, professional: 10, enterprise: -1 },
      api_access: { free: 0, starter: 0, professional: 0, enterprise: -1 },
      webhooks: { free: 0, starter: 5, professional: 50, enterprise: -1 },
    };

    const limit = limits[module]?.[tier] ?? null;
    let current = 0;

    // Count current usage
    if (module === 'agents') {
      current = state.agents.length;
    }

    const allowed = limit === -1 || (limit !== null && current < limit);
    return { allowed, current, limit };
  },
}));

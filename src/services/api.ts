/**
 * API Service - Mock Backend Calls
 * In production, this would connect to a real backend API
 */

import { Agent, Campaign, PhoneNumber, CallLog, KnowledgeBase, Integration } from '@types/index';
import { MOCK_AGENTS, MOCK_CALL_LOGS, MOCK_CAMPAIGNS, MOCK_PHONE_NUMBERS, MOCK_KNOWLEDGE_BASES } from '@constants/mockData';
import { INTEGRATION_CONFIGS } from '@constants/integrations';

// Simulated API delay
const API_DELAY = 500;

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

// ============ AGENTS ============

export const agentService = {
  async getAll(): Promise<Agent[]> {
    await delay(API_DELAY);
    return MOCK_AGENTS;
  },

  async getById(id: string): Promise<Agent | null> {
    await delay(API_DELAY);
    return MOCK_AGENTS.find((agent) => agent.id === id) || null;
  },

  async create(agent: Omit<Agent, 'id' | 'createdAt' | 'updatedAt'>): Promise<Agent> {
    await delay(API_DELAY);
    const newAgent: Agent = {
      ...agent,
      id: `agent-${Date.now()}`,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    return newAgent;
  },

  async update(id: string, updates: Partial<Agent>): Promise<Agent | null> {
    await delay(API_DELAY);
    const agent = MOCK_AGENTS.find((a) => a.id === id);
    if (!agent) return null;
    return { ...agent, ...updates, updatedAt: new Date() };
  },

  async delete(id: string): Promise<boolean> {
    await delay(API_DELAY);
    const index = MOCK_AGENTS.findIndex((a) => a.id === id);
    if (index === -1) return false;
    MOCK_AGENTS.splice(index, 1);
    return true;
  },
};

// ============ CAMPAIGNS ============

export const campaignService = {
  async getAll(): Promise<Campaign[]> {
    await delay(API_DELAY);
    return MOCK_CAMPAIGNS;
  },

  async getById(id: string): Promise<Campaign | null> {
    await delay(API_DELAY);
    return MOCK_CAMPAIGNS.find((campaign) => campaign.id === id) || null;
  },

  async create(campaign: Omit<Campaign, 'id' | 'createdAt' | 'updatedAt'>): Promise<Campaign> {
    await delay(API_DELAY);
    const newCampaign: Campaign = {
      ...campaign,
      id: `campaign-${Date.now()}`,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    return newCampaign;
  },

  async update(id: string, updates: Partial<Campaign>): Promise<Campaign | null> {
    await delay(API_DELAY);
    const campaign = MOCK_CAMPAIGNS.find((c) => c.id === id);
    if (!campaign) return null;
    return { ...campaign, ...updates, updatedAt: new Date() };
  },

  async delete(id: string): Promise<boolean> {
    await delay(API_DELAY);
    const index = MOCK_CAMPAIGNS.findIndex((c) => c.id === id);
    if (index === -1) return false;
    MOCK_CAMPAIGNS.splice(index, 1);
    return true;
  },
};

// ============ PHONE NUMBERS ============

export const phoneNumberService = {
  async getAll(): Promise<PhoneNumber[]> {
    await delay(API_DELAY);
    return MOCK_PHONE_NUMBERS;
  },

  async getById(id: string): Promise<PhoneNumber | null> {
    await delay(API_DELAY);
    return MOCK_PHONE_NUMBERS.find((phone) => phone.id === id) || null;
  },

  async buyNumber(country: string, region: string): Promise<PhoneNumber> {
    await delay(API_DELAY);
    const newNumber: PhoneNumber = {
      id: `phone-${Date.now()}`,
      number: `+${Math.floor(Math.random() * 9000000000) + 1000000000}`,
      country,
      region,
      type: 'local',
      agentIds: [],
      status: 'active',
      monthlyRate: 99,
      createdAt: new Date(),
    };
    return newNumber;
  },

  async update(id: string, updates: Partial<PhoneNumber>): Promise<PhoneNumber | null> {
    await delay(API_DELAY);
    const phone = MOCK_PHONE_NUMBERS.find((p) => p.id === id);
    if (!phone) return null;
    return { ...phone, ...updates };
  },

  async delete(id: string): Promise<boolean> {
    await delay(API_DELAY);
    const index = MOCK_PHONE_NUMBERS.findIndex((p) => p.id === id);
    if (index === -1) return false;
    MOCK_PHONE_NUMBERS.splice(index, 1);
    return true;
  },
};

// ============ CALL LOGS ============

export const callLogService = {
  async getAll(): Promise<CallLog[]> {
    await delay(API_DELAY);
    return MOCK_CALL_LOGS;
  },

  async getByAgentId(agentId: string): Promise<CallLog[]> {
    await delay(API_DELAY);
    return MOCK_CALL_LOGS.filter((log) => log.agentId === agentId);
  },

  async getById(id: string): Promise<CallLog | null> {
    await delay(API_DELAY);
    return MOCK_CALL_LOGS.find((log) => log.id === id) || null;
  },
};

// ============ KNOWLEDGE BASE ============

export const knowledgeBaseService = {
  async getAll(): Promise<KnowledgeBase[]> {
    await delay(API_DELAY);
    return MOCK_KNOWLEDGE_BASES;
  },

  async getById(id: string): Promise<KnowledgeBase | null> {
    await delay(API_DELAY);
    return MOCK_KNOWLEDGE_BASES.find((kb) => kb.id === id) || null;
  },

  async upload(
    file: File,
    displayName: string,
    agentIds: string[],
  ): Promise<KnowledgeBase> {
    await delay(API_DELAY * 2); // Simulate upload time
    const newKB: KnowledgeBase = {
      id: `kb-${Date.now()}`,
      name: displayName || file.name,
      description: '',
      fileName: file.name,
      fileUrl: URL.createObjectURL(file),
      fileType: file.type,
      fileSize: file.size,
      agentIds,
      uploadedAt: new Date(),
      updatedAt: new Date(),
      chunks: Math.ceil(file.size / 1000), // Rough estimate
      indexedAt: new Date(),
    };
    return newKB;
  },

  async delete(id: string): Promise<boolean> {
    await delay(API_DELAY);
    const index = MOCK_KNOWLEDGE_BASES.findIndex((kb) => kb.id === id);
    if (index === -1) return false;
    MOCK_KNOWLEDGE_BASES.splice(index, 1);
    return true;
  },
};

// ============ INTEGRATIONS ============

export const integrationService = {
  async getAll(): Promise<Integration[]> {
    await delay(API_DELAY);
    return Object.values(INTEGRATION_CONFIGS);
  },

  async getById(id: string): Promise<Integration | null> {
    await delay(API_DELAY);
    return INTEGRATION_CONFIGS[id as keyof typeof INTEGRATION_CONFIGS] || null;
  },

  async connect(integrationId: string, config: Record<string, any>): Promise<Integration> {
    await delay(API_DELAY * 1.5); // Simulate auth time
    const integration = INTEGRATION_CONFIGS[integrationId as keyof typeof INTEGRATION_CONFIGS];
    if (!integration) throw new Error('Integration not found');

    return {
      ...integration,
      status: 'connected',
      isActive: true,
      config: { ...integration.config, ...config },
      connectedAt: new Date(),
    };
  },

  async disconnect(integrationId: string): Promise<Integration> {
    await delay(API_DELAY);
    const integration = INTEGRATION_CONFIGS[integrationId as keyof typeof INTEGRATION_CONFIGS];
    if (!integration) throw new Error('Integration not found');

    return {
      ...integration,
      status: 'disconnected',
      isActive: false,
    };
  },

  async testConnection(integrationId: string): Promise<boolean> {
    await delay(API_DELAY);
    // Mock: 80% success rate
    return Math.random() > 0.2;
  },
};

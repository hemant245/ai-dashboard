/**
 * Core Type Definitions for Vehana AI Agent Dashboard
 */

export type AgentStatus = 'active' | 'inactive' | 'paused' | 'training';
export type CallStatus = 'completed' | 'missed' | 'failed' | 'in-progress';
export type IntegrationType = 'api' | 'webhook' | 'email' | 'sms' | 'whatsapp' | 'telegram' | 'slack' | 'teams';
export type SubscriptionTier = 'free' | 'starter' | 'professional' | 'enterprise';
export type ModuleFeature = 'agents' | 'campaigns' | 'phone_numbers' | 'knowledge_base' | 'analytics' | 'integrations' | 'api_access' | 'webhooks';

export interface Agent {
  id: string;
  name: string;
  description: string;
  status: AgentStatus;
  systemPrompt: string;
  openingMessage: string;
  model: string;
  temperature: number;
  maxTokens: number;
  language: string;
  integrations: IntegrationType[];
  phoneNumbers: string[];
  knowledgeBaseIds: string[];
  createdAt: Date;
  updatedAt: Date;
  callsHandled: number;
  succeededCallsCount: number;
  failedCallsCount: number;
  averageCallDuration: number;
  icon?: string;
  color?: string;
}

export interface Campaign {
  id: string;
  name: string;
  agentId: string;
  phoneNumberId: string;
  status: 'draft' | 'scheduled' | 'running' | 'completed' | 'paused';
  contactCount: number;
  completedCalls: number;
  successRate: number;
  startDate: Date;
  endDate?: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface PhoneNumber {
  id: string;
  number: string;
  country: string;
  region: string;
  type: 'local' | 'toll-free' | 'mobile';
  agentIds: string[];
  status: 'active' | 'inactive' | 'pending';
  monthlyRate: number;
  createdAt: Date;
}

export interface CallLog {
  id: string;
  agentId: string;
  callerNumber: string;
  receiverNumber: string;
  status: CallStatus;
  duration: number;
  startTime: Date;
  endTime?: Date;
  transcript: string;
  recordingUrl?: string;
  aiSummary: string;
  satisfactionScore?: number;
  campaignId?: string;
}

export interface KnowledgeBases {
  id: string;
  name: string;
  description: string;
  fileName: string;
  fileUrl: string;
  fileType: string;
  fileSize: number;
  agentIds: string[];
  uploadedAt: Date;
  updatedAt: Date;
  chunks: number;
  indexedAt: Date;
}

export interface Integration {
  id: string;
  type: IntegrationType;
  name: string;
  description: string;
  status: 'connected' | 'disconnected' | 'pending' | 'error';
  apiKey?: string;
  config: Record<string, any>;
  agentIds: string[];
  connectedAt?: Date;
  webhookUrl?: string;
  isActive: boolean;
}

export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  subscriptionTier: SubscriptionTier;
  enabledModules: ModuleFeature[];
  createdAt: Date;
  updatedAt: Date;
}

export interface Analytics {
  totalCalls: number;
  totalDuration: number;
  averageCallDuration: number;
  successRate: number;
  failureRate: number;
  lastUpdated: Date;
  dailyMetrics: DailyMetric[];
  topAgents: AgentMetric[];
}

export interface DailyMetric {
  date: Date;
  callsCount: number;
  successCount: number;
  failureCount: number;
  averageDuration: number;
}

export interface AgentMetric {
  agentId: string;
  agentName: string;
  callsCount: number;
  successRate: number;
  averageDuration: number;
}

export interface FeatureConfig {
  module: ModuleFeature;
  freeAllowed: boolean;
  starterAllowed: boolean;
  professionalAllowed: boolean;
  enterpriseAllowed: boolean;
  limits?: {
    free?: number;
    starter?: number;
    professional?: number;
    enterprise?: number;
  };
}

export interface DashboardStats {
  totalAgents: number;
  activeAgents: number;
  totalCalls: number;
  completedCalls: number;
  averageCallDuration: number;
  callSuccessRate: number;
  totalPhoneNumbers: number;
  activeIntegrations: number;
}

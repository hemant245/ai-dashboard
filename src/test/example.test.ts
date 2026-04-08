import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import Dashboard from '@pages/Dashboard';

/**
 * Sample test suite for the Dashboard component
 * Demonstrates testing patterns used in this project
 */

describe('Dashboard Component', () => {
  // Helper to render with router
  const renderWithRouter = (component: React.ReactElement) =>
    render(<BrowserRouter>{component}</BrowserRouter>);

  it('should render dashboard heading', () => {
    renderWithRouter(<Dashboard />);
    expect(screen.getByText(/Latest Calls/i)).toBeInTheDocument();
  });

  it('should display stat cards', () => {
    renderWithRouter(<Dashboard />);
    
    expect(screen.getByText(/Total Agents/i)).toBeInTheDocument();
    expect(screen.getByText(/Total Calls/i)).toBeInTheDocument();
    expect(screen.getByText(/Avg Call Duration/i)).toBeInTheDocument();
    expect(screen.getByText(/Active Integrations/i)).toBeInTheDocument();
  });

  it('should display quick action buttons', () => {
    renderWithRouter(<Dashboard />);
    
    expect(screen.getByText(/Create New Agent/i)).toBeInTheDocument();
    expect(screen.getByText(/View Call Logs/i)).toBeInTheDocument();
  });

  it('should show top agents section', () => {
    renderWithRouter(<Dashboard />);
    expect(screen.getByText(/Top Agents/i)).toBeInTheDocument();
  });

  it('should render welcome message with user name', () => {
    renderWithRouter(<Dashboard />);
    expect(screen.getByText(/Welcome back/i)).toBeInTheDocument();
  });
});

/**
 * Integration test showing how to test state interactions
 */
describe('Dashboard with Store Integration', () => {
  it('should access user info from store', () => {
    const { useAppStore } = require('@store/appStore');
    const { user } = useAppStore.getState();
    
    expect(user).toBeDefined();
    expect(user?.email).toBe('demo@vehana.ai');
  });

  it('should check subscription tier', () => {
    const { useAppStore } = require('@store/appStore');
    const { subscriptionTier, canAccessModule } = useAppStore.getState();
    
    expect(subscriptionTier).toBe('professional');
    expect(canAccessModule('agents')).toBe(true);
    expect(canAccessModule('campaigns')).toBe(true);
  });
});

/**
 * Example utility function tests
 */
describe('Utility Functions', () => {
  it('should format duration correctly', () => {
    const { formatDuration } = require('@utils/formatting');
    
    expect(formatDuration(45)).toBe('45s');
    expect(formatDuration(125)).toBe('2m 5s');
    expect(formatDuration(3661)).toBe('61m 1s');
  });

  it('should format phone numbers', () => {
    const { formatPhoneNumber } = require('@utils/formatting');
    
    const formatted = formatPhoneNumber('+919876543210');
    expect(formatted).toContain('+91');
    expect(formatted).toContain('9876543210');
  });

  it('should truncate text', () => {
    const { truncate } = require('@utils/formatting');
    
    const text = 'This is a very long text that should be truncated';
    const truncated = truncate(text, 20);
    
    expect(truncated).toHaveLength(23); // 20 + "..."
    expect(truncated).toEndWith('...');
  });

  it('should format file size', () => {
    const { formatFileSize } = require('@utils/formatting');
    
    expect(formatFileSize(1024)).toBe('1 KB');
    expect(formatFileSize(1048576)).toBe('1 MB');
    expect(formatFileSize(0)).toBe('0 Bytes');
  });
});

/**
 * Subscription utility tests
 */
describe('Subscription Utilities', () => {
  it('should check module availability', () => {
    const { isModuleAvailable } = require('@utils/subscriptionUtils');
    
    expect(isModuleAvailable('agents', 'free')).toBe(true);
    expect(isModuleAvailable('campaigns', 'free')).toBe(false);
    expect(isModuleAvailable('campaigns', 'professional')).toBe(true);
  });

  it('should get module limits', () => {
    const { getModuleLimit } = require('@utils/subscriptionUtils');
    
    expect(getModuleLimit('agents', 'free')).toBe(3);
    expect(getModuleLimit('agents', 'professional')).toBe(50);
    expect(getModuleLimit('agents', 'enterprise')).toBe(-1); // Unlimited
  });

  it('should suggest upgrade tier', () => {
    const { getUpgradeSuggestion } = require('@utils/subscriptionUtils');
    
    const suggestion = getUpgradeSuggestion('campaigns', 'free');
    expect(suggestion).toBe('starter');
  });
});

/**
 * API Service tests (with mock data)
 */
describe('Agent Service', () => {
  it('should fetch all agents', async () => {
    const { agentService } = require('@services/api');
    
    const agents = await agentService.getAll();
    expect(agents).toBeDefined();
    expect(Array.isArray(agents)).toBe(true);
    expect(agents.length).toBeGreaterThan(0);
  });

  it('should get agent by ID', async () => {
    const { agentService } = require('@services/api');
    
    const agent = await agentService.getById('agent-1');
    expect(agent).toBeDefined();
    expect(agent?.id).toBe('agent-1');
    expect(agent?.name).toBe('Customer Support Bot');
  });

  it('should return null for non-existent agent', async () => {
    const { agentService } = require('@services/api');
    
    const agent = await agentService.getById('non-existent-id');
    expect(agent).toBeNull();
  });
});

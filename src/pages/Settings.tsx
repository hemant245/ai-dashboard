import React, { useState } from 'react';
import { useAppStore } from '@store/appStore';
import { SUBSCRIPTION_PLANS, FEATURE_CONFIGS } from '@constants/integrations';
import { ModuleFeature } from '@types';

function Settings() {
  const { user, subscriptionTier, toggleTheme, themeMode, setEnabledModules, enabledModules } = useAppStore();
  const [activeTab, setActiveTab] = useState<'general' | 'billing' | 'api' | 'webhooks' | 'team' | 'features'>('general');

  return (
    <div className="p-8 max-w-6xl">
      <h2 className="text-2xl font-bold text-gray-900 mb-8">Settings</h2>

      <div className="flex gap-8">
        {/* Sidebar tabs */}
        <div className="w-48">
          <div className="space-y-2">
            {[
              { id: 'general' as const, label: 'General', icon: '⚙️' },
              { id: 'features' as const, label: 'Features', icon: '⭐' },
              { id: 'billing' as const, label: 'Billing', icon: '💳' },
              { id: 'api' as const, label: 'API Keys', icon: '🔑' },
              { id: 'webhooks' as const, label: 'Webhooks', icon: '🔔' },
              { id: 'team' as const, label: 'Team', icon: '👥' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full text-left px-4 py-3 rounded-lg transition-colors flex items-center gap-2 font-medium ${
                  activeTab === tab.id
                    ? 'bg-blue-100 text-blue-700'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                <span className="text-lg">{tab.icon}</span>
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="flex-1">
          {activeTab === 'general' && <GeneralSettings user={user} themeMode={themeMode} toggleTheme={toggleTheme} />}
          {activeTab === 'features' && <FeaturesSettings enabledModules={enabledModules} setEnabledModules={setEnabledModules} />}
          {activeTab === 'billing' && <BillingSettings tier={subscriptionTier} />}
          {activeTab === 'api' && <APISettings />}
          {activeTab === 'webhooks' && <WebhooksSettings />}
          {activeTab === 'team' && <TeamSettings />}
        </div>
      </div>
    </div>
  );
}

function GeneralSettings({
  user,
  themeMode,
  toggleTheme,
}: {
  user: any;
  themeMode: string;
  toggleTheme: () => void;
}) {
  return (
    <div className="space-y-8">
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Profile Information</h3>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
            <input
              type="email"
              value={user?.email}
              disabled
              className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-50"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Name</label>
            <input
              type="text"
              value={user?.name}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Preferences</h3>
        <div className="flex items-center justify-between">
          <div>
            <p className="font-medium text-gray-900">Dark Mode</p>
            <p className="text-sm text-gray-600">Toggle dark theme</p>
          </div>
          <button
            onClick={toggleTheme}
            className={`relative inline-flex h-8 w-14 items-center rounded-full transition-colors ${
              themeMode === 'dark' ? 'bg-blue-600' : 'bg-gray-300'
            }`}
          >
            <span
              className={`inline-block h-6 w-6 transform rounded-full bg-white transition-transform ${
                themeMode === 'dark' ? 'translate-x-7' : 'translate-x-1'
              }`}
            />
          </button>
        </div>
      </div>
    </div>
  );
}

function BillingSettings({ tier }: { tier: string }) {
  const plan = SUBSCRIPTION_PLANS[tier as keyof typeof SUBSCRIPTION_PLANS];

  return (
    <div className="space-y-8">
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Current Plan</h3>
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-lg p-6">
          <p className="text-sm text-gray-600">Current Plan</p>
          <h2 className="text-3xl font-bold text-gray-900 mt-2 capitalize">{tier}</h2>
          <p className="text-sm text-gray-600 mt-2">{plan?.description}</p>
          <div className="mt-6 flex gap-4">
            <button className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium">
              Upgrade Plan
            </button>
            <button className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors font-medium">
              View Details
            </button>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Billing History</h3>
        <div className="text-center text-gray-500 py-8">No billing data available</div>
      </div>
    </div>
  );
}

function APISettings() {
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-6">API Keys</h3>
      <div className="space-y-4">
        <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
          <div>
            <p className="font-medium text-gray-900">sk_live_51234567890abcdef</p>
            <p className="text-sm text-gray-600 mt-1">Created 3 months ago</p>
          </div>
          <button className="px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors font-medium">
            Revoke
          </button>
        </div>
      </div>
      <button className="mt-6 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium">
        Generate New Key
      </button>
    </div>
  );
}

function WebhooksSettings() {
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-6">Webhooks</h3>
      <p className="text-gray-600 mb-6">Manage webhook endpoints and events</p>
      <div className="text-center text-gray-500 py-8">No webhooks configured</div>
      <button className="mt-6 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium">
        Add Webhook
      </button>
    </div>
  );
}

function TeamSettings() {
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-6">Team Members</h3>
      <p className="text-gray-600 mb-6">Manage your team and their permissions</p>
      <div className="text-center text-gray-500 py-8">No team members added</div>
      <button className="mt-6 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium">
        Invite Member
      </button>
    </div>
  );
}

function FeaturesSettings({ enabledModules, setEnabledModules }: { enabledModules: ModuleFeature[], setEnabledModules: (modules: ModuleFeature[]) => void }) {
  const [notification, setNotification] = useState<string | null>(null);

  const allFeatures: ModuleFeature[] = [
    'agents',
    'campaigns',
    'phone_numbers',
    'knowledge_base',
    'analytics',
    'integrations',
    'api_access',
    'webhooks',
  ];

  const toggleFeature = (feature: ModuleFeature) => {
    if (enabledModules.includes(feature)) {
      setEnabledModules(enabledModules.filter(f => f !== feature));
    } else {
      setEnabledModules([...enabledModules, feature]);
    }
    setNotification(`${feature.replace('_', ' ')} ${enabledModules.includes(feature) ? 'disabled' : 'enabled'}`);
    setTimeout(() => setNotification(null), 2000);
  };

  const getFeatureLabel = (feature: ModuleFeature) => {
    return feature.replace('_', ' ').split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
  };

  const getFeatureIcon = (feature: ModuleFeature) => {
    const icons: Record<ModuleFeature, string> = {
      agents: '🤖',
      campaigns: '📢',
      phone_numbers: '☎️',
      knowledge_base: '📚',
      analytics: '📊',
      integrations: '🔗',
      api_access: '⚙️',
      webhooks: '🪝',
    };
    return icons[feature] || '✨';
  };

  return (
    <div className="space-y-6">
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
        <p className="text-sm text-blue-900">
          <strong>📝 For Demo Purposes:</strong> Enable or disable features to test the application with different feature sets. In production, feature access is controlled by subscription tiers.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {allFeatures.map((feature) => (
          <button
            key={feature}
            onClick={() => toggleFeature(feature)}
            className={`p-4 rounded-lg border-2 transition-all text-left ${
              enabledModules.includes(feature)
                ? 'border-blue-500 bg-blue-50'
                : 'border-gray-300 bg-white hover:border-gray-400'
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="text-2xl">{getFeatureIcon(feature)}</span>
                <div>
                  <p className="font-semibold text-gray-900">{getFeatureLabel(feature)}</p>
                  <p className="text-xs text-gray-600">{enabledModules.includes(feature) ? '✓ Enabled' : '○ Disabled'}</p>
                </div>
              </div>
              <div className={`w-6 h-6 rounded border-2 flex items-center justify-center ${
                enabledModules.includes(feature)
                  ? 'bg-blue-500 border-blue-500 text-white'
                  : 'border-gray-300'
              }`}>
                {enabledModules.includes(feature) && '✓'}
              </div>
            </div>
          </button>
        ))}
      </div>

      {notification && (
        <div className="fixed bottom-4 right-4 bg-green-500 text-white px-4 py-2 rounded-lg shadow-lg">
          ✓ {notification}
        </div>
      )}

      <div className="bg-white rounded-lg border border-gray-200 p-6 mt-8">
        <h4 className="font-semibold text-gray-900 mb-4">Current Status</h4>
        <div className="space-y-2 text-sm">
          <p className="text-gray-700"><strong>Enabled Features:</strong> {enabledModules.length}/{allFeatures.length}</p>
          <p className="text-gray-600">{enabledModules.length === allFeatures.length ? '✓ All features enabled' : `${allFeatures.length - enabledModules.length} features restricted`}</p>
        </div>
      </div>
    </div>
  );
}

export default Settings;

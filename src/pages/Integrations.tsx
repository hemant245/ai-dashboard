import React, { useState } from 'react';
import { INTEGRATION_CONFIGS } from '@constants/integrations';
import { Integration } from '@types/index';

function Integrations() {
  const [integrations, setIntegrations] = useState<Record<string, Integration & { icon: string; bgColor: string }>>(
    INTEGRATION_CONFIGS,
  );
  const [selectedIntegration, setSelectedIntegration] = useState<(Integration & { icon: string; bgColor: string }) | null>(null);
  const [showConfigModal, setShowConfigModal] = useState(false);

  const handleConnect = async (integrationId: string) => {
    setSelectedIntegration(integrations[integrationId]);
    setShowConfigModal(true);
  };

  const handleDisconnect = (integrationId: string) => {
    setIntegrations((prev) => ({
      ...prev,
      [integrationId]: {
        ...prev[integrationId],
        status: 'disconnected',
        isActive: false,
      },
    }));
  };

  const confirmConnection = () => {
    if (selectedIntegration) {
      setIntegrations((prev) => ({
        ...prev,
        [selectedIntegration.id]: {
          ...prev[selectedIntegration.id],
          status: 'connected',
          isActive: true,
          connectedAt: new Date(),
        },
      }));
    }
    setShowConfigModal(false);
    setSelectedIntegration(null);
  };

  return (
    <div className="p-8 space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Integrations</h2>
        <p className="text-gray-600 text-sm mt-1">Connect Vehana with your favorite tools and platforms</p>
      </div>

      {/* Integration Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
        <OverviewCard label="Connected" value={Object.values(integrations).filter((i) => i.isActive).length} icon="🔗" />
        <OverviewCard label="Available" value={Object.keys(integrations).length} icon="📦" />
        <OverviewCard label="Last Updated" value="2 hours ago" icon="🕐" />
        <OverviewCard label="Status" value="All Active" icon="✅" />
      </div>

      {/* Integration Categories */}
      <div className="space-y-8">
        {/* Communication */}
        <IntegrationCategory title="Communication" icon="💬" integrationIds={['email', 'sms', 'whatsapp', 'telegram']}>
          {({ integrationIds }) =>
            integrationIds.map((id) => (
              <IntegrationCard
                key={id}
                integration={integrations[id]}
                onConnect={() => handleConnect(id)}
                onDisconnect={() => handleDisconnect(id)}
              />
            ))
          }
        </IntegrationCategory>

        {/* Team Collaboration */}
        <IntegrationCategory title="Team Collaboration" icon="👥" integrationIds={['slack', 'teams']}>
          {({ integrationIds }) =>
            integrationIds.map((id) => (
              <IntegrationCard
                key={id}
                integration={integrations[id]}
                onConnect={() => handleConnect(id)}
                onDisconnect={() => handleDisconnect(id)}
              />
            ))
          }
        </IntegrationCategory>

        {/* Developer */}
        <IntegrationCategory title="Developer & API" icon="⚙️" integrationIds={['api', 'webhook']}>
          {({ integrationIds }) =>
            integrationIds.map((id) => (
              <IntegrationCard
                key={id}
                integration={integrations[id]}
                onConnect={() => handleConnect(id)}
                onDisconnect={() => handleDisconnect(id)}
              />
            ))
          }
        </IntegrationCategory>
      </div>

      {/* Configuration Modal */}
      {showConfigModal && selectedIntegration && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg max-w-md w-full p-8">
            <h3 className="text-xl font-bold text-gray-900 mb-6">Configure {selectedIntegration.name}</h3>

            <div className="space-y-4 mb-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">API Key</label>
                <input
                  type="password"
                  placeholder="Enter your API key"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Webhook URL</label>
                <input
                  type="url"
                  placeholder="https://your-domain.com/webhook"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="w-4 h-4 rounded border-gray-300" defaultChecked />
                <span className="text-sm text-gray-700">Enable for all agents</span>
              </label>
            </div>

            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 mb-6">
              <p className="text-xs text-yellow-800">
                ⚠️ Your API keys are encrypted and never stored in plain text.
              </p>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setShowConfigModal(false)}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={confirmConnection}
                className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Connect
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function OverviewCard({ label, value, icon }: { label: string; value: string | number; icon: string }) {
  return (
    <div className="bg-white border border-gray-200 rounded-lg p-4">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-600">{label}</p>
          <p className="text-2xl font-bold text-gray-900 mt-1">{value}</p>
        </div>
        <div className="text-3xl">{icon}</div>
      </div>
    </div>
  );
}

function IntegrationCategory({
  title,
  icon,
  integrationIds,
  children,
}: {
  title: string;
  icon: string;
  integrationIds: string[];
  children: ({ integrationIds }: { integrationIds: string[] }) => React.ReactNode;
}) {
  return (
    <div>
      <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
        <span className="text-2xl">{icon}</span>
        {title}
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">{children({ integrationIds })}</div>
    </div>
  );
}

function IntegrationCard({
  integration,
  onConnect,
  onDisconnect,
}: {
  integration: Integration & { icon: string; bgColor: string };
  onConnect: () => void;
  onDisconnect: () => void;
}) {
  return (
    <div className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
      <div className={`w-12 h-12 rounded-lg flex items-center justify-center text-2xl mb-4 ${integration.bgColor}`}>
        {integration.icon}
      </div>

      <h4 className="text-lg font-semibold text-gray-900 mb-1">{integration.name}</h4>
      <p className="text-sm text-gray-600 mb-4">{integration.description}</p>

      <div className="flex items-center justify-between mb-4">
        <span
          className={`inline-block px-2 py-1 text-xs font-semibold rounded ${
            integration.isActive
              ? 'bg-green-100 text-green-800'
              : 'bg-gray-100 text-gray-800'
          }`}
        >
          {integration.isActive ? 'Connected' : 'Disconnected'}
        </span>
        <span className="text-xs text-gray-500">
          {integration.agentIds.length} agents
        </span>
      </div>

      <div className="flex gap-2">
        {integration.isActive ? (
          <>
            <button className="flex-1 px-3 py-2 text-sm font-medium text-blue-600 bg-blue-50 rounded hover:bg-blue-100 transition-colors">
              Configure
            </button>
            <button
              onClick={onDisconnect}
              className="flex-1 px-3 py-2 text-sm font-medium text-red-600 bg-red-50 rounded hover:bg-red-100 transition-colors"
            >
              Disconnect
            </button>
          </>
        ) : (
          <button
            onClick={onConnect}
            className="w-full px-3 py-2 text-sm font-medium text-white bg-blue-600 rounded hover:bg-blue-700 transition-colors"
          >
            Connect
          </button>
        )}
      </div>
    </div>
  );
}

export default Integrations;

import React from 'react';
import { useAppStore } from '@store/appStore';
import { MOCK_DASHBOARD_STATS, MOCK_AGENTS, MOCK_CALL_LOGS, MOCK_ANALYTICS } from '@constants/mockData';
import { formatDuration, calculatePercentage, truncate } from '@utils/formatting';

function Dashboard() {
  const { user } = useAppStore();
  const stats = MOCK_DASHBOARD_STATS;
  const recentCalls = MOCK_CALL_LOGS.slice(0, 5);
  const topAgents = MOCK_ANALYTICS.topAgents;

  return (
    <div className="p-8 space-y-8">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-lg p-8 text-white">
        <h2 className="text-3xl font-bold mb-2">Welcome back, {user?.name}! 👋</h2>
        <p className="text-blue-100">You're on the {user?.subscriptionTier} plan. Manage your AI agents and integrations here.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          label="Total Agents"
          value={stats.totalAgents}
          subtext={`${stats.activeAgents} active`}
          icon="🤖"
          trend={5}
        />
        <StatCard
          label="Total Calls"
          value={stats.totalCalls}
          subtext={`${calculatePercentage(stats.completedCalls, stats.totalCalls)}% completed`}
          icon="📞"
          trend={12}
        />
        <StatCard
          label="Avg Call Duration"
          value={formatDuration(stats.averageCallDuration * 60)}
          subtext={`Success rate: ${stats.callSuccessRate}%`}
          icon="⏱️"
          trend={2}
        />
        <StatCard
          label="Active Integrations"
          value={stats.activeIntegrations}
          subtext={`${stats.totalPhoneNumbers} phone numbers`}
          icon="🔗"
          trend={0}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Calls */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Calls</h3>
            <div className="space-y-3">
              {recentCalls.map((call) => (
                <div key={call.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900">{call.callerNumber}</p>
                    <p className="text-xs text-gray-500">{truncate(call.aiSummary, 50)}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-gray-900">{formatDuration(call.duration)}</p>
                    <span
                      className={`inline-block px-2 py-1 text-xs font-medium rounded $
                        {call.status === 'completed'
                          ? 'bg-green-100 text-green-800'
                          : call.status === 'missed'
                            ? 'bg-red-100 text-red-800'
                            : 'bg-yellow-100 text-yellow-800'}
                      `}
                    >
                      {call.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Top Agents */}
        <div>
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Top Agents</h3>
            <div className="space-y-4">
              {topAgents.map((agent) => (
                <div key={agent.agentId} className="pb-4 border-b border-gray-200 last:border-0">
                  <p className="text-sm font-medium text-gray-900 mb-2">{agent.agentName}</p>
                  <div className="space-y-1 text-xs text-gray-600">
                    <div className="flex justify-between">
                      <span>Calls: {agent.callsCount}</span>
                      <span className="font-medium text-green-700">{agent.successRate}% success</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-green-500 h-2 rounded-full transition-all"
                        style={{ width: `${agent.successRate}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <QuickActionButton icon="🤖" label="Create New Agent" href="/agents" />
          <QuickActionButton icon="📞" label="View Call Logs" href="/call-logs" />
          <QuickActionButton icon="📚" label="Upload Knowledge" href="/knowledge-base" />
          <QuickActionButton icon="🔗" label="Connect Integration" href="/integrations" />
        </div>
      </div>
    </div>
  );
}

function StatCard({
  label,
  value,
  subtext,
  icon,
  trend,
}: {
  label: string;
  value: string | number;
  subtext: string;
  icon: string;
  trend?: number;
}) {
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <div className="text-2xl">{icon}</div>
        {trend !== undefined && trend !== 0 && (
          <span className={`text-xs font-semibold px-2 py-1 rounded ${trend > 0 ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
            {trend > 0 ? '+' : ''}{trend}%
          </span>
        )}
      </div>
      <div>
        <p className="text-gray-600 text-sm font-medium">{label}</p>
        <p className="text-3xl font-bold text-gray-900 mt-2">{value}</p>
        <p className="text-gray-500 text-xs mt-2">{subtext}</p>
      </div>
    </div>
  );
}

function QuickActionButton({ icon, label, href }: { icon: string; label: string; href: string }) {
  return (
    <a
      href={href}
      className="flex items-center justify-center gap-2 p-4 bg-gray-50 hover:bg-blue-50 border border-gray-200 hover:border-blue-300 rounded-lg transition-colors text-center"
    >
      <span className="text-2xl">{icon}</span>
      <span className="text-sm font-medium text-gray-700">{label}</span>
    </a>
  );
}

export default Dashboard;

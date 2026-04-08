import React, { useState, useMemo } from 'react';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  AreaChart,
  Area,
} from 'recharts';
import { useAppStore } from '@store/appStore';
import { MOCK_ANALYTICS } from '@constants/mockData';
import { formatCurrency, formatDuration } from '@utils/formatting';

function Analytics() {
  const [dateRange, setDateRange] = useState<'7d' | '30d' | '90d'>('7d');
  const [selectedAgent, setSelectedAgent] = useState<string>('all');

  const { agents } = useAppStore();

  // Mock data by date range
  const analyticsData = useMemo(() => {
    if (dateRange === '7d') {
      return MOCK_ANALYTICS.lastSevenDays;
    } else if (dateRange === '30d') {
      // Simulate 30-day data by repeating and varying the 7-day data
      return [
        ...MOCK_ANALYTICS.lastSevenDays,
        ...MOCK_ANALYTICS.lastSevenDays.map(d => ({
          ...d,
          date: String(parseInt(d.date) + 7),
          calls: Math.round(d.calls * 1.1),
          revenue: Math.round(d.revenue * 1.05),
        })),
        ...MOCK_ANALYTICS.lastSevenDays.map(d => ({
          ...d,
          date: String(parseInt(d.date) + 14),
          calls: Math.round(d.calls * 0.95),
          revenue: Math.round(d.revenue * 1.08),
        })),
        ...MOCK_ANALYTICS.lastSevenDays.map(d => ({
          ...d,
          date: String(parseInt(d.date) + 21),
          calls: Math.round(d.calls * 1.15),
          revenue: Math.round(d.revenue * 1.10),
        })),
      ];
    } else {
      // 90-day simulation
      return MOCK_ANALYTICS.lastSevenDays.flatMap((d, idx) =>
        [...Array(13)].map((_, i) => ({
          ...d,
          date: String(parseInt(d.date) + i * 7),
          calls: Math.round(d.calls * (0.8 + Math.random() * 0.4)),
          revenue: Math.round(d.revenue * (0.9 + Math.random() * 0.3)),
        }))
      );
    }
  }, [dateRange]);

  // Agent performance data
  const agentPerformanceData = useMemo(() => {
    if (selectedAgent === 'all') {
      return agents.map(agent => ({
        name: agent.name,
        calls: Math.floor(Math.random() * 1000) + 100,
        avgDuration: Math.floor(Math.random() * 300) + 60,
        successRate: Math.floor(Math.random() * 40) + 60,
      }));
    }
    return [
      {
        name: agents.find(a => a.id === selectedAgent)?.name || 'Unknown',
        calls: Math.floor(Math.random() * 500) + 100,
        avgDuration: Math.floor(Math.random() * 300) + 60,
        successRate: Math.floor(Math.random() * 30) + 70,
      },
    ];
  }, [selectedAgent, agents]);

  // Call success distribution
  const callDistributionData = [
    { name: 'Successful', value: 65, color: '#10b981' },
    { name: 'Failed', value: 20, color: '#ef4444' },
    { name: 'Missed', value: 15, color: '#f59e0b' },
  ];

  // Revenue trend data
  const revenueTrendData = analyticsData.map((d, i) => ({
    date: `Day ${i + 1}`,
    revenue: d.revenue,
  }));

  // Calculate summary stats
  const stats = useMemo(() => {
    const totalCalls = analyticsData.reduce((sum, d) => sum + d.calls, 0);
    const totalRevenue = analyticsData.reduce((sum, d) => sum + d.revenue, 0);
    const avgCallDuration = Math.floor(Math.random() * 200) + 120;
    const successRate = Math.floor(Math.random() * 40) + 60;

    return { totalCalls, totalRevenue, avgCallDuration, successRate };
  }, [analyticsData]);

  const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899'];

  return (
    <div className="p-8 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Analytics</h2>
          <p className="text-gray-600 text-sm mt-1">Monitor platform metrics and performance</p>
        </div>
        <div className="flex gap-2">
          <button className="inline-flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
            📊 Download Report
          </button>
        </div>
      </div>

      {/* Date Range and Filters */}
      <div className="bg-white rounded-lg border border-gray-200 p-4 flex gap-4 items-center">
        <div className="flex-1">
          <label className="block text-sm font-medium text-gray-700 mb-2">Date Range</label>
          <div className="flex gap-2">
            {(['7d', '30d', '90d'] as const).map(range => (
              <button
                key={range}
                onClick={() => setDateRange(range)}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  dateRange === range
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {range === '7d' ? 'Last 7 Days' : range === '30d' ? 'Last 30 Days' : 'Last 90 Days'}
              </button>
            ))}
          </div>
        </div>
        <div className="flex-1">
          <label className="block text-sm font-medium text-gray-700 mb-2">Agent Filter</label>
          <select
            value={selectedAgent}
            onChange={(e) => setSelectedAgent(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">All Agents</option>
            {agents.map(agent => (
              <option key={agent.id} value={agent.id}>{agent.name}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <StatCard label="Total Calls" value={stats.totalCalls} icon="📞" color="blue" />
        <StatCard label="Total Revenue" value={formatCurrency(stats.totalRevenue)} icon="💵" color="green" />
        <StatCard label="Avg Duration" value={formatDuration(stats.avgCallDuration)} icon="⏱" color="orange" />
        <StatCard label="Success Rate" value={`${stats.successRate}%`} icon="✅" color="purple" />
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Calls Over Time */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Calls Over Time</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={analyticsData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line
                type="monotone"
                dataKey="calls"
                stroke="#3b82f6"
                name="Calls"
                strokeWidth={2}
                dot={{ r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Revenue Trend */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Revenue Trend</h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={revenueTrendData}>
              <defs>
                <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip formatter={(value) => formatCurrency(value as number)} />
              <Area
                type="monotone"
                dataKey="revenue"
                stroke="#10b981"
                fillOpacity={1}
                fill="url(#colorRevenue)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Calls by Agent */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Calls by Agent</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={agentPerformanceData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="calls" fill="#3b82f6" name="Total Calls" />
              <Bar dataKey="successRate" fill="#10b981" name="Success Rate %" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Call Status Distribution */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Call Status Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={callDistributionData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name}: ${value}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {callDistributionData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip formatter={(value) => `${value}%`} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Detailed Metrics */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Top Performing Agents</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="border-b border-gray-200">
              <tr>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900">Agent</th>
                <th className="px-4 py-3 text-right text-sm font-semibold text-gray-900">Total Calls</th>
                <th className="px-4 py-3 text-right text-sm font-semibold text-gray-900">Avg Duration</th>
                <th className="px-4 py-3 text-right text-sm font-semibold text-gray-900">Success Rate</th>
              </tr>
            </thead>
            <tbody>
              {agentPerformanceData.map((agent, idx) => (
                <tr key={idx} className="border-b border-gray-200 hover:bg-gray-50">
                  <td className="px-4 py-3 font-medium text-gray-900">{agent.name}</td>
                  <td className="px-4 py-3 text-right text-gray-600">{agent.calls}</td>
                  <td className="px-4 py-3 text-right text-gray-600">{formatDuration(agent.avgDuration)}</td>
                  <td className="px-4 py-3 text-right">
                    <span className="inline-block px-2 py-1 text-sm font-semibold rounded bg-green-100 text-green-800">
                      {agent.successRate}%
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

interface StatCardProps {
  label: string;
  value: string | number;
  icon: string;
  color: string;
}

function StatCard({ label, value, icon, color }: StatCardProps) {
  const colorClass = {
    blue: 'bg-blue-50 text-blue-700',
    green: 'bg-green-50 text-green-700',
    orange: 'bg-orange-50 text-orange-700',
    purple: 'bg-purple-50 text-purple-700',
  }[color];

  return (
    <div className={`rounded-lg border border-gray-200 p-6 ${colorClass}`}>
      <p className="text-sm font-medium text-gray-600 mb-2">{label}</p>
      <div className="flex items-center justify-between">
        <p className="text-3xl font-bold">{value}</p>
        <span className="text-3xl">{icon}</span>
      </div>
    </div>
  );
}

export default Analytics;

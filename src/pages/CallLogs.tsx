import React, { useState, useMemo } from 'react';
import { useAppStore } from '@store/appStore';
import { MOCK_CALL_LOGS } from '@constants/mockData';
import { formatDuration, formatDate, formatPhoneNumber } from '@utils/formatting';
import { CallLog } from '@types';

function CallLogs() {
  const [callLogs, setCallLogs] = useState<CallLog[]>(MOCK_CALL_LOGS);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'completed' | 'failed' | 'missed'>('all');
  const [selectedCall, setSelectedCall] = useState<CallLog | null>(null);
  const [sortBy, setSortBy] = useState<'date' | 'duration' | 'date-asc'>('date');
  const [dateRange, setDateRange] = useState<'all' | '7d' | '30d' | '90d'>('7d');

  const { agents } = useAppStore();

  // Filter logic
  const filteredCallLogs = useMemo(() => {
    let filtered = callLogs;

    // Date range filter
    if (dateRange !== 'all') {
      const now = new Date();
      const days = {
        '7d': 7,
        '30d': 30,
        '90d': 90,
      }[dateRange] || 7;

      const cutoffDate = new Date(now.getTime() - days * 24 * 60 * 60 * 1000);
      filtered = filtered.filter(log => new Date(log.createdAt) >= cutoffDate);
    }

    // Status filter
    if (statusFilter !== 'all') {
      filtered = filtered.filter(log => log.status === statusFilter);
    }

    // Search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(log =>
        formatPhoneNumber(log.fromNumber).includes(query) ||
        formatPhoneNumber(log.toNumber).includes(query) ||
        log.transcript?.toLowerCase().includes(query)
      );
    }

    // Sorting
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'date':
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
        case 'date-asc':
          return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
        case 'duration':
          return b.duration - a.duration;
        default:
          return 0;
      }
    });

    return filtered;
  }, [callLogs, statusFilter, searchQuery, sortBy, dateRange]);

  const handleDeleteCall = (id: string) => {
    if (window.confirm('Are you sure you want to delete this call log?')) {
      setCallLogs(callLogs.filter(log => log.id !== id));
      if (selectedCall?.id === id) setSelectedCall(null);
      alert('Call log deleted successfully!');
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800';
      case 'failed':
        return 'bg-red-100 text-red-800';
      case 'missed':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const stats = {
    total: callLogs.length,
    completed: callLogs.filter(log => log.status === 'completed').length,
    failed: callLogs.filter(log => log.status === 'failed').length,
    avgDuration: callLogs.length > 0
      ? Math.round(callLogs.reduce((sum, log) => sum + log.duration, 0) / callLogs.length)
      : 0,
  };

  return (
    <div className="p-8 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Call Logs</h2>
          <p className="text-gray-600 text-sm mt-1">View and manage call history and recordings</p>
        </div>
        <button className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium">
          <span>📄</span>
          Export Logs
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <StatCard label="Total Calls" value={stats.total} icon="📞" color="blue" />
        <StatCard label="Completed" value={stats.completed} icon="✅" color="green" />
        <StatCard label="Failed" value={stats.failed} icon="❌" color="red" />
        <StatCard label="Avg Duration" value={formatDuration(stats.avgDuration)} icon="⏱" color="purple" />
      </div>

      {/* Filters and Search */}
      <div className="bg-white rounded-lg border border-gray-200 p-4 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Search</label>
            <input
              type="text"
              placeholder="Search by number or transcript..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as any)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">All Statuses</option>
              <option value="completed">Completed</option>
              <option value="failed">Failed</option>
              <option value="missed">Missed</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Date Range</label>
            <select
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value as any)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">All Time</option>
              <option value="7d">Last 7 Days</option>
              <option value="30d">Last 30 Days</option>
              <option value="90d">Last 90 Days</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Sort By</label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="date">Newest First</option>
              <option value="date-asc">Oldest First</option>
              <option value="duration">Longest Duration</option>
            </select>
          </div>
        </div>
      </div>

      {/* Call Logs Table */}
      {filteredCallLogs.length > 0 ? (
        <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-900">From</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-900">To</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-900">Agent</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-900">Status</th>
                  <th className="px-6 py-3 text-right text-xs font-semibold text-gray-900">Duration</th>
                  <th className="px-6 py-3 text-center text-xs font-semibold text-gray-900">Quality</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-900">Date</th>
                  <th className="px-6 py-3 text-center text-xs font-semibold text-gray-900">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredCallLogs.map((log) => (
                  <tr key={log.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4">
                      <span className="font-medium text-gray-900">{formatPhoneNumber(log.fromNumber)}</span>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">{formatPhoneNumber(log.toNumber)}</td>
                    <td className="px-6 py-4 text-sm font-medium text-gray-900">
                      {agents.find(a => a.id === log.agentId)?.name || 'Unknown'}
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-block px-2 py-1 text-xs font-semibold rounded ${getStatusColor(log.status)}`}>
                        {log.status.charAt(0).toUpperCase() + log.status.slice(1)}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-right font-medium text-gray-900">
                      {formatDuration(log.duration)}
                    </td>
                    <td className="px-6 py-4 text-center">
                      <div className="flex items-center justify-center gap-1">
                        {[...Array(5)].map((_, i) => (
                          <span key={i} className={i < Math.floor(log.quality / 20) ? 'text-yellow-400' : 'text-gray-300'}>⭐</span>
                        ))}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">
                      {formatDate(log.createdAt)}
                    </td>
                    <td className="px-6 py-4 text-center">
                      <div className="flex items-center justify-center gap-2">
                        <button
                          onClick={() => setSelectedCall(log)}
                          className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                        >
                          View
                        </button>
                        <button
                          onClick={() => handleDeleteCall(log.id)}
                          className="text-red-600 hover:text-red-800 text-sm font-medium"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <EmptyState title="No calls found" description="No call logs match your current filters" />
      )}

      {/* Call Details Modal */}
      {selectedCall && (
        <CallDetailsModal call={selectedCall} agent={agents.find(a => a.id === selectedCall.agentId)} onClose={() => setSelectedCall(null)} />
      )}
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
    red: 'bg-red-50 text-red-700',
    purple: 'bg-purple-50 text-purple-700',
  }[color];

  return (
    <div className={`rounded-lg border border-gray-200 p-4 ${colorClass}`}>
      <p className="text-xs font-medium text-gray-600 mb-2">{label}</p>
      <div className="flex items-center justify-between">
        <p className="text-2xl font-bold">{value}</p>
        <span className="text-2xl">{icon}</span>
      </div>
    </div>
  );
}

interface CallDetailsModalProps {
  call: CallLog;
  agent?: any;
  onClose: () => void;
}

function CallDetailsModal({ call, agent, onClose }: CallDetailsModalProps) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg max-w-3xl w-full max-h-[90vh] overflow-y-auto p-8">
        <div className="flex items-start justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Call Details</h2>
            <p className="text-gray-600 mt-1">{formatDate(call.createdAt)}</p>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 text-2xl">✕</button>
        </div>

        <div className="space-y-6">
          {/* Call Info */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 border-b border-gray-200 pb-6">
            <InfoRow label="From" value={formatPhoneNumber(call.fromNumber)} />
            <InfoRow label="To" value={formatPhoneNumber(call.toNumber)} />
            <InfoRow label="Agent" value={agent?.name || 'Unknown'} />
            <InfoRow label="Status" value={call.status.charAt(0).toUpperCase() + call.status.slice(1)} />
            <InfoRow label="Duration" value={formatDuration(call.duration)} />
            <InfoRow label="Quality" value={`${call.quality}%`} />
          </div>

          {/* Recording & Transcript */}
          <div className="border-b border-gray-200 pb-6">
            <h3 className="font-semibold text-gray-900 mb-4">Recording</h3>
            <div className="bg-gray-100 rounded-lg p-6 flex items-center gap-4">
              <div className="text-4xl">🎙️</div>
              <div className="flex-1">
                <p className="font-medium text-gray-900">Call Recording</p>
                <p className="text-sm text-gray-600">Duration: {formatDuration(call.duration)}</p>
              </div>
              <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                ▶️ Play
              </button>
            </div>
          </div>

          {/* Transcript */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-3">Call Transcript</h3>
            <div className="bg-gray-50 rounded-lg p-4 space-y-3 max-h-64 overflow-y-auto">
              {call.transcript ? (
                <p className="text-sm text-gray-700 leading-relaxed">{call.transcript}</p>
              ) : (
                <p className="text-sm text-gray-500 italic">No transcript available</p>
              )}
            </div>
          </div>

          {/* Summary */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <h3 className="font-semibold text-gray-900 mb-2">Summary</h3>
            <p className="text-sm text-gray-700">{call.summary}</p>
          </div>

          {/* Actions */}
          <div className="flex gap-4 justify-end pt-6 border-t border-gray-200">
            <button
              onClick={onClose}
              className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
            >
              Close
            </button>
            <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
              Download Recording
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs font-medium text-gray-600">{label}</p>
      <p className="text-sm font-semibold text-gray-900 mt-1">{value}</p>
    </div>
  );
}

interface EmptyStateProps {
  title: string;
  description: string;
}

function EmptyState({ title, description }: EmptyStateProps) {
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-12 text-center">
      <div className="text-5xl mb-4">📞</div>
      <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
      <p className="text-gray-600 mt-2 mb-6">{description}</p>
      <button className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
        📊 View All Calls
      </button>
    </div>
  );
}

export default CallLogs;

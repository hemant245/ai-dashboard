import React, { useState, useMemo } from 'react';
import { useAppStore } from '@store/appStore';
import { MOCK_PHONE_NUMBERS } from '@constants/mockData';
import { formatPhoneNumber, formatCurrency } from '@utils/formatting';
import { PhoneNumber } from '@types';

function PhoneNumbers() {
  const [phoneNumbers, setPhoneNumbers] = useState<PhoneNumber[]>(MOCK_PHONE_NUMBERS);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'available' | 'assigned'>('all');
  const [showPurchaseModal, setShowPurchaseModal] = useState(false);
  const [selectedNumber, setSelectedNumber] = useState<PhoneNumber | null>(null);

  const { agents } = useAppStore();

  // Filter logic
  const filteredNumbers = useMemo(() => {
    let filtered = phoneNumbers;

    // Status filter
    if (statusFilter === 'available') {
      filtered = filtered.filter(n => !n.agentId);
    } else if (statusFilter === 'assigned') {
      filtered = filtered.filter(n => n.agentId);
    }

    // Search filter
    if (searchQuery) {
      filtered = filtered.filter(n =>
        formatPhoneNumber(n.number).includes(searchQuery) ||
        n.region.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    return filtered.sort((a, b) => {
      const aAssigned = a.agentId ? 1 : 0;
      const bAssigned = b.agentId ? 1 : 0;
      return bAssigned - aAssigned;
    });
  }, [phoneNumbers, statusFilter, searchQuery]);

  const handlePurchaseNumber = () => {
    setShowPurchaseModal(true);
  };

  const handleReleaseNumber = (id: string) => {
    if (window.confirm('Are you sure you want to release this number?')) {
      setPhoneNumbers(phoneNumbers.map(n =>
        n.id === id ? { ...n, agentId: undefined } : n
      ));
      alert('Number released successfully!');
    }
  };

  const handleDeleteNumber = (id: string) => {
    if (window.confirm('Are you sure you want to delete this number?')) {
      setPhoneNumbers(phoneNumbers.filter(n => n.id !== id));
      alert('Number deleted successfully!');
    }
  };

  const stats = {
    total: phoneNumbers.length,
    available: phoneNumbers.filter(n => !n.agentId).length,
    assigned: phoneNumbers.filter(n => n.agentId).length,
    totalSpent: phoneNumbers.reduce((sum, n) => sum + n.monthlyCost, 0),
  };

  return (
    <div className="p-8 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Phone Numbers</h2>
          <p className="text-gray-600 text-sm mt-1">Purchase and manage phone numbers for your agents</p>
        </div>
        <button
          onClick={handlePurchaseNumber}
          className="inline-flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium"
        >
          <span>📄</span>
          Purchase Number
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <StatCard label="Total Numbers" value={stats.total} icon="📋" color="blue" />
        <StatCard label="Available" value={stats.available} icon="✅" color="green" />
        <StatCard label="Assigned" value={stats.assigned} icon="🔃" color="purple" />
        <StatCard label="Monthly Cost" value={formatCurrency(stats.totalSpent)} icon="💵" color="orange" />
      </div>

      {/* Filters and Search */}
      <div className="bg-white rounded-lg border border-gray-200 p-4 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Search Numbers</label>
            <input
              type="text"
              placeholder="Search by number or region..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Filter</label>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as any)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
            >
              <option value="all">All Numbers</option>
              <option value="available">Available Only</option>
              <option value="assigned">Assigned Only</option>
            </select>
          </div>
          <div className="flex items-end">
            <button className="w-full px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-gray-700 font-medium">
              📄 Export List
            </button>
          </div>
        </div>
      </div>

      {/* Phone Numbers Table */}
      {filteredNumbers.length > 0 ? (
        <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-900">Phone Number</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-900">Region</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-900">Type</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-900">Assigned To</th>
                  <th className="px-6 py-3 text-right text-xs font-semibold text-gray-900">Monthly Cost</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-900">Call Minutes</th>
                  <th className="px-6 py-3 text-center text-xs font-semibold text-gray-900">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredNumbers.map((number) => (
                  <tr key={number.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4">
                      <span className="font-semibold text-gray-900">{formatPhoneNumber(number.number)}</span>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">{number.region}</td>
                    <td className="px-6 py-4 text-sm">
                      <span className="inline-block px-2 py-1 bg-blue-100 text-blue-800 text-xs font-semibold rounded">
                        {number.type}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm">
                      {number.agentId ? (
                        <span className="font-medium text-gray-900">
                          {agents.find(a => a.id === number.agentId)?.name || 'Unknown Agent'}
                        </span>
                      ) : (
                        <span className="text-gray-500 italic">Unassigned</span>
                      )}
                    </td>
                    <td className="px-6 py-4 text-sm text-right font-medium text-gray-900">
                      {formatCurrency(number.monthlyCost)}/mo
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">
                      <div className="flex items-center gap-2">
                        <div className="w-20 bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-blue-500 h-2 rounded-full"
                            style={{ width: `${(number.callMinutesUsed / number.callMinutesLimit) * 100}%` }}
                          />
                        </div>
                        <span className="text-xs">{number.callMinutesUsed}/{number.callMinutesLimit}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <div className="flex items-center justify-center gap-2">
                        {number.agentId && (
                          <button
                            onClick={() => handleReleaseNumber(number.id)}
                            className="text-orange-600 hover:text-orange-800 text-sm font-medium"
                          >
                            Release
                          </button>
                        )}
                        <button
                          onClick={() => handleDeleteNumber(number.id)}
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
        <EmptyState />
      )}

      {/* Purchase Number Modal */}
      {showPurchaseModal && <PurchaseNumberModal agents={agents} onClose={() => setShowPurchaseModal(false)} onPurchase={() => alert('Number purchased successfully!') + setShowPurchaseModal(false)} />}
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
    purple: 'bg-purple-50 text-purple-700',
    orange: 'bg-orange-50 text-orange-700',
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

interface PurchaseNumberModalProps {
  agents: any[];
  onClose: () => void;
  onPurchase: () => void;
}

function PurchaseNumberModal({ agents, onClose, onPurchase }: PurchaseNumberModalProps) {
  const [formData, setFormData] = useState({
    areaCode: '415',
    type: 'local',
    agentId: agents[0]?.id || '',
  });

  const handlePurchase = () => {
    if (!formData.areaCode || !formData.agentId) {
      alert('Please fill in all fields');
      return;
    }
    onPurchase();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg max-w-2xl w-full p-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Purchase Phone Number</h2>

        <div className="space-y-4">
          <div>    
            <label className="block text-sm font-semibold text-gray-700 mb-2">Area Code *</label>
            <input
              type="text"
              value={formData.areaCode}
              onChange={(e) => setFormData({ ...formData, areaCode: e.target.value })}
              placeholder="e.g., 415"
              maxLength={3}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Number Type</label>
            <select
              value={formData.type}
              onChange={(e) => setFormData({ ...formData, type: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
            >
              <option value="local">Local</option>
              <option value="toll-free">Toll Free</option>
              <option value="international">International</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Assign to Agent</label>
            <select
              value={formData.agentId}
              onChange={(e) => setFormData({ ...formData, agentId: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
            >
              {agents.map(agent => (
                <option key={agent.id} value={agent.id}>{agent.name}</option>
              ))}
            </select>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <p className="text-sm text-blue-800">
              <strong>Monthly Cost:</strong> $25.00<br/>
              <strong>Setup Fee:</strong> $10.00<br/>
              <strong>Included Minutes:</strong> 1,000 per month
            </p>
          </div>
        </div>

        <div className="mt-8 flex gap-4 justify-end pt-6 border-t border-gray-200">
          <button
            onClick={onClose}
            className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handlePurchase}
            className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
          >
            Purchase Number
          </button>
        </div>
      </div>
    </div>
  );
}

function EmptyState() {
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-12 text-center">
      <div className="text-5xl mb-4">📱</div>
      <h3 className="text-lg font-semibold text-gray-900">No phone numbers</h3>
      <p className="text-gray-600 mt-2 mb-6">Purchase a phone number to get started</p>
      <button className="inline-flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
        Purchase Number
      </button>
    </div>
  );
}

export default PhoneNumbers;

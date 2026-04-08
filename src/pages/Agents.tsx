import React, { useState } from 'react';
import { useAppStore } from '@store/appStore';
import { formatDate, generateId } from '@utils/formatting';
import { Agent } from '@types';

function Agents() {
  const { agents, selectedAgent, setSelectedAgent, addAgent } = useAppStore();
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [editingAgent, setEditingAgent] = useState<Agent | null>(null);
  const [formData, setFormData] = useState<Partial<Agent>>({
    name: '',
    description: '',
    systemPrompt: '',
    model: 'GPT-4',
    language: 'English',
    temperature: 0.7,
    maxTokens: 2048,
  });

  const resetForm = () => {
    setFormData({
      name: '',
      description: '',
      systemPrompt: '',
      model: 'GPT-4',
      language: 'English',
      temperature: 0.7,
      maxTokens: 2048,
    });
    setEditingAgent(null);
  };

  const handleOpenCreate = () => {
    resetForm();
    setShowCreateModal(true);
  };

  const handleEdit = (agent: Agent) => {
    setEditingAgent(agent);
    setFormData(agent);
    setShowCreateModal(true);
    setSelectedAgent(null);
  };

  const handleSave = () => {
    if (!formData.name || !formData.description || !formData.systemPrompt) {
      alert('Please fill in all required fields');
      return;
    }

    if (editingAgent) {
      // Edit mode - in a real app this would update the agent
      console.log('Updating agent:', editingAgent.id);
      alert('Agent updated successfully!');
    } else {
      // Create mode
      const newAgent: Agent = {
        id: generateId(),
        name: formData.name || '',
        description: formData.description || '',
        status: 'active',
        systemPrompt: formData.systemPrompt || '',
        model: formData.model || 'GPT-4',
        language: formData.language || 'English',
        callsHandled: 0,
        succeededCallsCount: 0,
        temperature: formData.temperature || 0.7,
        maxTokens: formData.maxTokens || 2048,
        icon: '🤖',
        createdAt: new Date(),
      };
      addAgent(newAgent);
      alert('Agent created successfully!');
    }

    setShowCreateModal(false);
    resetForm();
  };

  const handleCancel = () => {
    setShowCreateModal(false);
    resetForm();
  };

  return (
    <div className="p-8 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">My Agents</h2>
          <p className="text-gray-600 text-sm mt-1">Create and manage your AI agents</p>
        </div>
        <button
          onClick={handleOpenCreate}
          className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
        >
          <span>➕</span>
          Create Agent
        </button>
      </div>

      {/* Agents Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {agents.map((agent) => (
          <div
            key={agent.id}
            className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-lg hover:border-blue-300 transition-all"
          >
            <div
              onClick={() => setSelectedAgent(agent)}
              className="cursor-pointer"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="text-3xl">{agent.icon || '🤖'}</div>
                <span
                  className={`inline-block px-2 py-1 text-xs font-semibold rounded ${
                    agent.status === 'active'
                      ? 'bg-green-100 text-green-800'
                      : agent.status === 'paused'
                        ? 'bg-yellow-100 text-yellow-800'
                        : 'bg-gray-100 text-gray-800'
                  }`}
                >
                  {agent.status}
                </span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-1">{agent.name}</h3>
              <p className="text-sm text-gray-600 mb-4">{agent.description}</p>
            </div>

            <div className="space-y-2 mb-4 bg-gray-50 p-3 rounded">
              <div className="flex justify-between text-xs">
                <span className="text-gray-600">Calls Handled</span>
                <span className="font-semibold text-gray-900">{agent.callsHandled}</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-gray-600">Success Rate</span>
                <span className="font-semibold text-green-700">
                  {agent.callsHandled > 0
                    ? Math.round((agent.succeededCallsCount / agent.callsHandled) * 100)
                    : 0}
                  %
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2 mb-4">
              <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">{agent.model}</span>
              <span className="text-xs bg-purple-100 text-purple-800 px-2 py-1 rounded">{agent.language}</span>
            </div>

            <div className="text-xs text-gray-500 pt-3 border-t border-gray-200 mb-4">
              Created {formatDate(agent.createdAt)}
            </div>

            <button
              onClick={() => handleEdit(agent)}
              className="w-full px-3 py-2 text-sm bg-blue-50 text-blue-600 hover:bg-blue-100 rounded transition-colors font-medium"
            >
              Edit
            </button>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {agents.length === 0 && (
        <div className="text-center py-16">
          <div className="text-5xl mb-4">🤖</div>
          <h3 className="text-lg font-semibold text-gray-900">No agents yet</h3>
          <p className="text-gray-600 mt-2">Create your first agent to get started</p>
          <button
            onClick={handleOpenCreate}
            className="mt-4 inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Create Agent
          </button>
        </div>
      )}

      {/* Agent Details Modal */}
      {selectedAgent && !showCreateModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto p-8">
            <div className="flex items-start justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">{selectedAgent.name}</h2>
                <p className="text-gray-600">{selectedAgent.description}</p>
              </div>
              <button
                onClick={() => setSelectedAgent(null)}
                className="text-gray-400 hover:text-gray-600 text-2xl"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4">
              <InfoRow label="Status" value={selectedAgent.status} />
              <InfoRow label="Model" value={selectedAgent.model} />
              <InfoRow label="Language" value={selectedAgent.language} />
              <InfoRow label="Temperature" value={selectedAgent.temperature.toString()} />
              <InfoRow label="Max Tokens" value={selectedAgent.maxTokens.toString()} />
              <InfoRow label="Calls Handled" value={selectedAgent.callsHandled.toString()} />
              <InfoRow
                label="Success Rate"
                value={`${
                  selectedAgent.callsHandled > 0
                    ? Math.round((selectedAgent.succeededCallsCount / selectedAgent.callsHandled) * 100)
                    : 0
                }%`}
              />
            </div>

            <div className="mt-8 pt-6 border-t border-gray-200">
              <label className="block text-sm font-semibold text-gray-700 mb-2">System Prompt:</label>
              <div className="bg-gray-50 p-4 rounded border border-gray-200 text-sm text-gray-700 whitespace-pre-wrap max-h-48 overflow-y-auto">
                {selectedAgent.systemPrompt}
              </div>
            </div>

            <div className="mt-6 flex gap-4 justify-end">
              <button
                onClick={() => setSelectedAgent(null)}
                className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
              >
                Close
              </button>
              <button
                onClick={() => handleEdit(selectedAgent)}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Edit Agent
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Create/Edit Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              {editingAgent ? 'Edit Agent' : 'Create New Agent'}
            </h2>

            <form className="space-y-6">
              <FormGroup
                label="Agent Name *"
                value={formData.name || ''}
                onChange={(value) => setFormData({ ...formData, name: value })}
                placeholder="e.g., Customer Support Bot"
              />

              <FormGroup
                label="Description *"
                value={formData.description || ''}
                onChange={(value) => setFormData({ ...formData, description: value })}
                placeholder="What does this agent do?"
              />

              <div className="grid grid-cols-2 gap-4">
                <FormSelect
                  label="Model"
                  value={formData.model || 'GPT-4'}
                  onChange={(value) => setFormData({ ...formData, model: value })}
                  options={['GPT-4', 'Claude 3', 'GPT-3.5 Turbo']}
                />
                <FormSelect
                  label="Language"
                  value={formData.language || 'English'}
                  onChange={(value) => setFormData({ ...formData, language: value })}
                  options={['English', 'Spanish', 'French', 'German', 'Chinese']}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <FormNumber
                  label="Temperature"
                  value={formData.temperature || 0.7}
                  onChange={(value) => setFormData({ ...formData, temperature: value })}
                  min={0}
                  max={1}
                  step={0.1}
                />
                <FormNumber
                  label="Max Tokens"
                  value={formData.maxTokens || 2048}
                  onChange={(value) => setFormData({ ...formData, maxTokens: value })}
                  min={256}
                  max={4096}
                  step={256}
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">System Prompt *</label>
                <textarea
                  value={formData.systemPrompt || ''}
                  onChange={(e) => setFormData({ ...formData, systemPrompt: e.target.value })}
                  placeholder="Enter the system prompt that guides the agent's behavior..."
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 h-32"
                />
              </div>

              <div className="flex gap-4 justify-end pt-6 border-t border-gray-200">
                <button
                  type="button"
                  onClick={handleCancel}
                  className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleSave}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  {editingAgent ? 'Update Agent' : 'Create Agent'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between py-2 border-b border-gray-200 last:border-0">
      <span className="text-sm font-medium text-gray-600">{label}</span>
      <span className="text-sm font-semibold text-gray-900">{value}</span>
    </div>
  );
}

interface FormGroupProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

function FormGroup({ label, value, onChange, placeholder }: FormGroupProps) {
  return (
    <div>
      <label className="block text-sm font-semibold text-gray-700 mb-2">{label}</label>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
    </div>
  );
}

interface FormSelectProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: string[];
}

function FormSelect({ label, value, onChange, options }: FormSelectProps) {
  return (
    <div>
      <label className="block text-sm font-semibold text-gray-700 mb-2">{label}</label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </div>
  );
}

interface FormNumberProps {
  label: string;
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
}

function FormNumber({ label, value, onChange, min, max, step }: FormNumberProps) {
  return (
    <div>
      <label className="block text-sm font-semibold text-gray-700 mb-2">{label}</label>
      <input
        type="number"
        value={value}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        min={min}
        max={max}
        step={step}
        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
    </div>
  );
}

export default Agents;

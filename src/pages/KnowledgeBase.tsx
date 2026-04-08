import React, { useState, useMemo } from 'react';
import { MOCK_KNOWLEDGE_BASES } from '@constants/mockData';
import { formatDate, formatFileSize } from '@utils/formatting';
import { KnowledgeBases } from '@types';

function KnowledgeBase() {
  const [documents, setDocuments] = useState<KnowledgeBases[]>(MOCK_KNOWLEDGE_BASES);
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<'all' | 'document' | 'transcript' | 'faq'>('all');
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [selectedDoc, setSelectedDoc] = useState<KnowledgeBases| null>(null);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  // Filter and search logic
  const filteredDocuments = useMemo(() => {
    let filtered = documents;

    // Category filter
    if (categoryFilter !== 'all') {
      filtered = filtered.filter(doc => doc.category === categoryFilter);
    }

    // Search filter
    if (searchQuery) {
      filtered = filtered.filter(doc =>
        doc.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        doc.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    return filtered.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }, [documents, categoryFilter, searchQuery]);

  const handleDeleteDocument = (id: string) => {
    if (window.confirm('Are you sure you want to delete this document?')) {
      setDocuments(documents.filter(doc => doc.id !== id));
      if (selectedDoc?.id === id) setSelectedDoc(null);
      alert('Document deleted successfully!');
    }
  };

  const stats = {
    total: documents.length,
    document: documents.filter(d => d.category === 'document').length,
    transcript: documents.filter(d => d.category === 'transcript').length,
    faq: documents.filter(d => d.category === 'faq').length,
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'document':
        return 'bg-blue-100 text-blue-800';
      case 'transcript':
        return 'bg-purple-100 text-purple-800';
      case 'faq':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'document':
        return '📄';
      case 'transcript':
        return '🎙️';
      case 'faq':
        return '❓';
      default:
        return '📋';
    }
  };

  return (
    <div className="p-8 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Knowledge Base</h2>
          <p className="text-gray-600 text-sm mt-1">Upload and manage documents, transcripts, and FAQs</p>
        </div>
        <button
          onClick={() => setShowUploadModal(true)}
          className="inline-flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors font-medium"
        >
          <span>📤</span>
          Upload Document
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <StatCard label="Total Documents" value={stats.total} icon="📚" color="blue" />
        <StatCard label="Reference Docs" value={stats.document} icon="📄" color="blue" />
        <StatCard label="Transcripts" value={stats.transcript} icon="🎙️" color="purple" />
        <StatCard label="FAQ Items" value={stats.faq} icon="❓" color="green" />
      </div>

      {/* Filters and Search */}
      <div className="bg-white rounded-lg border border-gray-200 p-4 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-2">Search Documents</label>
            <input
              type="text"
              placeholder="Search by title or description..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value as any)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
            >
              <option value="all">All Categories</option>
              <option value="document">Documents</option>
              <option value="transcript">Transcripts</option>
              <option value="faq">FAQ</option>
            </select>
          </div>
          <div className="flex items-end">
            <div className="flex gap-2 w-full">
              <button
                onClick={() => setViewMode('grid')}
                className={`flex-1 px-3 py-2 rounded-lg border transition-colors ${
                  viewMode === 'grid'
                    ? 'bg-purple-100 border-purple-300 text-purple-700'
                    : 'border-gray-300 text-gray-700 hover:bg-gray-50'
                }`}
              >
                ⊞ Grid
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`flex-1 px-3 py-2 rounded-lg border transition-colors ${
                  viewMode === 'list'
                    ? 'bg-purple-100 border-purple-300 text-purple-700'
                    : 'border-gray-300 text-gray-700 hover:bg-gray-50'
                }`}
              >
                ☰ List
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Documents Grid/List View */}
      {filteredDocuments.length > 0 ? (
        viewMode === 'grid' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredDocuments.map((doc) => (
              <DocumentCard
                key={doc.id}
                doc={doc}
                icon={getCategoryIcon(doc.category)}
                onView={() => setSelectedDoc(doc)}
                onDelete={() => handleDeleteDocument(doc.id)}
              />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-900">Title</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-900">Category</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-900">Description</th>
                    <th className="px-6 py-3 text-right text-xs font-semibold text-gray-900">Size</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-900">Created</th>
                    <th className="px-6 py-3 text-center text-xs font-semibold text-gray-900">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {filteredDocuments.map((doc) => (
                    <tr key={doc.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4 text-sm font-medium text-gray-900">
                        {getCategoryIcon(doc.category)} {doc.title}
                      </td>
                      <td className="px-6 py-4">
                        <span className={`inline-block px-2 py-1 text-xs font-semibold rounded ${getCategoryColor(doc.category)}`}>
                          {doc.category.charAt(0).toUpperCase() + doc.category.slice(1)}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600 max-w-xs truncate">{doc.description}</td>
                      <td className="px-6 py-4 text-sm text-right text-gray-900 font-medium">{formatFileSize(doc.fileSize)}</td>
                      <td className="px-6 py-4 text-sm text-gray-600">{formatDate(doc.createdAt)}</td>
                      <td className="px-6 py-4 text-center">
                        <div className="flex items-center justify-center gap-2">
                          <button
                            onClick={() => setSelectedDoc(doc)}
                            className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                          >
                            View
                          </button>
                          <button
                            onClick={() => handleDeleteDocument(doc.id)}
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
        )
      ) : (
        <EmptyState onUpload={() => setShowUploadModal(true)} />
      )}

      {/* Document Details Modal */}
      {selectedDoc && <DocumentDetailsModal doc={selectedDoc} onClose={() => setSelectedDoc(null)} />}

      {/* Upload Modal */}
      {showUploadModal && <UploadDocumentModal onClose={() => setShowUploadModal(false)} onUpload={() => alert('Document uploaded successfully!') + setShowUploadModal(false)} />}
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
    purple: 'bg-purple-50 text-purple-700',
    green: 'bg-green-50 text-green-700',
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

interface DocumentCardProps {
  doc: KnowledgeBases;
  icon: string;
  onView: () => void;
  onDelete: () => void;
}

function DocumentCard({ doc, icon, onView, onDelete }: DocumentCardProps) {
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <div className="text-3xl">{icon}</div>
        <button
          onClick={onDelete}
          className="text-gray-400 hover:text-red-600 transition-colors"
        >
          ✕
        </button>
      </div>
      <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">{doc.title}</h3>
      <p className="text-sm text-gray-600 mb-4 line-clamp-2">{doc.description}</p>
      <div className="flex items-center justify-between pt-4 border-t border-gray-200">
        <span className="text-xs text-gray-500">{formatFileSize(doc.fileSize)}</span>
        <button
          onClick={onView}
          className="text-sm font-medium text-purple-600 hover:text-purple-800 transition-colors"
        >
          View →
        </button>
      </div>
    </div>
  );
}

interface DocumentDetailsModalProps {
  doc: KnowledgeBases;
  onClose: () => void;
}

function DocumentDetailsModal({ doc, onClose }: DocumentDetailsModalProps) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg max-w-3xl w-full max-h-[90vh] overflow-y-auto p-8">
        <div className="flex items-start justify-between mb-6">
          <div className="flex items-start gap-4">
            <div className="text-4xl">📄</div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900">{doc.title}</h2>
              <p className="text-gray-600 mt-2">{doc.description}</p>
            </div>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 text-2xl">✕</button>
        </div>

        <div className="space-y-6 border-t border-gray-200 pt-6">
          {/* Metadata */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            <InfoRow label="Category" value={doc.category.charAt(0).toUpperCase() + doc.category.slice(1)} />
            <InfoRow label="File Size" value={formatFileSize(doc.fileSize)} />
            <InfoRow label="Created" value={formatDate(doc.createdAt)} />
          </div>

          {/* Content Preview */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-3">Content Preview</h3>
            <div className="bg-gray-50 rounded-lg p-6 max-h-64 overflow-y-auto">
              <p className="text-sm text-gray-700 whitespace-pre-wrap leading-relaxed">{doc.content}</p>
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-4 justify-end pt-6 border-t border-gray-200">
            <button
              onClick={onClose}
              className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
            >
              Close
            </button>
            <button className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors">
              📥 Download
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

interface UploadDocumentModalProps {
  onClose: () => void;
  onUpload: () => void;
}

function UploadDocumentModal({ onClose, onUpload }: UploadDocumentModalProps) {
  const [formData, setFormData] = React.useState({
    title: '',
    description: '',
    category: 'document' as const,
  });

  const handleUpload = () => {
    if (!formData.title || !formData.description) {
      alert('Please fill in all fields');
      return;
    }
    onUpload();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg max-w-2xl w-full p-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Upload Document</h2>

        <div className="space-y-4">
          {/* File Upload Area */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Select File</label>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-purple-500 transition-colors cursor-pointer">
              <div className="text-4xl mb-2">📤</div>
              <p className="text-sm font-medium text-gray-700">Drag and drop your file here</p>
              <p className="text-xs text-gray-600 mt-1">or click to browse</p>
              <p className="text-xs text-gray-500 mt-2">Supported: PDF, DOC, TXT (Max 50MB)</p>
            </div>
          </div>

          {/* Document Title */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Title *</label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder="e.g., Company Policies"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Description *</label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Describe what this document contains..."
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 h-20"
            />
          </div>

          {/* Category */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Category</label>
            <select
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value as any })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
            >
              <option value="document">Reference Document</option>
              <option value="transcript">Call Transcript</option>
              <option value="faq">FAQ Item</option>
            </select>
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
            onClick={handleUpload}
            className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
          >
            📤 Upload
          </button>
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

function EmptyState({ onUpload }: { onUpload: () => void }) {
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-12 text-center">
      <div className="text-5xl mb-4">📚</div>
      <h3 className="text-lg font-semibold text-gray-900">No documents yet</h3>
      <p className="text-gray-600 mt-2 mb-6">Upload your first document to get started</p>
      <button
        onClick={onUpload}
        className="inline-flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
      >
        📤 Upload Document
      </button>
    </div>
  );
}

export default KnowledgeBase;

import React, { useState, useEffect } from 'react';
import { 
  Plus, 
  Search, 
  Code, 
  Eye, 
  Copy,
  Layout,
  Type,
  Image,
  Square,
  List,
  Grid,
  Navigation,
  Mail,
  ShoppingCart,
  Users,
  Calendar,
  BarChart,
  Play,
  FileText,
  Star,
  MessageCircle,
  Settings,
  Zap,
  Loader,
  AlertCircle,
  ExternalLink
} from 'lucide-react';

import { componentsAPI } from '../services/api';

const CommonComponents = ({ onInsertComponent }) => {
  const [components, setComponents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState('all');
  const [previewComponent, setPreviewComponent] = useState(null);

  const componentTypes = [
    { id: 'all', name: 'All Components', icon: Grid },
    { id: 'header', name: 'Header', icon: Layout },
    { id: 'footer', name: 'Footer', icon: Layout },
    { id: 'navigation', name: 'Navigation', icon: Navigation },
    { id: 'sidebar', name: 'Sidebar', icon: Square },
    { id: 'content', name: 'Content', icon: Type },
    { id: 'forms', name: 'Forms', icon: Mail },
    { id: 'ecommerce', name: 'E-commerce', icon: ShoppingCart },
    { id: 'interactive', name: 'Interactive', icon: Zap },
    { id: 'media', name: 'Media', icon: Image },
    { id: 'data', name: 'Data Display', icon: BarChart },
  ];

  const fetchComponents = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await componentsAPI.getComponents();
      setComponents(data.filter(c => c.is_common));
    } catch (err) {
      console.error("Error loading components:", err);
      setError(err.message || "Failed to load components.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchComponents();
  }, []);

  const filteredComponents = components.filter(component => {
    const matchesSearch = component.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         (component.description && component.description.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesType = selectedType === 'all' || component.type === selectedType;
    return matchesSearch && matchesType;
  });

  const handleInsert = (component) => {
    onInsertComponent(component.content);
  };

  const openViewer = (component) => {
    window.open(`/components/view/${component.slug || component.id}`, '_blank');
  };

  const getTypeIcon = (type) => {
    const typeConfig = componentTypes.find(t => t.id === type);
    return typeConfig ? typeConfig.icon : FileText;
  };

  if (loading) {
    return (
      <div className="h-full flex flex-col">
        <div className="p-6 border-b border-gray-200 bg-gradient-to-r from-purple-50 to-blue-50">
          <h2 className="text-xl font-bold text-gray-900 mb-2">Common Components</h2>
          <p className="text-sm text-gray-600">Loading your reusable components...</p>
        </div>
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <Loader className="w-8 h-8 animate-spin text-blue-600 mx-auto mb-4" />
            <p className="text-gray-600">Loading components...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="h-full flex flex-col">
        <div className="p-6 border-b border-gray-200 bg-gradient-to-r from-purple-50 to-blue-50">
          <h2 className="text-xl font-bold text-gray-900 mb-2">Common Components</h2>
          <p className="text-sm text-gray-600">Reusable components for your pages</p>
        </div>
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <AlertCircle className="w-8 h-8 text-red-500 mx-auto mb-4" />
            <p className="text-red-600 mb-2">Error loading components</p>
            <p className="text-gray-600 text-sm mb-4">{error}</p>
            <button
              onClick={fetchComponents}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Try Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="p-6 border-b border-gray-200 bg-gradient-to-r from-purple-50 to-blue-50">
        <h2 className="text-xl font-bold text-gray-900 mb-2">Common Components</h2>
        <p className="text-sm text-gray-600">Insert pre-built components into your page</p>
      </div>

      {/* Search and Filter */}
      <div className="p-4 border-b border-gray-200 bg-white">
        <div className="relative mb-4">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <input
            type="text"
            placeholder="Search components..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
          />
        </div>
        
        {/* Type Filter */}
        <div className="flex flex-wrap gap-2">
          {componentTypes.map(type => {
            const Icon = type.icon;
            return (
              <button
                key={type.id}
                onClick={() => setSelectedType(type.id)}
                className={`px-3 py-1 rounded-full text-xs font-medium transition-colors flex items-center space-x-1 ${
                  selectedType === type.id 
                    ? 'bg-blue-100 text-blue-700 border border-blue-200' 
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                <Icon className="w-3 h-3" />
                <span>{type.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Components List */}
      <div className="flex-1 overflow-auto">
        {filteredComponents.length === 0 ? (
          <div className="flex items-center justify-center h-full">
            <div className="text-center">
              <Grid className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600 mb-2">No components found</p>
              <p className="text-gray-500 text-sm">
                {searchTerm || selectedType !== 'all' 
                  ? 'Try adjusting your search or filter'
                  : 'Create your first common component to get started'
                }
              </p>
            </div>
          </div>
        ) : (
          <div className="p-4 space-y-3">
            {filteredComponents.map(component => {
              const Icon = getTypeIcon(component.type);
              return (
                <div
                  key={component.id}
                  className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-sm transition-shadow"
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                        <Icon className="w-4 h-4 text-blue-600" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900 text-sm">{component.name}</h3>
                        <p className="text-xs text-gray-500 mt-1">
                          {component.description || `${component.type} component`}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => setPreviewComponent(component)}
                        className="p-2 text-gray-400 hover:text-blue-600 transition-colors"
                        title="Preview"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => openViewer(component)}
                        className="p-2 text-gray-400 hover:text-purple-600 transition-colors"
                        title="Open in new tab"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleInsert(component)}
                        className="p-2 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200 transition-colors"
                        title="Insert Component"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="px-2 py-1 bg-gray-100 text-gray-600 rounded text-xs">
                      {componentTypes.find(t => t.id === component.type)?.name || component.type}
                    </span>
                    <button
                      onClick={() => handleInsert(component)}
                      className="text-xs text-blue-600 hover:text-blue-700 font-medium"
                    >
                      Insert →
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Preview Modal */}
      {previewComponent && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4" data-modal="preview">
          <div className="bg-white rounded-lg max-w-4xl max-h-[80vh] overflow-hidden">
            <div className="flex items-center justify-between p-4 border-b">
              <div>
                <h3 className="font-semibold text-gray-900">{previewComponent.name}</h3>
                <p className="text-sm text-gray-600">{previewComponent.description}</p>
              </div>
              <button
                onClick={() => setPreviewComponent(null)}
                className="text-gray-400 hover:text-gray-600"
                data-modal-close
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div className="p-6 overflow-auto max-h-[60vh]">
              <div className="mb-4 flex items-center space-x-4">
                <button
                  onClick={() => handleInsert(previewComponent)}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
                >
                  <Plus className="w-4 h-4" />
                  <span>Insert Component</span>
                </button>
                <button
                  onClick={() => navigator.clipboard.writeText(previewComponent.content)}
                  className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors flex items-center space-x-2"
                >
                  <Copy className="w-4 h-4" />
                  <span>Copy Code</span>
                </button>
                <button
                  onClick={() => openViewer(previewComponent)}
                  className="px-4 py-2 bg-purple-100 text-purple-700 rounded-lg hover:bg-purple-200 transition-colors flex items-center space-x-2"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>Full View</span>
                </button>
              </div>
              <div className="bg-gray-50 rounded-lg overflow-hidden">
                <iframe
                  srcDoc={`<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Preview</title>
    <script src="https://cdn.tailwindcss.com"></script>
</head>
<body>
    <div class="tailwind-content">
        ${previewComponent.content}
    </div>
</body>
</html>`}
                  className="w-full h-96 border-0"
                  title="Component Preview"
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CommonComponents;
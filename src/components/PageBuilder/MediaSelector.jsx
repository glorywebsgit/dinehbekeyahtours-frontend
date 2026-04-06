import React, { useState, useEffect } from 'react';
import { 
  X, 
  Search, 
  Upload, 
  Image as ImageIcon, 
  Video, 
  FileText, 
  Download,
  Eye,
  Check
} from 'lucide-react';
import axios from 'axios';

import { API_BASE_URL, assetUrl } from '../../config';

const MediaSelector = ({ onSelect, onClose, selectedUrl = '' }) => {
  const [media, setMedia] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentFolder, setCurrentFolder] = useState('');
  const [selectedItem, setSelectedItem] = useState(null);

  useEffect(() => {
    fetchMedia();
  }, []);

  const fetchMedia = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/media/`);
      setMedia(response.data);
      
      // If there's a selectedUrl, find and set the selected item
      if (selectedUrl) {
        const selected = response.data.find(item => 
          assetUrl(item.file_path) === selectedUrl
        );
        if (selected) setSelectedItem(selected);
      }
    } catch (error) {
      console.error('Error fetching media:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredMedia = media.filter(item =>
    item.original_name.toLowerCase().includes(searchTerm.toLowerCase()) &&
    (currentFolder === '' || item.folder === currentFolder)
  );

  const folders = [...new Set(media.map(item => item.folder).filter(Boolean))];

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const getFileIcon = (mimeType) => {
    if (mimeType.startsWith('image/')) return ImageIcon;
    if (mimeType.startsWith('video/')) return Video;
    return FileText;
  };

  const handleSelect = () => {
    if (selectedItem) {
      const fullUrl = assetUrl(selectedItem.file_path);
      onSelect(fullUrl, selectedItem);
      onClose();
    }
  };

  const handleItemClick = (item) => {
    setSelectedItem(item);
  };

  if (loading) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center">
        <div className="bg-white rounded-lg p-8">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading media...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg max-w-6xl w-full max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b">
          <div>
            <h2 className="text-xl font-bold text-gray-900">Select Media</h2>
            <p className="text-sm text-gray-600">Choose an image or file from your media library</p>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content */}
        <div className="flex h-[70vh]">
          {/* Sidebar */}
          <div className="w-64 border-r bg-gray-50 p-4">
            {/* Search */}
            <div className="relative mb-4">
              <Search className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search files..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            {/* Folders */}
            <div className="space-y-1">
              <button
                onClick={() => setCurrentFolder('')}
                className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                  currentFolder === '' 
                    ? 'bg-blue-100 text-blue-700' 
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                📁 All Files
              </button>
              {folders.map(folder => (
                <button
                  key={folder}
                  onClick={() => setCurrentFolder(folder)}
                  className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                    currentFolder === folder 
                      ? 'bg-blue-100 text-blue-700' 
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  📁 {folder}
                </button>
              ))}
            </div>
          </div>

          {/* Media Grid */}
          <div className="flex-1 overflow-auto p-6">
            {filteredMedia.length === 0 ? (
              <div className="text-center py-12">
                <ImageIcon className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500">No media files found.</p>
                <p className="text-sm text-gray-400 mt-2">
                  Upload some files to get started.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                {filteredMedia.map((item) => {
                  const isSelected = selectedItem?.id === item.id;
                  const Icon = getFileIcon(item.mime_type);
                  
                  return (
                    <div
                      key={item.id}
                      onClick={() => handleItemClick(item)}
                      className={`relative group cursor-pointer rounded-lg overflow-hidden border-2 transition-all ${
                        isSelected 
                          ? 'border-blue-500 ring-2 ring-blue-200' 
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <div className="aspect-square flex items-center justify-center bg-gray-100">
                        {item.mime_type.startsWith('image/') ? (
                          <img
                            src={assetUrl(item.file_path)}
                            alt={item.original_name}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <Icon className="w-8 h-8 text-gray-400" />
                        )}
                      </div>
                      
                      {/* Selection indicator */}
                      {isSelected && (
                        <div className="absolute top-2 right-2 w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                          <Check className="w-4 h-4 text-white" />
                        </div>
                      )}
                      
                      {/* File info */}
                      <div className="p-2 bg-white">
                        <p className="text-xs font-medium text-gray-900 truncate">
                          {item.original_name}
                        </p>
                        <p className="text-xs text-gray-500">
                          {formatFileSize(item.file_size)}
                        </p>
                      </div>

                      {/* Hover actions */}
                      <div className="absolute inset-0 bg-black bg-opacity-50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center space-x-2">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            window.open(assetUrl(item.file_path), '_blank');
                          }}
                          className="p-2 bg-white rounded-full text-gray-700 hover:bg-gray-100"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <a
                          href={assetUrl(item.file_path)}
                          download={item.original_name}
                          onClick={(e) => e.stopPropagation()}
                          className="p-2 bg-white rounded-full text-gray-700 hover:bg-gray-100"
                        >
                          <Download className="w-4 h-4" />
                        </a>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between p-6 border-t bg-gray-50">
          <div className="text-sm text-gray-600">
            {selectedItem ? (
              <div>
                <p className="font-medium">{selectedItem.original_name}</p>
                <p className="text-xs">
                  {formatFileSize(selectedItem.file_size)} • {selectedItem.mime_type}
                </p>
                <p className="text-xs text-blue-600 mt-1">
                  URL: {assetUrl(selectedItem.file_path)}
                </p>
              </div>
            ) : (
              <p>Select a file to continue</p>
            )}
          </div>
          <div className="flex items-center space-x-3">
            <button
              onClick={onClose}
              className="px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleSelect}
              disabled={!selectedItem}
              className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              Select File
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MediaSelector;
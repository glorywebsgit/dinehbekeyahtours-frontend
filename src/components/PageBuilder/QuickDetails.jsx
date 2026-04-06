import { useState } from 'react';
import { Image, Calendar, Link, DollarSign, Clock, MapPin, User } from 'lucide-react';
import MediaSelector from './MediaSelector';
import { assetUrl } from '../../config';

const QuickDetails = ({ data, onChange }) => {
  const [showMediaSelector, setShowMediaSelector] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);

  const handleInputChange = (field, value) => {
    onChange({
      ...data,
      [field]: value
    });
  };

  const handleImageSelect = (media) => {
    setSelectedImage(media);
    handleInputChange('featured_image_id', media.id);
    handleInputChange('featured_image_url', assetUrl(media.file_path));
  };

  return (
    <div className="space-y-6">
      {/* Featured Image */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          <Image className="w-4 h-4 inline mr-2" />
          Featured Image
        </label>
        <div className="border-2 border-dashed border-gray-300 rounded-lg p-4">
          {selectedImage || data.featured_image_url ? (
            <div className="relative">
              <img
                src={selectedImage ? assetUrl(selectedImage.file_path) : data.featured_image_url}
                alt="Featured"
                className="w-full h-32 object-cover rounded"
              />
              <button
                onClick={() => {
                  setSelectedImage(null);
                  handleInputChange('featured_image_id', null);
                  handleInputChange('featured_image_url', '');
                }}
                className="absolute top-2 right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs"
              >
                ×
              </button>
            </div>
          ) : (
            <button
              onClick={() => setShowMediaSelector(true)}
              className="w-full text-center py-8 text-gray-500 hover:text-gray-700"
            >
              <Image className="w-8 h-8 mx-auto mb-2" />
              Click to select featured image
            </button>
          )}
          {(selectedImage || data.featured_image_url) && (
            <button
              onClick={() => setShowMediaSelector(true)}
              className="mt-2 text-sm text-blue-600 hover:text-blue-800"
            >
              Change Image
            </button>
          )}
        </div>
      </div>

      {/* Price */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          <DollarSign className="w-4 h-4 inline mr-2" />
          Price
        </label>
        <input
          type="number"
          step="0.01"
          value={data.price || ''}
          onChange={(e) => handleInputChange('price', e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          placeholder="0.00"
        />
      </div>

      {/* Duration */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          <Clock className="w-4 h-4 inline mr-2" />
          Duration
        </label>
        <input
          type="text"
          value={data.duration || ''}
          onChange={(e) => handleInputChange('duration', e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          placeholder="e.g., 2 hours, 1 day"
        />
      </div>

      {/* Age Requirement */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          <User className="w-4 h-4 inline mr-2" />
          Age Requirement
        </label>
        <input
          type="text"
          value={data.age || ''}
          onChange={(e) => handleInputChange('age', e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          placeholder="e.g., 18+, All ages"
        />
      </div>

      {/* Location */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          <MapPin className="w-4 h-4 inline mr-2" />
          Location
        </label>
        <input
          type="text"
          value={data.location || ''}
          onChange={(e) => handleInputChange('location', e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          placeholder="e.g., New York, Online"
        />
      </div>

      {/* Button Settings */}
      <div className="space-y-4">
        <h4 className="font-medium text-gray-900 flex items-center">
          <Link className="w-4 h-4 mr-2" />
          Call-to-Action Button
        </h4>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Button Label
          </label>
          <input
            type="text"
            value={data.button_label || ''}
            onChange={(e) => handleInputChange('button_label', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            placeholder="e.g., Book Now, Learn More"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Button URL
          </label>
          <input
            type="url"
            value={data.button_value || ''}
            onChange={(e) => handleInputChange('button_value', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            placeholder="https://example.com"
          />
        </div>
      </div>

      {/* Calendar Integration */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          <Calendar className="w-4 h-4 inline mr-2" />
          Calendar/Booking Widget
        </label>
        <textarea
          value={data.calendar_time_iframe || ''}
          onChange={(e) => handleInputChange('calendar_time_iframe', e.target.value)}
          rows={4}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          placeholder="Paste your calendar embed code here (iframe, script, etc.)"
        />
        <p className="text-xs text-gray-500 mt-1">
          Supports Calendly, Google Calendar, or any embed code
        </p>
      </div>

      {/* Short Description */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Short Description
        </label>
        <textarea
          value={data.short_description || ''}
          onChange={(e) => handleInputChange('short_description', e.target.value)}
          rows={3}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          placeholder="Brief description for quick details section"
        />
      </div>

      {/* Media Selector Modal */}
      <MediaSelector
        isOpen={showMediaSelector}
        onClose={() => setShowMediaSelector(false)}
        onSelect={handleImageSelect}
        selectedId={data.featured_image_id}
      />
    </div>
  );
};

export default QuickDetails;
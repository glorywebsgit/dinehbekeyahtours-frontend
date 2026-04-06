import { Search, FileText, BarChart3 } from 'lucide-react';

const SEOSettings = ({ data, onChange }) => {
  const handleInputChange = (field, value) => {
    onChange({
      ...data,
      [field]: value
    });
  };

  const titleLength = (data.seo_title || '').length;
  const descriptionLength = (data.seo_description || '').length;

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-2 mb-4">
        <Search className="w-5 h-5 text-blue-600" />
        <h3 className="text-lg font-semibold text-gray-900">SEO Settings</h3>
      </div>

      {/* SEO Title */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          SEO Title
        </label>
        <input
          type="text"
          value={data.seo_title || ''}
          onChange={(e) => handleInputChange('seo_title', e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          placeholder="Enter SEO title"
        />
        <div className="flex justify-between items-center mt-1">
          <p className="text-xs text-gray-500">
            Recommended: 50-60 characters
          </p>
          <span className={`text-xs ${
            titleLength > 60 ? 'text-red-500' : titleLength > 50 ? 'text-yellow-500' : 'text-green-500'
          }`}>
            {titleLength}/60
          </span>
        </div>
      </div>

      {/* SEO Description */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Meta Description
        </label>
        <textarea
          value={data.seo_description || ''}
          onChange={(e) => handleInputChange('seo_description', e.target.value)}
          rows={3}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          placeholder="Enter meta description"
        />
        <div className="flex justify-between items-center mt-1">
          <p className="text-xs text-gray-500">
            Recommended: 150-160 characters
          </p>
          <span className={`text-xs ${
            descriptionLength > 160 ? 'text-red-500' : descriptionLength > 150 ? 'text-yellow-500' : 'text-green-500'
          }`}>
            {descriptionLength}/160
          </span>
        </div>
      </div>

      {/* SEO Preview */}
      <div className="bg-gray-50 p-4 rounded-lg">
        <h4 className="text-sm font-medium text-gray-900 mb-3 flex items-center">
          <BarChart3 className="w-4 h-4 mr-2" />
          Search Engine Preview
        </h4>
        <div className="bg-white p-3 rounded border">
          <div className="text-blue-600 text-lg hover:underline cursor-pointer">
            {data.seo_title || data.title || 'Page Title'}
          </div>
          <div className="text-green-700 text-sm">
            {window.location.origin}/{data.slug || 'page-slug'}
          </div>
          <div className="text-gray-600 text-sm mt-1">
            {data.seo_description || 'Meta description will appear here...'}
          </div>
        </div>
      </div>

      {/* SEO Tips */}
      <div className="bg-blue-50 p-4 rounded-lg">
        <h4 className="text-sm font-medium text-blue-900 mb-2">SEO Tips</h4>
        <ul className="text-xs text-blue-800 space-y-1">
          <li>• Include your main keyword in the title</li>
          <li>• Write compelling meta descriptions that encourage clicks</li>
          <li>• Keep titles under 60 characters</li>
          <li>• Keep descriptions under 160 characters</li>
          <li>• Make each page's SEO title and description unique</li>
        </ul>
      </div>
    </div>
  );
};

export default SEOSettings;
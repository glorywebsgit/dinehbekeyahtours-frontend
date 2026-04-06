import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import PageBuilder from '../components/PageBuilder/PageBuilder';

import { API_BASE_URL, assetUrl } from '../config';


const EditPage = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [loading, setLoading] = useState(false);
  const [pageLoading, setPageLoading] = useState(true);
  const [pageData, setPageData] = useState(null);

  useEffect(() => {
    fetchPage();
  }, [id]);

  const fetchPage = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/pages/${id}`);
      setPageData(response.data);
    } catch (error) {
      console.error('Error fetching page:', error);
      alert('Error loading page');
      navigate('/admin/pages');
    } finally {
      setPageLoading(false);
    }
  };

  const handleSave = async (updatedPageData) => {
    setLoading(true);

    try {
      const completePageData = {
        ...updatedPageData,
        author_id: pageData.author_id
      };

      await axios.put(`${API_BASE_URL}/pages/${id}`, completePageData);
      navigate('/admin/pages');
    } catch (error) {
      console.error('Error updating page:', error);
      alert('Error updating page. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleBack = () => {
    navigate('/admin/pages');
  };

  // Parse template data to get content
  const parseTemplateData = (templateData) => {
    if (!templateData) {
      return { content: '' };
    }

    try {
      const parsed = JSON.parse(templateData);
      
      // Check if it's the new format with content
      if (parsed.content !== undefined) {
        return {
          content: parsed.content || ''
        };
      }
      
      return { content: '' };
    } catch (error) {
      console.error('Error parsing template data:', error);
      return { content: '' };
    }
  };

  if (pageLoading) {
    return (
      <div className="h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!pageData) {
    return (
      <div className="h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Page not found</h2>
          <button
            onClick={() => navigate('/admin/pages')}
            className="text-blue-600 hover:text-blue-800"
          >
            Go back to pages
          </button>
        </div>
      </div>
    );
  }

  // Get the content from template_data
  const { content } = parseTemplateData(pageData.content);
  console.log(content,"content")
  return (
    <div className="h-screen">
      <PageBuilder
        initialData={pageData.content || ''}
        onSave={handleSave}
        pageTitle={pageData.title}
        pageSlug={pageData.slug}
        onBack={handleBack}
        initialPageData={{
          title: pageData.title,
          slug: pageData.slug,
          content: content || pageData.content || '',
          status: pageData.status,
          seo_title: pageData.seo_title || '',
          seo_description: pageData.seo_description || '',
          featured_image_id: pageData.featured_image_id,
          featured_image_url: pageData.featured_image ? assetUrl(pageData.featured_image.file_path) : '',
          price: pageData.price || '',
          duration: pageData.duration || '',
          age: pageData.age || '',
          location: pageData.location || '',
          button_label: pageData.button_label || '',
          button_value: pageData.button_value || '',
          calendar_time_iframe: pageData.calendar_time_iframe || '',
          short_description: pageData.short_description || ''
        }}
      />
      {loading && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-700">Updating page...</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default EditPage;
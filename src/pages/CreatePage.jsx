// export default PageBuilder;
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { ArrowLeft } from 'lucide-react';

import { API_BASE_URL } from '../config';
import PageBuilder from '../components/PageBuilder/PageBuilder';


const CreatePage = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleSave = async (pageData) => {
    setLoading(true);

    try {
      const completePageData = {
        ...pageData,
        author_id: 1 // This should come from the current user
      };

      await axios.post(`${API_BASE_URL}/pages/`, completePageData);
      navigate('/admin/pages');
    } catch (error) {
      console.error('Error creating page:', error);
      alert('Error creating page. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleBack = () => {
    navigate('/admin/pages');
  };

  return (
    <div className="h-screen">
      <PageBuilder
        initialData=""
        onSave={handleSave}
        pageTitle="New Page"
        pageSlug="new-page"
        onBack={handleBack}
      />
      {loading && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-700">Saving page...</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default CreatePage;
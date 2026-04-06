// import React, { useState } from 'react';
// import { Save, ArrowLeft } from 'lucide-react';

// import { componentsAPI } from '../services/api';
// import RichTextEditor from './PageBuilder/RichTextEditor';

// const CommonComponentBuilder = ({ onBack, onSave }) => {
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState(null);

//   const [formData, setFormData] = useState({
//     name: '',
//     type: 'header',
//     content: '',
//     description: '',
//     is_common: true
//   });

//   const handleSave = async () => {
//     if (!formData.name || !formData.content) {
//       setError('Name and content are required.');
//       return;
//     }

//     try {
//       setLoading(true);
//       setError(null);
//       const newComponent = await componentsAPI.createComponent(formData);
//       onSave?.(newComponent);
//       if (onBack) onBack();
//     } catch (err) {
//       setError(err.message || 'Failed to save component');
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="h-screen flex flex-col bg-gradient-to-br from-gray-50 to-gray-100">
//       {/* Header */}
//       <div className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between shadow-sm">
//         <div className="flex items-center space-x-3">
//           <button
//             onClick={onBack}
//             className="px-3 py-2 text-gray-600 hover:text-gray-900 flex items-center space-x-2 hover:bg-gray-100 rounded-lg transition-colors"
//           >
//             <ArrowLeft className="w-4 h-4" />
//             <span>Back</span>
//           </button>

//           <div>
//             <h1 className="text-xl font-bold text-gray-900">Create Common Component</h1>
//             <p className="text-sm text-gray-600">Build reusable shared sections like header, footer, etc.</p>
//           </div>
//         </div>

//         <button
//           onClick={handleSave}
//           disabled={loading || !formData.name || !formData.content}
//           className="px-6 py-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg hover:from-blue-700 hover:to-blue-800 flex items-center space-x-2 font-medium transition-all shadow-sm"
//         >
//           <Save className="w-4 h-4" />
//           <span>{loading ? 'Saving...' : 'Save Component'}</span>
//         </button>
//       </div>

//       {/* Main Area */}
//       <div className="flex-1 flex overflow-hidden">
//         {/* Sidebar */}
//         <div className="w-80 bg-white border-r border-gray-200 p-6 space-y-6">
//           <div>
//             <label className="block text-sm font-semibold text-gray-700 mb-2">Component Name</label>
//             <input
//               type="text"
//               value={formData.name}
//               onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
//               className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
//               placeholder="e.g., Main Header"
//             />
//           </div>

//           <div>
//             <label className="block text-sm font-semibold text-gray-700 mb-2">Component Type</label>
//             <select
//               value={formData.type}
//               onChange={(e) => setFormData(prev => ({ ...prev, type: e.target.value }))}
//               className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
//             >
//               <option value="header">Header</option>
//               <option value="footer">Footer</option>
//               <option value="navigation">Navigation</option>
//               <option value="sidebar">Sidebar</option>
//             </select>
//           </div>

//           <div>
//             <label className="block text-sm font-semibold text-gray-700 mb-2">Description</label>
//             <textarea
//               value={formData.description}
//               onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
//               rows={3}
//               className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
//               placeholder="What is this component for?"
//             />
//           </div>

//           <div className="flex items-center space-x-2">
//             <input
//               type="checkbox"
//               checked={formData.is_common}
//               onChange={(e) => setFormData(prev => ({ ...prev, is_common: e.target.checked }))}
//               className="w-4 h-4 text-blue-600 border-gray-300 rounded"
//             />
//             <label className="text-sm text-gray-700 font-medium">Mark as common component</label>
//           </div>

//           {error && (
//             <div className="text-sm text-red-600 bg-red-50 p-2 rounded border border-red-200">
//               {error}
//             </div>
//           )}
//         </div>

//         {/* Rich Text Editor */}
//         <div className="flex-1 overflow-auto p-6">
//           <RichTextEditor
//             value={formData.content}
//             onChange={(content) => setFormData(prev => ({ ...prev, content }))}
//             placeholder="Design your component visually with Tailwind, HTML, or JavaScript..."
//             height="calc(100vh - 180px)"
//           />
//         </div>
//       </div>
//     </div>
//   );
// };

// export default CommonComponentBuilder;


import React, { useState } from 'react';
import { Save, ArrowLeft } from 'lucide-react';
import { componentsAPI } from '../services/api';
import RichTextEditor from './PageBuilder/RichTextEditor';
 
const CommonComponentBuilder = ({ onBack, onSave, initialComponentData = null }) => {
  const isEditing = Boolean(initialComponentData);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
 
  const [formData, setFormData] = useState({
    name: initialComponentData?.name || '',
    type: initialComponentData?.type || 'header',
    content: initialComponentData?.content || '',
    description: initialComponentData?.description || '',
    is_common: initialComponentData?.is_common ?? true,
    is_active: initialComponentData?.is_active ?? true,
  });
 
  const handleSave = async () => {
    if (!formData.name || !formData.content) {
      setError('Component Name and Content are required.');
      return;
    }
    try {
      setLoading(true);
      setError(null);
 
      const savedComp = isEditing
        ? await componentsAPI.updateComponent(initialComponentData.id, formData)
        : await componentsAPI.createComponent(formData);
 
      onSave?.(savedComp);
      onBack?.();
    } catch (err) {
      const msg = err.response?.data?.detail || err.message || 'Failed to save component.';
      setError(msg);
      console.error("Save error:", err);
    } finally {
      setLoading(false);
    }
  };
 
  return (
    <div className="h-screen flex flex-col bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header */}
      <div className="bg-white border-b px-6 py-4 flex items-center justify-between shadow-sm">
        <div className="flex items-center space-x-3">
          <button
            onClick={onBack}
            className="px-3 py-2 text-gray-600 flex items-center hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back</span>
          </button>
          <div>
            <h1 className="text-xl font-bold text-gray-900">
              {isEditing ? 'Edit Common Component' : 'Create Common Component'}
            </h1>
            <p className="text-sm text-gray-600">
              {isEditing
                ? 'Update this reusable shared section.'
                : 'Build a reusable shared section like header, footer, etc.'}
            </p>
          </div>
        </div>
        <button
          onClick={handleSave}
          disabled={loading || !formData.name || !formData.content}
          className="px-6 py-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg hover:from-blue-700 hover:to-blue-800 flex items-center space-x-2 font-medium"
        >
          <Save className="w-4 h-4" />
          <span>{loading ? 'Saving…' : isEditing ? 'Update Component' : 'Save Component'}</span>
        </button>
      </div>
 
      {/* Main Body */}
      <div className="flex-1 flex overflow-hidden">
        <div className="w-80 bg-white border-r p-6 space-y-6">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Component Name</label>
            <input
              type="text"
              value={formData.name}
              onChange={e => setFormData(prev => ({ ...prev, name: e.target.value }))}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              placeholder="e.g., Main Header"
            />
          </div>
 
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Component Type</label>
            <select
              value={formData.type}
              onChange={e => setFormData(prev => ({ ...prev, type: e.target.value }))}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            >
              <option value="header">Header</option>
              <option value="footer">Footer</option>
              <option value="navigation">Navigation</option>
              <option value="sidebar">Sidebar</option>
            </select>
          </div>
 
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Description</label>
            <textarea
              value={formData.description}
              onChange={e => setFormData(prev => ({ ...prev, description: e.target.value }))}
              rows={3}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              placeholder="What is this component for?"
            />
          </div>
 
          <div className="flex items-center space-x-2">
            <input
              type="checkbox"
              checked={formData.is_common}
              onChange={e => setFormData(prev => ({ ...prev, is_common: e.target.checked }))}
              className="w-4 h-4 text-blue-600 border-gray-300 rounded"
            />
            <label className="text-sm text-gray-700 font-medium">Mark as common component</label>
          </div>
 
          {error && (
            <div className="text-sm text-red-600 bg-red-50 p-2 rounded border border-red-200">
              {error}
            </div>
          )}
        </div>
 
        <div className="flex-1 overflow-auto p-6">
          <RichTextEditor
            value={formData.content}
            onChange={content => setFormData(prev => ({ ...prev, content }))}
            placeholder="Design visually with Tailwind, HTML, or JavaScript..."
            height="calc(100vh - 180px)"
          />
        </div>
      </div>
    </div>
  );
};
 
export default CommonComponentBuilder;
// import React, { useState } from 'react';
// import { Save, ArrowLeft } from 'lucide-react';
// import { componentsAPI } from '../services/api';
// import RichTextEditor from './PageBuilder/RichTextEditor';

// const CommonComponentBuilder = ({ onBack, onSave, initialComponentData = null }) => {
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState(null);

//   const [formData, setFormData] = useState({
//     name: initialComponentData?.name || '',
//     type: initialComponentData?.type || 'header',
//     content: initialComponentData?.content || '',
//     description: initialComponentData?.description || '',
//     is_common: initialComponentData?.is_common ?? true,
//     is_active: initialComponentData?.is_active ?? true,
//   });
  
//   const isEditing = !!initialComponentData;

//   const handleSave = async () => {
//     if (!formData.name || !formData.content) {
//       setError('Component Name and Content are required.');
//       return;
//     }

//     try {
//       setLoading(true);
//       setError(null);
      
//       let savedComponent;
//       if (isEditing) {
//         savedComponent = await componentsAPI.updateComponent(initialComponentData.id, formData);
//       } else {
//         savedComponent = await componentsAPI.createComponent(formData);
//       }

//       onSave?.(savedComponent);
//       if (onBack) onBack();

//     } catch (err) {
//       // THIS IS THE IMPORTANT CHANGE: Display the specific error from the backend
//       const errorMessage = err.response?.data?.detail || err.message || 'Failed to save component. Please try again.';
//       setError(errorMessage);
//       console.error("Save error:", err);
//     } finally {
//       setLoading(false);
//     }
//   };
  
//   // The rest of your component's JSX remains exactly the same.
//   // ... Paste your existing CommonComponentBuilder JSX here ...
//   return (
//       // ... your existing JSX ...
//           <div className="h-screen flex flex-col bg-gradient-to-br from-gray-50 to-gray-100">
//       {/* Header */}
//       <div className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between shadow-sm">
//         <div className="flex items-center space-x-3">
//           <button
//             onClick={onBack}
//             className="px-3 py-2 text-gray-600 hover:text-gray-900 flex items-center space-x-2 hover:bg-gray-100 rounded-lg transition-colors"
//           >
//             <ArrowLeft className="w-4 h-4" />
//             <span>Back</span>
//           </button>

//           <div>
//             <h1 className="text-xl font-bold text-gray-900">Create Common Component</h1>
//             <p className="text-sm text-gray-600">Build reusable shared sections like header, footer, etc.</p>
//           </div>
//         </div>

//         <button
//           onClick={handleSave}
//           disabled={loading || !formData.name || !formData.content}
//           className="px-6 py-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg hover:from-blue-700 hover:to-blue-800 flex items-center space-x-2 font-medium transition-all shadow-sm"
//         >
//           <Save className="w-4 h-4" />
//           <span>{loading ? 'Saving...' : 'Save Component'}</span>
//         </button>
//       </div>

//       {/* Main Area */}
//       <div className="flex-1 flex overflow-hidden">
//         {/* Sidebar */}
//         <div className="w-80 bg-white border-r border-gray-200 p-6 space-y-6">
//           <div>
//             <label className="block text-sm font-semibold text-gray-700 mb-2">Component Name</label>
//             <input
//               type="text"
//               value={formData.name}
//               onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
//               className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
//               placeholder="e.g., Main Header"
//             />
//           </div>

//           <div>
//             <label className="block text-sm font-semibold text-gray-700 mb-2">Component Type</label>
//             <select
//               value={formData.type}
//               onChange={(e) => setFormData(prev => ({ ...prev, type: e.target.value }))}
//               className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
//             >
//               <option value="header">Header</option>
//               <option value="footer">Footer</option>
//               <option value="navigation">Navigation</option>
//               <option value="sidebar">Sidebar</option>
//             </select>
//           </div>

//           <div>
//             <label className="block text-sm font-semibold text-gray-700 mb-2">Description</label>
//             <textarea
//               value={formData.description}
//               onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
//               rows={3}
//               className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
//               placeholder="What is this component for?"
//             />
//           </div>

//           <div className="flex items-center space-x-2">
//             <input
//               type="checkbox"
//               checked={formData.is_common}
//               onChange={(e) => setFormData(prev => ({ ...prev, is_common: e.target.checked }))}
//               className="w-4 h-4 text-blue-600 border-gray-300 rounded"
//             />
//             <label className="text-sm text-gray-700 font-medium">Mark as common component</label>
//           </div>

//           {error && (
//             <div className="text-sm text-red-600 bg-red-50 p-2 rounded border border-red-200">
//               {error}
//             </div>
//           )}
//         </div>

//         {/* Rich Text Editor */}
//         <div className="flex-1 overflow-auto p-6">
//           <RichTextEditor
//             value={formData.content}
//             onChange={(content) => setFormData(prev => ({ ...prev, content }))}
//             placeholder="Design your component visually with Tailwind, HTML, or JavaScript..."
//             height="calc(100vh - 180px)"
//           />
//         </div>
//       </div>
//     </div>
//   );
// };

// export default CommonComponentBuilder;
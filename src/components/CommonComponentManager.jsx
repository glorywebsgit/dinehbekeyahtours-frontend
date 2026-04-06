// import React, { useState, useEffect } from 'react';
// import { Eye } from 'lucide-react';

// import { componentsAPI } from '../services/api';
// import CommonComponentBuilder from './CommonComponentBuilder';

// const CommonComponentManager = () => {
//   const [components, setComponents] = useState([]);
//   const [showBuilder, setShowBuilder] = useState(false);
//   const [error, setError] = useState(null);

//   const fetchComponents = async () => {
//     try {
//       const data = await componentsAPI.getComponents();
//       setComponents(data.filter(c => c.is_common));
//     } catch (err) {
//       console.error("Error loading components:", err);
//       setError(err.message || "Failed to load components.");
//     }
//   };

//   useEffect(() => {
//     fetchComponents();
//   }, []);

//   const handleNewComponent = (component) => {
//     setShowBuilder(false);
//     fetchComponents();
//   };

//   const openViewer = (slugOrId) => {
//     window.open(`/components/view/${slugOrId}`, '_blank');
//   };

//   if (showBuilder) {
//     return <CommonComponentBuilder onBack={() => setShowBuilder(false)} onSave={handleNewComponent} />;
//   }

//   return (
//     <div className="p-6">
//       <div className="flex justify-between items-center mb-6">
//         <h2 className="text-2xl font-bold text-gray-800">Common Components</h2>
//         <button
//           className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
//           onClick={() => setShowBuilder(true)}
//         >
//           + Create Component
//         </button>
//       </div>

//       {error && <div className="text-red-600 mb-4">{error}</div>}

//       <div className="space-y-6">
//         {components.map((comp) => (
//           <div
//             key={comp.id}
//             className="bg-white shadow rounded-xl p-6 border border-gray-200"
//           >
//             <div className="flex justify-between items-start mb-4">
//               <div>
//                 <h3 className="text-xl font-semibold text-gray-800">{comp.name}</h3>
//                 <p className="text-sm text-gray-500">{comp.type}</p>
//               </div>
//               <button
//                 onClick={() => openViewer(comp.slug || comp.id)}
//                 className="flex items-center space-x-1 px-3 py-2 text-sm text-blue-600 hover:underline"
//               >
//                 <Eye className="w-4 h-4" />
//                 <span>View</span>
//               </button>
//             </div>

//             <div
//               className="prose prose-sm max-w-none tailwind-content"
//               dangerouslySetInnerHTML={{ __html: comp.content }}
//             />
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default CommonComponentManager;

import React, { useState, useEffect } from 'react';
import { Eye, Edit2, Trash2 } from 'lucide-react';
import { componentsAPI } from '../services/api';
import CommonComponentBuilder from './CommonComponentBuilder';
 
const CommonComponentManager = () => {
  const [components, setComponents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editingComponent, setEditingComponent] = useState(null);
 
  const fetchComponents = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await componentsAPI.getComponents();
      setComponents(data);
    } catch (err) {
      console.error("Error loading components:", err);
      setError(err.response?.data?.detail || err.message || "Failed to load components.");
    } finally {
      setLoading(false);
    }
  };
 
  useEffect(() => {
    fetchComponents();
  }, []);
 
  const handleNewComponent = (comp) => {
    setEditingComponent(null);
    fetchComponents();
  };
 
  const handleDelete = async (comp) => {
    if (window.confirm(`Are you sure you want to delete "${comp.name}"?`)) {
      try {
        await componentsAPI.deleteComponent(comp.id);
        fetchComponents();
      } catch (err) {
        console.error("Delete failed:", err);
        setError(err.response?.data?.detail || err.message || "Delete failed.");
      }
    }
  };
 
  const openViewer = (slugOrId) => {
    window.open(`/admin/components/view/${slugOrId}`, '_blank');
  };
 
  if (editingComponent) {
    return (
      <CommonComponentBuilder
        initialComponentData={editingComponent}
        onBack={() => setEditingComponent(null)}
        onSave={handleNewComponent}
      />
    );
  }
 
  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="flex justify-between items-center mb-6 pb-4 border-b border-gray-200">
        <h2 className="text-2xl font-bold text-gray-800">Component Manager</h2>
        <button
          onClick={() => setEditingComponent(null)}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 shadow"
        >
          + Create New Component
        </button>
      </div>
 
      {error && <div className="bg-red-100 text-red-700 p-3 rounded-lg mb-4">{error}</div>}
      {loading && <p>Loading components…</p>}
 
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {!loading && components.length === 0 && <p>No components found. Create one to get started!</p>}
 
        {components.map(comp => (
          <div key={comp.id} className="bg-white shadow-lg rounded-xl flex flex-col overflow-hidden border">
            <div className="p-4 border-b">
              <h3 className="text-lg font-semibold text-gray-900 truncate">{comp.name}</h3>
              <div className="flex items-center justify-between text-sm text-gray-500 mt-1">
                <span className="bg-gray-100 text-gray-700 px-2 py-0.5 rounded-full font-mono">{comp.type}</span>
                {comp.is_common && <span className="bg-green-100 text-green-800 px-2 py-0.5 rounded-full">Common</span>}
              </div>
            </div>
 
            <div className="h-48 bg-gray-100 flex-grow">
              <iframe
                srcDoc={`<!DOCTYPE html>
                  <html><head><script src="https://cdn.tailwindcss.com"></script><script src="https://unpkg.com/lucide@latest"></script>
                  <style>body{margin:0;padding:0;overflow:hidden;}</style></head>
                  <body>${comp.content}<script>if(window.lucide){window.lucide.createIcons();}</script></body></html>`}
                title={`Preview of ${comp.name}`}
                className="w-full h-full border-0"
                sandbox="allow-scripts allow-same-origin"
              />
            </div>
 
            <div className="p-4 bg-gray-50 border-t flex justify-between items-center">
              <div className="flex space-x-2">
                <button
                  onClick={() => setEditingComponent(comp)}
                  className="px-3 py-1 text-sm text-yellow-600 bg-yellow-50 hover:bg-yellow-100 rounded"
                >
                  <Edit2 className="w-4 h-4 inline-block mr-1" /> Edit
                </button>
                <button
                  onClick={() => handleDelete(comp)}
                  className="px-3 py-1 text-sm text-red-600 bg-red-50 hover:bg-red-100 rounded"
                >
                  <Trash2 className="w-4 h-4 inline-block mr-1" /> Delete
                </button>
              </div>
              <button
                onClick={() => openViewer(comp.slug || comp.id)}
                className="flex items-center space-x-1 px-3 py-1 text-sm text-blue-600 hover:underline"
              >
                <Eye className="w-4 h-4" />
                <span>View</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
 
export default CommonComponentManager;
// import React, { useState, useEffect } from 'react';
// import { Eye } from 'lucide-react';

// import { componentsAPI } from '../services/api';
// import CommonComponentBuilder from './CommonComponentBuilder';

// const CommonComponentManager = () => {
//   const [components, setComponents] = useState([]);
//   const [showBuilder, setShowBuilder] = useState(false);
//   const [error, setError] = useState(null);

//   const fetchComponents = async () => {
//     try {
//       const data = await componentsAPI.getComponents();
//       // You might want to show all components, not just common ones, in a manager
//       // Or create separate managers. For now, showing all.
//       setComponents(data); 
//     } catch (err) {
//       console.error("Error loading components:", err);
//       setError(err.message || "Failed to load components.");
//     }
//   };

//   useEffect(() => {
//     fetchComponents();
//   }, []);

//   const handleNewComponent = () => {
//     setShowBuilder(false);
//     fetchComponents(); // Re-fetch the list after a new one is saved
//   };

//   const openViewer = (slugOrId) => {
//     // The viewer page needs to be set up to handle this route
//     window.open(`/admin/components/view/${slugOrId}`, '_blank');
//   };
  
//   // Helper to create a styled iframe preview
//   const generateComponentPreview = (htmlContent) => {
//     return `
//       <!DOCTYPE html>
//       <html>
//         <head>
//           <script src="https://cdn.tailwindcss.com"></script>
//           <script src="https://unpkg.com/lucide@latest"></script>
//           <style>
//             /* Prevents scrollbars in the small preview iframe */
//             body { margin: 0; padding: 0; overflow: hidden; } 
//           </style>
//         </head>
//         <body>
//           ${htmlContent}
//           <script>
//             // Initialize icons if any are used in the component
//             if(window.lucide) { window.lucide.createIcons(); }
//           </script>
//         </body>
//       </html>
//     `;
//   };

//   if (showBuilder) {
//     return <CommonComponentBuilder onBack={() => setShowBuilder(false)} onSave={handleNewComponent} />;
//   }

//   return (
//     <div className="p-6 bg-gray-50 min-h-screen">
//       <div className="flex justify-between items-center mb-6 pb-4 border-b border-gray-200">
//         <h2 className="text-2xl font-bold text-gray-800">Component Manager</h2>
//         <button
//           className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 shadow-sm"
//           onClick={() => setShowBuilder(true)}
//         >
//           + Create New Component
//         </button>
//       </div>

//       {error && <div className="bg-red-100 text-red-700 p-3 rounded-lg mb-4">{error}</div>}

//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//         {components.length > 0 ? components.map((comp) => (
//           <div
//             key={comp.id}
//             className="bg-white shadow-lg rounded-xl overflow-hidden border border-gray-200 flex flex-col"
//           >
//             <div className="p-4 border-b border-gray-200">
//               <h3 className="text-lg font-semibold text-gray-900 truncate">{comp.name}</h3>
//               <div className="flex items-center justify-between text-sm text-gray-500 mt-1">
//                 <span className="bg-gray-100 text-gray-700 px-2 py-0.5 rounded-full font-mono">{comp.type}</span>
//                 {comp.is_common && <span className="bg-green-100 text-green-800 px-2 py-0.5 rounded-full">Common</span>}
//               </div>
//             </div>
            
//             {/* --- REPLACED dangerous... with an iframe for correct styling --- */}
//             <div className="h-48 bg-gray-100 w-full flex-grow">
//               <iframe
//                 srcDoc={generateComponentPreview(comp.content)}
//                 title={`Preview of ${comp.name}`}
//                 className="w-full h-full border-0"
//                 sandbox="allow-scripts allow-same-origin"
//               />
//             </div>
            
//             <div className="p-4 bg-gray-50 border-t border-gray-200 flex justify-end">
//               <button
//                 onClick={() => openViewer(comp.slug || comp.id)} // Using ID is more reliable
//                 className="flex items-center space-x-1 px-4 py-2 text-sm text-blue-600 font-medium hover:bg-blue-100 rounded-lg transition-colors"
//               >
//                 <Eye className="w-4 h-4" />
//                 <span>View Full</span>
//               </button>
//             </div>
//           </div>
//         )) : <p>No components found. Create one to get started!</p>}
//       </div>
//     </div>
//   );
// };

// export default CommonComponentManager;
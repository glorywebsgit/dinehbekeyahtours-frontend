// import React, { useEffect, useState } from 'react';
// import { useParams } from 'react-router-dom';
// import { componentsAPI } from '../services/api';

// const ComponentViewer = () => {
//   const { slug } = useParams();
//   const [component, setComponent] = useState(null);
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     const fetchComponent = async () => {
//       try {
//         const data = await componentsAPI.getComponentBySlug(slug);
//         setComponent(data);
//       } catch (err) {
//         setError('Component not found');
//       }
//     };

//     fetchComponent();
//   }, [slug]);

//   if (error) {
//     return <div className="text-center text-red-600 mt-10">{error}</div>;
//   }

//   if (!component) {
//     return <div className="text-center mt-10">Loading component...</div>;
//   }

//   return (
//     <div className="p-8">
//       <h1 className="text-2xl font-bold mb-4">{component.name}</h1>
//       <div
//         className="tailwind-content prose max-w-full"
//         dangerouslySetInnerHTML={{ __html: component.content }}
//       />
//     </div>
//   );
// };

// export default ComponentViewer;

import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { componentsAPI } from '../services/api';

const ComponentViewer = () => {
  // Assuming the route is /components/view/:id
  const { id:id } = useParams(); 
  const [component, setComponent] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    console.log(id,"id")
    
    const fetchComponent = async () => {
      try {
        // Fetching by ID is more reliable than by slug
        const data = await componentsAPI.getComponentBySlug(id); 
        setComponent(data);
        console.log(component,"component")
      } catch (err) {
        console.error("Error fetching component:", err);
        setError('Component not found');
      }
    };

    fetchComponent();
  }, [id]);
  
  // This function generates the full HTML needed for the iframe
  const generateFullComponentHTML = () => {
    if (!component) return '';
    
    return `
      <!DOCTYPE html>
      <html lang="en">
        <head>
          <meta charset="UTF-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>Viewing: ${component.name}</title>
          <script src="https://cdn.tailwindcss.com"></script>
          <script src="https://unpkg.com/lucide@latest"></script>
        </head>
        <body class="bg-gray-100">
          ${component.content}
          <script>
            // Initialize icons or any other JS the component might need
            if(window.lucide) { window.lucide.createIcons(); }
          </script>
        </body>
      </html>
    `;
  };

  if (error) {
    return (
      <div className="text-center p-12">
        <h1 className="text-4xl font-bold">404 - Not Found</h1>
        <p className="mt-4">{error}</p>
        <Link to="/admin/components" className="text-blue-600 hover:underline mt-6 inline-block">Back to Component Manager</Link>
      </div>
    );
  }

  if (!component) {
    return <div className="text-center mt-10">Loading component...</div>;
  }

  // Use an iframe to render the component in isolation with its own styles
  return (
    <div style={{ width: '100vw', height: '100vh', margin: 0, padding: 0 }}>
      <iframe
        srcDoc={generateFullComponentHTML()}
        style={{ width: '100%', height: '100%', border: 'none' }}
        title={`Component Viewer: ${component.name}`}
        sandbox="allow-scripts allow-same-origin"
      />
    </div>
  );
};

export default ComponentViewer;
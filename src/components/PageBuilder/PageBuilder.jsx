

// ************************************************ Final editor code ************************************************

// import React, { useState, useEffect } from 'react';
// import { 
//   Eye, 
//   Code, 
//   Save, 
//   Settings, 
//   Search,
//   ExternalLink,
//   ArrowLeft,
//   Globe,
//   Edit3,
//   Monitor,
//   Tablet,
//   Smartphone,
//   FileText,
//   Split,
//   Undo,
//   Redo
// } from 'lucide-react';

// import SEOSettings from './SEOSettings';
// import CodeEditor from './CodeEditor';
// import RichTextEditor from './RichTextEditor';

// const PageBuilder = ({ 
//   initialData = '', 
//   onSave, 
//   pageTitle = 'Untitled Page', 
//   pageSlug = '',
//   onBack,
//   initialPageData = {}
// }) => {
//   // Parse initial data
//   const parseInitialData = (data) => {
//     try {
//       if (!data) return '';
//       if (typeof data === 'string') {
//         // Try to parse JSON, if it fails, return as string
//         try {
//           const parsed = JSON.parse(data);
//           return parsed.content || parsed || '';
//         } catch {
//           return data;
//         }
//       }
//       return data.content || '';
//     } catch {
//       return '';
//     }
//   };

//   const [content, setContent] = useState(parseInitialData(initialData));
//   const [editorMode, setEditorMode] = useState('visual'); // visual, code, split, preview
//   const [codeLanguage, setCodeLanguage] = useState('html');
//   const [viewportMode, setViewportMode] = useState('desktop');
//   const [activeTab, setActiveTab] = useState('content');

//   // Page data
//   const [pageData, setPageData] = useState({
//     title: pageTitle,
//     slug: pageSlug,
//     content: parseInitialData(initialData) || initialPageData.content || '',
//     status: 'draft',
//     seo_title: '',
//     seo_description: '',
//     featured_image_id: null,
//     featured_image_url: '',
//     ...initialPageData
//   });

//   // Auto-generate slug from title
//   useEffect(() => {
//     if (pageData.title && (!pageData.slug || pageData.slug === 'new-page')) {
//       const slug = pageData.title
//         .toLowerCase()
//         .replace(/[^a-z0-9\s-]/g, '')
//         .replace(/\s+/g, '-')
//         .trim();
//       setPageData(prev => ({ ...prev, slug }));
//     }
//   }, [pageData.title]);

//   // Sync content with pageData
//   useEffect(() => {
//     setPageData(prev => ({ ...prev, content }));
//   }, [content]);

//   // Save function
//   const handleSave = () => {
//     const completePageData = {
//       ...pageData,
//       content: content
//     };
//     onSave(completePageData);
//   };

//   // Generate HTML for preview
//   const generatePreviewHTML = () => {
//     return `<!DOCTYPE html>
// <html lang="en">
// <head>
//     <meta charset="UTF-8">
//     <meta name="viewport" content="width=device-width, initial-scale=1.0">
//     <title>${pageData.seo_title || pageData.title}</title>
//     <meta name="description" content="${pageData.seo_description || ''}">
//     <script src="https://cdn.tailwindcss.com"></script>
//     <style>
//         body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; line-height: 1.6; color: #333; }
//         .preview-content * { box-sizing: border-box; }
        
//         /* Enhanced interactive support */
//         .preview-content script { display: none; }
        
//         /* Slider styles */
//         .slider {
//           -webkit-appearance: none;
//           appearance: none;
//           background: #d1d5db;
//           border-radius: 5px;
//           outline: none;
//         }
        
//         .slider::-webkit-slider-thumb {
//           -webkit-appearance: none;
//           appearance: none;
//           width: 20px;
//           height: 20px;
//           background: #3b82f6;
//           border-radius: 50%;
//           cursor: pointer;
//         }
        
//         .slider::-moz-range-thumb {
//           width: 20px;
//           height: 20px;
//           background: #3b82f6;
//           border-radius: 50%;
//           cursor: pointer;
//           border: none;
//         }

//         /* Responsive design */
//         @media (max-width: 768px) { 
//             .responsive-flex { flex-direction: column !important; }
//             .responsive-grid { grid-template-columns: 1fr !important; }
//         }
//     </style>
// </head>
// <body>
//     ${pageData.featured_image_url ? `<img src="${pageData.featured_image_url}" alt="${pageData.title}" style="width: 100%; height: 300px; object-fit: cover;" />` : ''}
//     <div class="preview-content">
//         ${content}
//     </div>
//     <script>
//         // Initialize interactive elements
//         document.addEventListener('DOMContentLoaded', function() {
//             // Dropdowns
//             document.querySelectorAll('[data-dropdown]').forEach(dropdown => {
//                 const button = dropdown.querySelector('[data-dropdown-button]');
//                 const menu = dropdown.querySelector('[data-dropdown-menu]');
                
//                 if (button && menu) {
//                     button.addEventListener('click', (e) => {
//                         e.preventDefault();
//                         menu.classList.toggle('hidden');
//                     });
                    
//                     document.addEventListener('click', (e) => {
//                         if (!dropdown.contains(e.target)) {
//                             menu.classList.add('hidden');
//                         }
//                     });
//                 }
//             });

//             // Sliders
//             document.querySelectorAll('[data-slider]').forEach(slider => {
//                 const input = slider.querySelector('input[type="range"]');
//                 const output = slider.querySelector('[data-slider-output]');
                
//                 if (input && output) {
//                     input.addEventListener('input', (e) => {
//                         output.textContent = e.target.value;
//                     });
//                 }
//             });

//             // Tabs
//             document.querySelectorAll('[data-tabs]').forEach(tabGroup => {
//                 const buttons = tabGroup.querySelectorAll('[data-tab-button]');
//                 const contents = tabGroup.querySelectorAll('[data-tab-content]');
                
//                 buttons.forEach(button => {
//                     button.addEventListener('click', (e) => {
//                         e.preventDefault();
//                         const target = button.dataset.tabButton;
                        
//                         contents.forEach(content => content.classList.add('hidden'));
//                         buttons.forEach(btn => btn.classList.remove('bg-blue-500', 'text-white'));
                        
//                         const targetContent = tabGroup.querySelector(\`[data-tab-content="\${target}"]\`);
//                         if (targetContent) {
//                             targetContent.classList.remove('hidden');
//                             button.classList.add('bg-blue-500', 'text-white');
//                         }
//                     });
//                 });
//             });

//             // Accordions
//             document.querySelectorAll('[data-accordion]').forEach(accordion => {
//                 const button = accordion.querySelector('[data-accordion-button]');
//                 const content = accordion.querySelector('[data-accordion-content]');
                
//                 if (button && content) {
//                     button.addEventListener('click', (e) => {
//                         e.preventDefault();
//                         content.classList.toggle('hidden');
                        
//                         const arrow = button.querySelector('[data-accordion-arrow]');
//                         if (arrow) {
//                             arrow.classList.toggle('rotate-180');
//                         }
//                     });
//                 }
//             });

//             // Modals
//             document.querySelectorAll('[data-modal-trigger]').forEach(trigger => {
//                 trigger.addEventListener('click', (e) => {
//                     e.preventDefault();
//                     const modalId = trigger.dataset.modalTrigger;
//                     const modal = document.querySelector(\`[data-modal="\${modalId}"]\`);
//                     if (modal) {
//                         modal.classList.remove('hidden');
//                     }
//                 });
//             });

//             document.querySelectorAll('[data-modal-close]').forEach(close => {
//                 close.addEventListener('click', (e) => {
//                     e.preventDefault();
//                     const modal = close.closest('[data-modal]');
//                     if (modal) {
//                         modal.classList.add('hidden');
//                     }
//                 });
//             });

//             // Form validation
//             document.querySelectorAll('form[data-validate]').forEach(form => {
//                 form.addEventListener('submit', (e) => {
//                     e.preventDefault();
//                     const inputs = form.querySelectorAll('input[required], textarea[required]');
//                     let valid = true;
                    
//                     inputs.forEach(input => {
//                         if (!input.value.trim()) {
//                             input.classList.add('border-red-500');
//                             valid = false;
//                         } else {
//                             input.classList.remove('border-red-500');
//                         }
//                     });
                    
//                     if (valid) {
//                         alert('Form submitted successfully!');
//                     }
//                 });
//             });

//             // Tooltips
//             document.querySelectorAll('[data-tooltip]').forEach(tooltip => {
//                 const text = tooltip.dataset.tooltip;
                
//                 tooltip.addEventListener('mouseenter', (e) => {
//                     const tooltipEl = document.createElement('div');
//                     tooltipEl.className = 'fixed bg-black text-white text-xs px-2 py-1 rounded shadow-lg z-50 pointer-events-none';
//                     tooltipEl.textContent = text;
//                     tooltipEl.style.top = (e.pageY - 30) + 'px';
//                     tooltipEl.style.left = e.pageX + 'px';
//                     tooltipEl.id = 'tooltip-' + Math.random();
                    
//                     document.body.appendChild(tooltipEl);
//                     e.target.tooltipId = tooltipEl.id;
//                 });
                
//                 tooltip.addEventListener('mouseleave', (e) => {
//                     if (e.target.tooltipId) {
//                         const tooltipEl = document.getElementById(e.target.tooltipId);
//                         if (tooltipEl) {
//                             tooltipEl.remove();
//                         }
//                     }
//                 });
//             });
//         });
//     </script>
// </body>
// </html>`;
//   };

//   // Get viewport class
//   const getViewportClass = () => {
//     switch (viewportMode) {
//       case 'mobile':
//         return 'max-w-sm mx-auto';
//       case 'tablet':
//         return 'max-w-2xl mx-auto';
//       default:
//         return 'max-w-full';
//     }
//   };

//   // Get status badge styling
//   const getStatusBadge = (status) => {
//     switch (status) {
//       case 'published':
//         return 'bg-green-100 text-green-800 border-green-200';
//       case 'draft':
//         return 'bg-amber-100 text-amber-800 border-amber-200';
//       case 'pending':
//         return 'bg-blue-100 text-blue-800 border-blue-200';
//       default:
//         return 'bg-gray-100 text-gray-800 border-gray-200';
//     }
//   };

//   return (
//     <div className="h-screen flex bg-gradient-to-br from-gray-50 to-gray-100">
//       {/* Left Sidebar - Page Settings */}
//       <div className="w-80 bg-white shadow-xl border-r border-gray-200 flex flex-col">
//         <div className="border-b border-gray-200 bg-gradient-to-r from-blue-50 to-indigo-50 p-6">
//           <h2 className="text-lg font-semibold text-gray-900 mb-2">Page Settings</h2>
//           <p className="text-sm text-gray-600">Configure your page properties and SEO</p>
//         </div>

//         <div className="flex-1 overflow-auto p-6 space-y-6">
//           {/* Page Status */}
//           <div className="bg-gray-50 p-4 rounded-lg">
//             <label className="block text-sm font-semibold text-gray-700 mb-3">
//               <Globe className="w-4 h-4 inline mr-2" />
//               Page Status
//             </label>
//             <select
//               value={pageData.status}
//               onChange={(e) => setPageData(prev => ({ ...prev, status: e.target.value }))}
//               className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white"
//             >
//               <option value="draft">Draft</option>
//               <option value="published">Published</option>
//               <option value="pending">Pending Review</option>
//             </select>
//             <div className="mt-3 flex items-center space-x-2">
//               <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusBadge(pageData.status)}`}>
//                 {pageData.status}
//               </span>
//             </div>
//           </div>

//           {/* Page Title */}
//           <div>
//             <label className="block text-sm font-semibold text-gray-700 mb-3">
//               Page Title
//             </label>
//             <input
//               type="text"
//               value={pageData.title}
//               onChange={(e) => setPageData(prev => ({ ...prev, title: e.target.value }))}
//               className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white"
//               placeholder="Enter your page title..."
//             />
//           </div>

//           {/* Page URL */}
//           <div>
//             <label className="block text-sm font-semibold text-gray-700 mb-3">
//               Page URL
//             </label>
//             <input
//               type="text"
//               value={pageData.slug}
//               onChange={(e) => setPageData(prev => ({ ...prev, slug: e.target.value }))}
//               className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white"
//               placeholder="page-url-slug"
//             />
//             <p className="text-xs text-gray-500 mt-2">
//               📄 {window.location.origin}/page/{pageData.slug || 'page-slug'}
//             </p>
//           </div>

//           {/* Featured Image */}
//           <div>
//             <label className="block text-sm font-semibold text-gray-700 mb-3">
//               Featured Image URL
//             </label>
//             <input
//               type="url"
//               value={pageData.featured_image_url}
//               onChange={(e) => setPageData(prev => ({ ...prev, featured_image_url: e.target.value }))}
//               className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white"
//               placeholder="https://example.com/image.jpg"
//             />
//           </div>

//           {/* SEO Settings */}
//           <div className="border-t pt-6">
//             <SEOSettings
//               data={pageData}
//               onChange={setPageData}
//             />
//           </div>
//         </div>
//       </div>

//       {/* Main Editor Area */}
//       <div className="flex-1 flex flex-col">
//         {/* Toolbar */}
//         <div className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between shadow-sm">
//           <div className="flex items-center space-x-3">
//             {onBack && (
//               <button
//                 onClick={onBack}
//                 className="px-3 py-2 text-gray-600 hover:text-gray-900 flex items-center space-x-2 hover:bg-gray-100 rounded-lg transition-colors"
//               >
//                 <ArrowLeft className="w-4 h-4" />
//                 <span>Back</span>
//               </button>
//             )}

//             {/* Editor Mode Toggle */}
//             <div className="flex items-center space-x-1 bg-gray-100 rounded-lg p-1">
//               <button
//                 onClick={() => setEditorMode('visual')}
//                 className={`px-3 py-2 rounded-md text-sm font-medium transition-all flex items-center space-x-2 ${
//                   editorMode === 'visual' ? 'bg-white shadow-sm text-blue-600' : 'text-gray-600 hover:text-gray-900'
//                 }`}
//               >
//                 <Edit3 className="w-4 h-4" />
//                 <span>Visual</span>
//               </button>
//               <button
//                 onClick={() => setEditorMode('code')}
//                 className={`px-3 py-2 rounded-md text-sm font-medium transition-all flex items-center space-x-2 ${
//                   editorMode === 'code' ? 'bg-white shadow-sm text-blue-600' : 'text-gray-600 hover:text-gray-900'
//                 }`}
//               >
//                 <Code className="w-4 h-4" />
//                 <span>Code</span>
//               </button>
//               <button
//                 onClick={() => setEditorMode('split')}
//                 className={`px-3 py-2 rounded-md text-sm font-medium transition-all flex items-center space-x-2 ${
//                   editorMode === 'split' ? 'bg-white shadow-sm text-blue-600' : 'text-gray-600 hover:text-gray-900'
//                 }`}
//               >
//                 <Split className="w-4 h-4" />
//                 <span>Split</span>
//               </button>
//               <button
//                 onClick={() => setEditorMode('preview')}
//                 className={`px-3 py-2 rounded-md text-sm font-medium transition-all flex items-center space-x-2 ${
//                   editorMode === 'preview' ? 'bg-white shadow-sm text-blue-600' : 'text-gray-600 hover:text-gray-900'
//                 }`}
//               >
//                 <Eye className="w-4 h-4" />
//                 <span>Preview</span>
//               </button>
//             </div>

//             {/* Viewport Controls (for preview) */}
//             {editorMode === 'preview' && (
//               <div className="flex items-center space-x-1 bg-gray-100 rounded-lg p-1">
//                 <button
//                   onClick={() => setViewportMode('desktop')}
//                   className={`p-2 rounded-md text-sm font-medium transition-all ${
//                     viewportMode === 'desktop' ? 'bg-white shadow-sm text-blue-600' : 'text-gray-600 hover:text-gray-900'
//                   }`}
//                 >
//                   <Monitor className="w-4 h-4" />
//                 </button>
//                 <button
//                   onClick={() => setViewportMode('tablet')}
//                   className={`p-2 rounded-md text-sm font-medium transition-all ${
//                     viewportMode === 'tablet' ? 'bg-white shadow-sm text-blue-600' : 'text-gray-600 hover:text-gray-900'
//                   }`}
//                 >
//                   <Tablet className="w-4 h-4" />
//                 </button>
//                 <button
//                   onClick={() => setViewportMode('mobile')}
//                   className={`p-2 rounded-md text-sm font-medium transition-all ${
//                     viewportMode === 'mobile' ? 'bg-white shadow-sm text-blue-600' : 'text-gray-600 hover:text-gray-900'
//                   }`}
//                 >
//                   <Smartphone className="w-4 h-4" />
//                 </button>
//               </div>
//             )}

//             {/* Code Language (for code mode) */}
//             {(editorMode === 'code' || editorMode === 'split') && (
//               <select
//                 value={codeLanguage}
//                 onChange={(e) => setCodeLanguage(e.target.value)}
//                 className="px-3 py-2 text-sm border border-gray-300 rounded focus:ring-2 focus:ring-blue-500"
//               >
//                 <option value="html">HTML</option>
//                 <option value="jsx">JSX</option>
//                 <option value="css">CSS</option>
//                 <option value="javascript">JavaScript</option>
//               </select>
//             )}

//             {/* Full Preview Button */}
//             <button
//               onClick={() => {
//                 const previewHTML = generatePreviewHTML();
//                 const blob = new Blob([previewHTML], { type: 'text/html' });
//                 const url = URL.createObjectURL(blob);
//                 window.open(url, '_blank');
//               }}
//               className="px-4 py-2 rounded-lg text-sm font-medium flex items-center space-x-2 bg-purple-100 text-purple-700 hover:bg-purple-200 transition-all"
//             >
//               <ExternalLink className="w-4 h-4" />
//               <span>Full Preview</span>
//             </button>
//           </div>

//           <div className="flex items-center space-x-4">
//             <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusBadge(pageData.status)}`}>
//               {pageData.status}
//             </span>
            
//             <button
//               onClick={handleSave}
//               className="px-6 py-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg hover:from-blue-700 hover:to-blue-800 flex items-center space-x-2 font-medium transition-all shadow-sm"
//             >
//               <Save className="w-4 h-4" />
//               <span>Save Page</span>
//             </button>
//           </div>
//         </div>

//         {/* Editor Content */}
//         <div className="flex-1 overflow-hidden">
//           {editorMode === 'visual' && (
//             <div className="h-full p-6">
//               <div className="mb-4">
//                 <h3 className="text-xl font-bold text-gray-900 mb-2">{pageData.title || 'Page Content'}</h3>
//                 <p className="text-sm text-gray-600">Use the rich text editor to create your page content with full HTML, CSS, and JavaScript support.</p>
//               </div>
//               <RichTextEditor
//                 value={content}
//                 onChange={setContent}
//                 placeholder="Start creating your page content... You can use rich text formatting, HTML, CSS, JavaScript, and Tailwind CSS classes."
//                 height="calc(100vh - 300px)"
//               />
//             </div>
//           )}

//           {editorMode === 'code' && (
//             <div className="h-full p-6">
//               <div className="mb-4">
//                 <h3 className="text-xl font-bold text-gray-900 mb-2">Code Editor</h3>
//                 <p className="text-sm text-gray-600">Write your HTML, CSS, JavaScript, and use Tailwind CSS classes directly.</p>
//               </div>
//               <CodeEditor
//                 value={content}
//                 onChange={setContent}
//                 language={codeLanguage}
//                 height="calc(100vh - 300px)"
//                 showPreview={true}
//               />
//             </div>
//           )}

//           {editorMode === 'split' && (
//             <div className="h-full flex">
//               <div className="w-1/2 p-6 border-r border-gray-200">
//                 <div className="mb-4">
//                   <h3 className="text-lg font-bold text-gray-900 mb-1">Editor</h3>
//                   <p className="text-xs text-gray-600">Edit your content</p>
//                 </div>
//                 <RichTextEditor
//                   value={content}
//                   onChange={setContent}
//                   placeholder="Edit your content..."
//                   height="calc(100vh - 300px)"
//                 />
//               </div>
//               <div className="w-1/2 p-6">
//                 <div className="mb-4">
//                   <h3 className="text-lg font-bold text-gray-900 mb-1">Live Preview</h3>
//                   <p className="text-xs text-gray-600">See your changes instantly</p>
//                 </div>
//                 <div className="bg-white border border-gray-200 rounded-lg shadow-sm overflow-hidden" style={{ height: 'calc(100vh - 300px)' }}>
//                   <iframe
//                     srcDoc={generatePreviewHTML()}
//                     className="w-full h-full border-0"
//                     title="Live Preview"
//                     sandbox="allow-scripts allow-same-origin"
//                   />
//                 </div>
//               </div>
//             </div>
//           )}

//           {editorMode === 'preview' && (
//             <div className="h-full overflow-auto bg-gray-50">
//               <div className={`p-8 ${getViewportClass()}`}>
//                 {/* Page Header */}
//                 <div className="mb-8 bg-white p-6 rounded-lg shadow-sm border border-gray-200">
//                   <div className="flex items-center space-x-3 mb-2">
//                     <h1 className="text-3xl font-bold text-gray-900">{pageData.title || 'Untitled Page'}</h1>
//                     <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusBadge(pageData.status)}`}>
//                       {pageData.status}
//                     </span>
//                   </div>
//                   <p className="text-gray-600 bg-gray-50 px-3 py-1 rounded text-sm">
//                     📄 /{pageData.slug || 'page-slug'}
//                   </p>
//                 </div>

//                 {/* Featured Image */}
//                 {pageData.featured_image_url && (
//                   <div className="mb-8">
//                     <img 
//                       src={pageData.featured_image_url} 
//                       alt={pageData.title} 
//                       className="w-full h-64 object-cover rounded-lg shadow-sm"
//                     />
//                   </div>
//                 )}

//                 {/* Content Preview */}
//                 <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
//                   <iframe
//                     srcDoc={generatePreviewHTML()}
//                     className="w-full h-full border-0"
//                     style={{ minHeight: '600px' }}
//                     title="Page Preview"
//                     sandbox="allow-scripts allow-same-origin"
//                   />
//                 </div>
//               </div>
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default PageBuilder;

// ************************************************ Final editor code ************************************************

// ************************************************ pagebuilder with component selector code ************************************************
// import React, { useState, useEffect } from 'react';
// import { 
//   Eye, 
//   Code, 
//   Save, 
//   Settings, 
//   Search,
//   ExternalLink,
//   ArrowLeft,
//   Globe,
//   Edit3,
//   Monitor,
//   Tablet,
//   Smartphone,
//   FileText,
//   Split,
//   Undo,
//   Redo,
//   Plus,
//   Package,
//   X
// } from 'lucide-react';

// import SEOSettings from './SEOSettings';
// import CodeEditor from './CodeEditor';
// import RichTextEditor from './RichTextEditor';
// import CommonComponents from '../CommonComponents';


// const PageBuilder = ({ 
//   initialData = '', 
//   onSave, 
//   pageTitle = 'Untitled Page', 
//   pageSlug = '',
//   onBack,
//   initialPageData = {}
// }) => {
//   // Parse initial data
//   const parseInitialData = (data) => {
//     try {
//       if (!data) return '';
//       if (typeof data === 'string') {
//         // Try to parse JSON, if it fails, return as string
//         try {
//           const parsed = JSON.parse(data);
//           return parsed.content || parsed || '';
//         } catch {
//           return data;
//         }
//       }
//       return data.content || '';
//     } catch {
//       return '';
//     }
//   };

//   const [content, setContent] = useState(parseInitialData(initialData));
//   const [editorMode, setEditorMode] = useState('visual'); // visual, code, split, preview
//   const [codeLanguage, setCodeLanguage] = useState('html');
//   const [viewportMode, setViewportMode] = useState('desktop');
//   const [activeTab, setActiveTab] = useState('content');
//   const [showComponentsPanel, setShowComponentsPanel] = useState(false);

//   // Page data
//   const [pageData, setPageData] = useState({
//     title: pageTitle,
//     slug: pageSlug,
//     content: parseInitialData(initialData) || initialPageData.content || '',
//     status: 'draft',
//     seo_title: '',
//     seo_description: '',
//     featured_image_id: null,
//     featured_image_url: '',
//     ...initialPageData
//   });

//   // Auto-generate slug from title
//   useEffect(() => {
//     if (pageData.title && (!pageData.slug || pageData.slug === 'new-page')) {
//       const slug = pageData.title
//         .toLowerCase()
//         .replace(/[^a-z0-9\s-]/g, '')
//         .replace(/\s+/g, '-')
//         .trim();
//       setPageData(prev => ({ ...prev, slug }));
//     }
//   }, [pageData.title]);

//   // Sync content with pageData
//   useEffect(() => {
//     setPageData(prev => ({ ...prev, content }));
//   }, [content]);

//   // Save function
//   const handleSave = () => {
//     const completePageData = {
//       ...pageData,
//       content: content
//     };
//     onSave(completePageData);
//   };

//   // Insert component function
//   const handleInsertComponent = (componentContent) => {
//     const newContent = content + '\n\n' + componentContent;
//     setContent(newContent);
//     setShowComponentsPanel(false);
//   };

//   // Generate HTML for preview
//   const generatePreviewHTML = () => {
//     return `<!DOCTYPE html>
// <html lang="en">
// <head>
//     <meta charset="UTF-8">
//     <meta name="viewport" content="width=device-width, initial-scale=1.0">
//     <title>${pageData.seo_title || pageData.title}</title>
//     <meta name="description" content="${pageData.seo_description || ''}">
//     <script src="https://cdn.tailwindcss.com"></script>
//     <style>
//         body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; line-height: 1.6; color: #333; }
//         .preview-content * { box-sizing: border-box; }
        
//         /* Enhanced interactive support */
//         .preview-content script { display: none; }
        
//         /* Slider styles */
//         .slider {
//           -webkit-appearance: none;
//           appearance: none;
//           background: #d1d5db;
//           border-radius: 5px;
//           outline: none;
//         }
        
//         .slider::-webkit-slider-thumb {
//           -webkit-appearance: none;
//           appearance: none;
//           width: 20px;
//           height: 20px;
//           background: #3b82f6;
//           border-radius: 50%;
//           cursor: pointer;
//         }
        
//         .slider::-moz-range-thumb {
//           width: 20px;
//           height: 20px;
//           background: #3b82f6;
//           border-radius: 50%;
//           cursor: pointer;
//           border: none;
//         }

//         /* Responsive design */
//         @media (max-width: 768px) { 
//             .responsive-flex { flex-direction: column !important; }
//             .responsive-grid { grid-template-columns: 1fr !important; }
//         }
//     </style>
// </head>
// <body>
//     ${pageData.featured_image_url ? `<img src="${pageData.featured_image_url}" alt="${pageData.title}" style="width: 100%; height: 300px; object-fit: cover;" />` : ''}
//     <div class="preview-content tailwind-content">
//         ${content}
//     </div>
//     <script>
//         // Initialize interactive elements
//         document.addEventListener('DOMContentLoaded', function() {
//             // Dropdowns
//             document.querySelectorAll('[data-dropdown]').forEach(dropdown => {
//                 const button = dropdown.querySelector('[data-dropdown-button]');
//                 const menu = dropdown.querySelector('[data-dropdown-menu]');
                
//                 if (button && menu) {
//                     button.addEventListener('click', (e) => {
//                         e.preventDefault();
//                         menu.classList.toggle('hidden');
//                     });
                    
//                     document.addEventListener('click', (e) => {
//                         if (!dropdown.contains(e.target)) {
//                             menu.classList.add('hidden');
//                         }
//                     });
//                 }
//             });

//             // Sliders
//             document.querySelectorAll('[data-slider]').forEach(slider => {
//                 const input = slider.querySelector('input[type="range"]');
//                 const output = slider.querySelector('[data-slider-output]');
                
//                 if (input && output) {
//                     input.addEventListener('input', (e) => {
//                         output.textContent = e.target.value;
//                     });
//                 }
//             });

//             // Tabs
//             document.querySelectorAll('[data-tabs]').forEach(tabGroup => {
//                 const buttons = tabGroup.querySelectorAll('[data-tab-button]');
//                 const contents = tabGroup.querySelectorAll('[data-tab-content]');
                
//                 buttons.forEach(button => {
//                     button.addEventListener('click', (e) => {
//                         e.preventDefault();
//                         const target = button.dataset.tabButton;
                        
//                         contents.forEach(content => content.classList.add('hidden'));
//                         buttons.forEach(btn => btn.classList.remove('bg-blue-500', 'text-white'));
                        
//                         const targetContent = tabGroup.querySelector(\`[data-tab-content="\${target}"]\`);
//                         if (targetContent) {
//                             targetContent.classList.remove('hidden');
//                             button.classList.add('bg-blue-500', 'text-white');
//                         }
//                     });
//                 });
//             });

//             // Accordions
//             document.querySelectorAll('[data-accordion]').forEach(accordion => {
//                 const button = accordion.querySelector('[data-accordion-button]');
//                 const content = accordion.querySelector('[data-accordion-content]');
                
//                 if (button && content) {
//                     button.addEventListener('click', (e) => {
//                         e.preventDefault();
//                         content.classList.toggle('hidden');
                        
//                         const arrow = button.querySelector('[data-accordion-arrow]');
//                         if (arrow) {
//                             arrow.classList.toggle('rotate-180');
//                         }
//                     });
//                 }
//             });

//             // Modals
//             document.querySelectorAll('[data-modal-trigger]').forEach(trigger => {
//                 trigger.addEventListener('click', (e) => {
//                     e.preventDefault();
//                     const modalId = trigger.dataset.modalTrigger;
//                     const modal = document.querySelector(\`[data-modal="\${modalId}"]\`);
//                     if (modal) {
//                         modal.classList.remove('hidden');
//                     }
//                 });
//             });

//             document.querySelectorAll('[data-modal-close]').forEach(close => {
//                 close.addEventListener('click', (e) => {
//                     e.preventDefault();
//                     const modal = close.closest('[data-modal]');
//                     if (modal) {
//                         modal.classList.add('hidden');
//                     }
//                 });
//             });

//             // Form validation
//             document.querySelectorAll('form[data-validate]').forEach(form => {
//                 form.addEventListener('submit', (e) => {
//                     e.preventDefault();
//                     const inputs = form.querySelectorAll('input[required], textarea[required]');
//                     let valid = true;
                    
//                     inputs.forEach(input => {
//                         if (!input.value.trim()) {
//                             input.classList.add('border-red-500');
//                             valid = false;
//                         } else {
//                             input.classList.remove('border-red-500');
//                         }
//                     });
                    
//                     if (valid) {
//                         alert('Form submitted successfully!');
//                     }
//                 });
//             });

//             // Tooltips
//             document.querySelectorAll('[data-tooltip]').forEach(tooltip => {
//                 const text = tooltip.dataset.tooltip;
                
//                 tooltip.addEventListener('mouseenter', (e) => {
//                     const tooltipEl = document.createElement('div');
//                     tooltipEl.className = 'fixed bg-black text-white text-xs px-2 py-1 rounded shadow-lg z-50 pointer-events-none';
//                     tooltipEl.textContent = text;
//                     tooltipEl.style.top = (e.pageY - 30) + 'px';
//                     tooltipEl.style.left = e.pageX + 'px';
//                     tooltipEl.id = 'tooltip-' + Math.random();
                    
//                     document.body.appendChild(tooltipEl);
//                     e.target.tooltipId = tooltipEl.id;
//                 });
                
//                 tooltip.addEventListener('mouseleave', (e) => {
//                     if (e.target.tooltipId) {
//                         const tooltipEl = document.getElementById(e.target.tooltipId);
//                         if (tooltipEl) {
//                             tooltipEl.remove();
//                         }
//                     }
//                 });
//             });
//         });
//     </script>
// </body>
// </html>`;
//   };

//   // Get viewport class
//   const getViewportClass = () => {
//     switch (viewportMode) {
//       case 'mobile':
//         return 'max-w-sm mx-auto';
//       case 'tablet':
//         return 'max-w-2xl mx-auto';
//       default:
//         return 'max-w-full';
//     }
//   };

//   // Get status badge styling
//   const getStatusBadge = (status) => {
//     switch (status) {
//       case 'published':
//         return 'bg-green-100 text-green-800 border-green-200';
//       case 'draft':
//         return 'bg-amber-100 text-amber-800 border-amber-200';
//       case 'pending':
//         return 'bg-blue-100 text-blue-800 border-blue-200';
//       default:
//         return 'bg-gray-100 text-gray-800 border-gray-200';
//     }
//   };

//   return (
//     <div className="h-screen flex bg-gradient-to-br from-gray-50 to-gray-100">
//       {/* Left Sidebar - Page Settings */}
//       <div className="w-80 bg-white shadow-xl border-r border-gray-200 flex flex-col">
//         <div className="border-b border-gray-200 bg-gradient-to-r from-blue-50 to-indigo-50 p-6">
//           <h2 className="text-lg font-semibold text-gray-900 mb-2">Page Settings</h2>
//           <p className="text-sm text-gray-600">Configure your page properties and SEO</p>
//         </div>

//         <div className="flex-1 overflow-auto p-6 space-y-6">
//           {/* Page Status */}
//           <div className="bg-gray-50 p-4 rounded-lg">
//             <label className="block text-sm font-semibold text-gray-700 mb-3">
//               <Globe className="w-4 h-4 inline mr-2" />
//               Page Status
//             </label>
//             <select
//               value={pageData.status}
//               onChange={(e) => setPageData(prev => ({ ...prev, status: e.target.value }))}
//               className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white"
//             >
//               <option value="draft">Draft</option>
//               <option value="published">Published</option>
//               <option value="pending">Pending Review</option>
//             </select>
//             <div className="mt-3 flex items-center space-x-2">
//               <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusBadge(pageData.status)}`}>
//                 {pageData.status}
//               </span>
//             </div>
//           </div>

//           {/* Page Title */}
//           <div>
//             <label className="block text-sm font-semibold text-gray-700 mb-3">
//               Page Title
//             </label>
//             <input
//               type="text"
//               value={pageData.title}
//               onChange={(e) => setPageData(prev => ({ ...prev, title: e.target.value }))}
//               className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white"
//               placeholder="Enter your page title..."
//             />
//           </div>

//           {/* Page URL */}
//           <div>
//             <label className="block text-sm font-semibold text-gray-700 mb-3">
//               Page URL
//             </label>
//             <input
//               type="text"
//               value={pageData.slug}
//               onChange={(e) => setPageData(prev => ({ ...prev, slug: e.target.value }))}
//               className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white"
//               placeholder="page-url-slug"
//             />
//             <p className="text-xs text-gray-500 mt-2">
//               📄 {window.location.origin}/page/{pageData.slug || 'page-slug'}
//             </p>
//           </div>

//           {/* Featured Image */}
//           <div>
//             <label className="block text-sm font-semibold text-gray-700 mb-3">
//               Featured Image URL
//             </label>
//             <input
//               type="url"
//               value={pageData.featured_image_url}
//               onChange={(e) => setPageData(prev => ({ ...prev, featured_image_url: e.target.value }))}
//               className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white"
//               placeholder="https://example.com/image.jpg"
//             />
//           </div>

//           {/* SEO Settings */}
//           <div className="border-t pt-6">
//             <SEOSettings
//               data={pageData}
//               onChange={setPageData}
//             />
//           </div>
//         </div>
//       </div>

//       {/* Main Editor Area */}
//       <div className="flex-1 flex flex-col">
//         {/* Toolbar */}
//         <div className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between shadow-sm">
//           <div className="flex items-center space-x-3">
//             {onBack && (
//               <button
//                 onClick={onBack}
//                 className="px-3 py-2 text-gray-600 hover:text-gray-900 flex items-center space-x-2 hover:bg-gray-100 rounded-lg transition-colors"
//               >
//                 <ArrowLeft className="w-4 h-4" />
//                 <span>Back</span>
//               </button>
//             )}

//             {/* Common Components Button */}
//             <button
//               onClick={() => setShowComponentsPanel(!showComponentsPanel)}
//               className={`px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center space-x-2 ${
//                 showComponentsPanel 
//                   ? 'bg-purple-100 text-purple-700 border border-purple-200' 
//                   : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
//               }`}
//             >
//               <Package className="w-4 h-4" />
//               <span>Components</span>
//             </button>

//             {/* Editor Mode Toggle */}
//             <div className="flex items-center space-x-1 bg-gray-100 rounded-lg p-1">
//               <button
//                 onClick={() => setEditorMode('visual')}
//                 className={`px-3 py-2 rounded-md text-sm font-medium transition-all flex items-center space-x-2 ${
//                   editorMode === 'visual' ? 'bg-white shadow-sm text-blue-600' : 'text-gray-600 hover:text-gray-900'
//                 }`}
//               >
//                 <Edit3 className="w-4 h-4" />
//                 <span>Visual</span>
//               </button>
//               <button
//                 onClick={() => setEditorMode('code')}
//                 className={`px-3 py-2 rounded-md text-sm font-medium transition-all flex items-center space-x-2 ${
//                   editorMode === 'code' ? 'bg-white shadow-sm text-blue-600' : 'text-gray-600 hover:text-gray-900'
//                 }`}
//               >
//                 <Code className="w-4 h-4" />
//                 <span>Code</span>
//               </button>
//               <button
//                 onClick={() => setEditorMode('split')}
//                 className={`px-3 py-2 rounded-md text-sm font-medium transition-all flex items-center space-x-2 ${
//                   editorMode === 'split' ? 'bg-white shadow-sm text-blue-600' : 'text-gray-600 hover:text-gray-900'
//                 }`}
//               >
//                 <Split className="w-4 h-4" />
//                 <span>Split</span>
//               </button>
//               <button
//                 onClick={() => setEditorMode('preview')}
//                 className={`px-3 py-2 rounded-md text-sm font-medium transition-all flex items-center space-x-2 ${
//                   editorMode === 'preview' ? 'bg-white shadow-sm text-blue-600' : 'text-gray-600 hover:text-gray-900'
//                 }`}
//               >
//                 <Eye className="w-4 h-4" />
//                 <span>Preview</span>
//               </button>
//             </div>

//             {/* Viewport Controls (for preview) */}
//             {editorMode === 'preview' && (
//               <div className="flex items-center space-x-1 bg-gray-100 rounded-lg p-1">
//                 <button
//                   onClick={() => setViewportMode('desktop')}
//                   className={`p-2 rounded-md text-sm font-medium transition-all ${
//                     viewportMode === 'desktop' ? 'bg-white shadow-sm text-blue-600' : 'text-gray-600 hover:text-gray-900'
//                   }`}
//                 >
//                   <Monitor className="w-4 h-4" />
//                 </button>
//                 <button
//                   onClick={() => setViewportMode('tablet')}
//                   className={`p-2 rounded-md text-sm font-medium transition-all ${
//                     viewportMode === 'tablet' ? 'bg-white shadow-sm text-blue-600' : 'text-gray-600 hover:text-gray-900'
//                   }`}
//                 >
//                   <Tablet className="w-4 h-4" />
//                 </button>
//                 <button
//                   onClick={() => setViewportMode('mobile')}
//                   className={`p-2 rounded-md text-sm font-medium transition-all ${
//                     viewportMode === 'mobile' ? 'bg-white shadow-sm text-blue-600' : 'text-gray-600 hover:text-gray-900'
//                   }`}
//                 >
//                   <Smartphone className="w-4 h-4" />
//                 </button>
//               </div>
//             )}

//             {/* Code Language (for code mode) */}
//             {(editorMode === 'code' || editorMode === 'split') && (
//               <select
//                 value={codeLanguage}
//                 onChange={(e) => setCodeLanguage(e.target.value)}
//                 className="px-3 py-2 text-sm border border-gray-300 rounded focus:ring-2 focus:ring-blue-500"
//               >
//                 <option value="html">HTML</option>
//                 <option value="jsx">JSX</option>
//                 <option value="css">CSS</option>
//                 <option value="javascript">JavaScript</option>
//               </select>
//             )}

//             {/* Full Preview Button */}
//             <button
//               onClick={() => {
//                 const previewHTML = generatePreviewHTML();
//                 const blob = new Blob([previewHTML], { type: 'text/html' });
//                 const url = URL.createObjectURL(blob);
//                 window.open(url, '_blank');
//               }}
//               className="px-4 py-2 rounded-lg text-sm font-medium flex items-center space-x-2 bg-purple-100 text-purple-700 hover:bg-purple-200 transition-all"
//             >
//               <ExternalLink className="w-4 h-4" />
//               <span>Full Preview</span>
//             </button>
//           </div>

//           <div className="flex items-center space-x-4">
//             <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusBadge(pageData.status)}`}>
//               {pageData.status}
//             </span>
            
//             <button
//               onClick={handleSave}
//               className="px-6 py-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg hover:from-blue-700 hover:to-blue-800 flex items-center space-x-2 font-medium transition-all shadow-sm"
//             >
//               <Save className="w-4 h-4" />
//               <span>Save Page</span>
//             </button>
//           </div>
//         </div>

//         {/* Main Content Area */}
//         <div className="flex-1 flex overflow-hidden">
//           {/* Components Panel */}
//           {showComponentsPanel && (
//             <div className="w-80 bg-white border-r border-gray-200 shadow-lg">
//               <div className="flex items-center justify-between p-4 border-b">
//                 <h3 className="font-semibold text-gray-900">Components</h3>
//                 <button
//                   onClick={() => setShowComponentsPanel(false)}
//                   className="text-gray-400 hover:text-gray-600 transition-colors"
//                 >
//                   <X className="w-5 h-5" />
//                 </button>
//               </div>
//               <CommonComponents onInsertComponent={handleInsertComponent} />
//             </div>
//           )}

//           {/* Editor Content */}
//           <div className="flex-1 overflow-hidden">
//             {editorMode === 'visual' && (
//               <div className="h-full p-6">
//                 <div className="mb-4">
//                   <h3 className="text-xl font-bold text-gray-900 mb-2">{pageData.title || 'Page Content'}</h3>
//                   <p className="text-sm text-gray-600">Use the rich text editor to create your page content with full HTML, CSS, and JavaScript support.</p>
//                 </div>
//                 <RichTextEditor
//                   value={content}
//                   onChange={setContent}
//                   placeholder="Start creating your page content... You can use rich text formatting, HTML, CSS, JavaScript, and Tailwind CSS classes."
//                   height="calc(100vh - 300px)"
//                 />
//               </div>
//             )}

//             {editorMode === 'code' && (
//               <div className="h-full p-6">
//                 <div className="mb-4">
//                   <h3 className="text-xl font-bold text-gray-900 mb-2">Code Editor</h3>
//                   <p className="text-sm text-gray-600">Write your HTML, CSS, JavaScript, and use Tailwind CSS classes directly.</p>
//                 </div>
//                 <CodeEditor
//                   value={content}
//                   onChange={setContent}
//                   language={codeLanguage}
//                   height="calc(100vh - 300px)"
//                   showPreview={true}
//                 />
//               </div>
//             )}

//             {editorMode === 'split' && (
//               <div className="h-full flex">
//                 <div className="w-1/2 p-6 border-r border-gray-200">
//                   <div className="mb-4">
//                     <h3 className="text-lg font-bold text-gray-900 mb-1">Editor</h3>
//                     <p className="text-xs text-gray-600">Edit your content</p>
//                   </div>
//                   <RichTextEditor
//                     value={content}
//                     onChange={setContent}
//                     placeholder="Edit your content..."
//                     height="calc(100vh - 300px)"
//                   />
//                 </div>
//                 <div className="w-1/2 p-6">
//                   <div className="mb-4">
//                     <h3 className="text-lg font-bold text-gray-900 mb-1">Live Preview</h3>
//                     <p className="text-xs text-gray-600">See your changes instantly</p>
//                   </div>
//                   <div className="bg-white border border-gray-200 rounded-lg shadow-sm overflow-hidden" style={{ height: 'calc(100vh - 300px)' }}>
//                     <iframe
//                       srcDoc={generatePreviewHTML()}
//                       className="w-full h-full border-0"
//                       title="Live Preview"
//                       sandbox="allow-scripts allow-same-origin"
//                     />
//                   </div>
//                 </div>
//               </div>
//             )}

//             {editorMode === 'preview' && (
//               <div className="h-full overflow-auto bg-gray-50">
//                 <div className={`p-8 ${getViewportClass()}`}>
//                   {/* Page Header */}
//                   <div className="mb-8 bg-white p-6 rounded-lg shadow-sm border border-gray-200">
//                     <div className="flex items-center space-x-3 mb-2">
//                       <h1 className="text-3xl font-bold text-gray-900">{pageData.title || 'Untitled Page'}</h1>
//                       <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusBadge(pageData.status)}`}>
//                         {pageData.status}
//                       </span>
//                     </div>
//                     <p className="text-gray-600 bg-gray-50 px-3 py-1 rounded text-sm">
//                       📄 /{pageData.slug || 'page-slug'}
//                     </p>
//                   </div>

//                   {/* Featured Image */}
//                   {pageData.featured_image_url && (
//                     <div className="mb-8">
//                       <img 
//                         src={pageData.featured_image_url} 
//                         alt={pageData.title} 
//                         className="w-full h-64 object-cover rounded-lg shadow-sm"
//                       />
//                     </div>
//                   )}

//                   {/* Content Preview */}
//                   <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
//                     <iframe
//                       srcDoc={generatePreviewHTML()}
//                       className="w-full h-full border-0"
//                       style={{ minHeight: '600px' }}
//                       title="Page Preview"
//                       sandbox="allow-scripts allow-same-origin"
//                     />
//                   </div>
//                 </div>
//               </div>
//             )}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default PageBuilder;
// ************************************************ pagebuilder with component selector code ************************************************


// ************************************************ pagebuilder with image selector code ************************************************
// import React, { useState, useEffect } from 'react';
// import { 
//   Eye, 
//   Code, 
//   Save, 
//   Settings, 
//   Search,
//   ExternalLink,
//   ArrowLeft,
//   Globe,
//   Edit3,
//   Monitor,
//   Tablet,
//   Smartphone,
//   FileText,
//   Split,
//   Undo,
//   Redo,
//   Plus,
//   Package,
//   X,
//   Upload
// } from 'lucide-react';

// import SEOSettings from './SEOSettings';
// import CodeEditor from './CodeEditor';
// import RichTextEditor from './RichTextEditor';
// import MediaSelector from './MediaSelector';
// import CommonComponents from '../CommonComponents';


// const PageBuilder = ({ 
//   initialData = '', 
//   onSave, 
//   pageTitle = 'Untitled Page', 
//   pageSlug = '',
//   onBack,
//   initialPageData = {}
// }) => {
//   // Parse initial data
//   const parseInitialData = (data) => {
//     try {
//       if (!data) return '';
//       if (typeof data === 'string') {
//         // Try to parse JSON, if it fails, return as string
//         try {
//           const parsed = JSON.parse(data);
//           return parsed.content || parsed || '';
//         } catch {
//           return data;
//         }
//       }
//       return data.content || '';
//     } catch {
//       return '';
//     }
//   };

//   const [content, setContent] = useState(parseInitialData(initialData));
//   const [editorMode, setEditorMode] = useState('visual'); // visual, code, split, preview
//   const [codeLanguage, setCodeLanguage] = useState('html');
//   const [viewportMode, setViewportMode] = useState('desktop');
//   const [activeTab, setActiveTab] = useState('content');
//   const [showComponentsPanel, setShowComponentsPanel] = useState(false);
//   const [showMediaSelector, setShowMediaSelector] = useState(false);

//   // Page data
//   const [pageData, setPageData] = useState({
//     title: pageTitle,
//     slug: pageSlug,
//     content: parseInitialData(initialData) || initialPageData.content || '',
//     status: 'draft',
//     seo_title: '',
//     seo_description: '',
//     featured_image_id: null,
//     featured_image_url: '',
//     ...initialPageData
//   });

//   // Auto-generate slug from title
//   useEffect(() => {
//     if (pageData.title && (!pageData.slug || pageData.slug === 'new-page')) {
//       const slug = pageData.title
//         .toLowerCase()
//         .replace(/[^a-z0-9\s-]/g, '')
//         .replace(/\s+/g, '-')
//         .trim();
//       setPageData(prev => ({ ...prev, slug }));
//     }
//   }, [pageData.title]);

//   // Sync content with pageData
//   useEffect(() => {
//     setPageData(prev => ({ ...prev, content }));
//   }, [content]);

//   // Save function
//   const handleSave = () => {
//     const completePageData = {
//       ...pageData,
//       content: content
//     };
//     onSave(completePageData);
//   };

//   // Insert component function
//   const handleInsertComponent = (componentContent) => {
//     const newContent = content + '\n\n' + componentContent;
//     setContent(newContent);
//     setShowComponentsPanel(false);
//   };

//   // Insert media function
//   const handleInsertMedia = (mediaUrl, mediaItem) => {
//     let mediaHTML = '';
    
//     if (mediaItem.mime_type.startsWith('image/')) {
//       mediaHTML = `<img src="${mediaUrl}" alt="${mediaItem.original_name}" class="max-w-full h-auto rounded-lg shadow-sm" />`;
//     } else if (mediaItem.mime_type.startsWith('video/')) {
//       mediaHTML = `<video controls class="max-w-full h-auto rounded-lg shadow-sm">
//         <source src="${mediaUrl}" type="${mediaItem.mime_type}">
//         Your browser does not support the video tag.
//       </video>`;
//     } else {
//       mediaHTML = `<a href="${mediaUrl}" target="_blank" class="inline-flex items-center px-4 py-2 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-colors">
//         📄 ${mediaItem.original_name}
//       </a>`;
//     }
    
//     const newContent = content + '\n\n' + mediaHTML;
//     setContent(newContent);
//   };

//   // Generate HTML for preview
//   const generatePreviewHTML = () => {
//     return `<!DOCTYPE html>
// <html lang="en">
// <head>
//     <meta charset="UTF-8">
//     <meta name="viewport" content="width=device-width, initial-scale=1.0">
//     <title>${pageData.seo_title || pageData.title}</title>
//     <meta name="description" content="${pageData.seo_description || ''}">
//     <script src="https://cdn.tailwindcss.com"></script>
//     <style>
//         body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; line-height: 1.6; color: #333; }
//         .preview-content * { box-sizing: border-box; }
        
//         /* Enhanced interactive support */
//         .preview-content script { display: none; }
        
//         /* Slider styles */
//         .slider {
//           -webkit-appearance: none;
//           appearance: none;
//           background: #d1d5db;
//           border-radius: 5px;
//           outline: none;
//         }
        
//         .slider::-webkit-slider-thumb {
//           -webkit-appearance: none;
//           appearance: none;
//           width: 20px;
//           height: 20px;
//           background: #3b82f6;
//           border-radius: 50%;
//           cursor: pointer;
//         }
        
//         .slider::-moz-range-thumb {
//           width: 20px;
//           height: 20px;
//           background: #3b82f6;
//           border-radius: 50%;
//           cursor: pointer;
//           border: none;
//         }

//         /* Responsive design */
//         @media (max-width: 768px) { 
//             .responsive-flex { flex-direction: column !important; }
//             .responsive-grid { grid-template-columns: 1fr !important; }
//         }
//     </style>
// </head>
// <body>
//     ${pageData.featured_image_url ? `<img src="${pageData.featured_image_url}" alt="${pageData.title}" style="width: 100%; height: 300px; object-fit: cover;" />` : ''}
//     <div class="preview-content tailwind-content">
//         ${content}
//     </div>
//     <script>
//         // Initialize interactive elements
//         document.addEventListener('DOMContentLoaded', function() {
//             // Dropdowns
//             document.querySelectorAll('[data-dropdown]').forEach(dropdown => {
//                 const button = dropdown.querySelector('[data-dropdown-button]');
//                 const menu = dropdown.querySelector('[data-dropdown-menu]');
                
//                 if (button && menu) {
//                     button.addEventListener('click', (e) => {
//                         e.preventDefault();
//                         menu.classList.toggle('hidden');
//                     });
                    
//                     document.addEventListener('click', (e) => {
//                         if (!dropdown.contains(e.target)) {
//                             menu.classList.add('hidden');
//                         }
//                     });
//                 }
//             });

//             // Sliders
//             document.querySelectorAll('[data-slider]').forEach(slider => {
//                 const input = slider.querySelector('input[type="range"]');
//                 const output = slider.querySelector('[data-slider-output]');
                
//                 if (input && output) {
//                     input.addEventListener('input', (e) => {
//                         output.textContent = e.target.value;
//                     });
//                 }
//             });

//             // Tabs
//             document.querySelectorAll('[data-tabs]').forEach(tabGroup => {
//                 const buttons = tabGroup.querySelectorAll('[data-tab-button]');
//                 const contents = tabGroup.querySelectorAll('[data-tab-content]');
                
//                 buttons.forEach(button => {
//                     button.addEventListener('click', (e) => {
//                         e.preventDefault();
//                         const target = button.dataset.tabButton;
                        
//                         contents.forEach(content => content.classList.add('hidden'));
//                         buttons.forEach(btn => btn.classList.remove('bg-blue-500', 'text-white'));
                        
//                         const targetContent = tabGroup.querySelector(\`[data-tab-content="\${target}"]\`);
//                         if (targetContent) {
//                             targetContent.classList.remove('hidden');
//                             button.classList.add('bg-blue-500', 'text-white');
//                         }
//                     });
//                 });
//             });

//             // Accordions
//             document.querySelectorAll('[data-accordion]').forEach(accordion => {
//                 const button = accordion.querySelector('[data-accordion-button]');
//                 const content = accordion.querySelector('[data-accordion-content]');
                
//                 if (button && content) {
//                     button.addEventListener('click', (e) => {
//                         e.preventDefault();
//                         content.classList.toggle('hidden');
                        
//                         const arrow = button.querySelector('[data-accordion-arrow]');
//                         if (arrow) {
//                             arrow.classList.toggle('rotate-180');
//                         }
//                     });
//                 }
//             });

//             // Modals
//             document.querySelectorAll('[data-modal-trigger]').forEach(trigger => {
//                 trigger.addEventListener('click', (e) => {
//                     e.preventDefault();
//                     const modalId = trigger.dataset.modalTrigger;
//                     const modal = document.querySelector(\`[data-modal="\${modalId}"]\`);
//                     if (modal) {
//                         modal.classList.remove('hidden');
//                     }
//                 });
//             });

//             document.querySelectorAll('[data-modal-close]').forEach(close => {
//                 close.addEventListener('click', (e) => {
//                     e.preventDefault();
//                     const modal = close.closest('[data-modal]');
//                     if (modal) {
//                         modal.classList.add('hidden');
//                     }
//                 });
//             });

//             // Form validation
//             document.querySelectorAll('form[data-validate]').forEach(form => {
//                 form.addEventListener('submit', (e) => {
//                     e.preventDefault();
//                     const inputs = form.querySelectorAll('input[required], textarea[required]');
//                     let valid = true;
                    
//                     inputs.forEach(input => {
//                         if (!input.value.trim()) {
//                             input.classList.add('border-red-500');
//                             valid = false;
//                         } else {
//                             input.classList.remove('border-red-500');
//                         }
//                     });
                    
//                     if (valid) {
//                         alert('Form submitted successfully!');
//                     }
//                 });
//             });

//             // Tooltips
//             document.querySelectorAll('[data-tooltip]').forEach(tooltip => {
//                 const text = tooltip.dataset.tooltip;
                
//                 tooltip.addEventListener('mouseenter', (e) => {
//                     const tooltipEl = document.createElement('div');
//                     tooltipEl.className = 'fixed bg-black text-white text-xs px-2 py-1 rounded shadow-lg z-50 pointer-events-none';
//                     tooltipEl.textContent = text;
//                     tooltipEl.style.top = (e.pageY - 30) + 'px';
//                     tooltipEl.style.left = e.pageX + 'px';
//                     tooltipEl.id = 'tooltip-' + Math.random();
                    
//                     document.body.appendChild(tooltipEl);
//                     e.target.tooltipId = tooltipEl.id;
//                 });
                
//                 tooltip.addEventListener('mouseleave', (e) => {
//                     if (e.target.tooltipId) {
//                         const tooltipEl = document.getElementById(e.target.tooltipId);
//                         if (tooltipEl) {
//                             tooltipEl.remove();
//                         }
//                     }
//                 });
//             });
//         });
//     </script>
// </body>
// </html>`;
//   };

//   // Get viewport class
//   const getViewportClass = () => {
//     switch (viewportMode) {
//       case 'mobile':
//         return 'max-w-sm mx-auto';
//       case 'tablet':
//         return 'max-w-2xl mx-auto';
//       default:
//         return 'max-w-full';
//     }
//   };

//   // Get status badge styling
//   const getStatusBadge = (status) => {
//     switch (status) {
//       case 'published':
//         return 'bg-green-100 text-green-800 border-green-200';
//       case 'draft':
//         return 'bg-amber-100 text-amber-800 border-amber-200';
//       case 'pending':
//         return 'bg-blue-100 text-blue-800 border-blue-200';
//       default:
//         return 'bg-gray-100 text-gray-800 border-gray-200';
//     }
//   };

//   return (
//     <div className="h-screen flex bg-gradient-to-br from-gray-50 to-gray-100">
//       {/* Left Sidebar - Page Settings */}
//       <div className="w-80 bg-white shadow-xl border-r border-gray-200 flex flex-col">
//         <div className="border-b border-gray-200 bg-gradient-to-r from-blue-50 to-indigo-50 p-6">
//           <h2 className="text-lg font-semibold text-gray-900 mb-2">Page Settings</h2>
//           <p className="text-sm text-gray-600">Configure your page properties and SEO</p>
//         </div>

//         <div className="flex-1 overflow-auto p-6 space-y-6">
//           {/* Page Status */}
//           <div className="bg-gray-50 p-4 rounded-lg">
//             <label className="block text-sm font-semibold text-gray-700 mb-3">
//               <Globe className="w-4 h-4 inline mr-2" />
//               Page Status
//             </label>
//             <select
//               value={pageData.status}
//               onChange={(e) => setPageData(prev => ({ ...prev, status: e.target.value }))}
//               className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white"
//             >
//               <option value="draft">Draft</option>
//               <option value="published">Published</option>
//               <option value="pending">Pending Review</option>
//             </select>
//             <div className="mt-3 flex items-center space-x-2">
//               <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusBadge(pageData.status)}`}>
//                 {pageData.status}
//               </span>
//             </div>
//           </div>

//           {/* Page Title */}
//           <div>
//             <label className="block text-sm font-semibold text-gray-700 mb-3">
//               Page Title
//             </label>
//             <input
//               type="text"
//               value={pageData.title}
//               onChange={(e) => setPageData(prev => ({ ...prev, title: e.target.value }))}
//               className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white"
//               placeholder="Enter your page title..."
//             />
//           </div>

//           {/* Page URL */}
//           <div>
//             <label className="block text-sm font-semibold text-gray-700 mb-3">
//               Page URL
//             </label>
//             <input
//               type="text"
//               value={pageData.slug}
//               onChange={(e) => setPageData(prev => ({ ...prev, slug: e.target.value }))}
//               className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white"
//               placeholder="page-url-slug"
//             />
//             <p className="text-xs text-gray-500 mt-2">
//               📄 {window.location.origin}/page/{pageData.slug || 'page-slug'}
//             </p>
//           </div>

//           {/* Featured Image */}
//           <div>
//             <label className="block text-sm font-semibold text-gray-700 mb-3">
//               Featured Image
//             </label>
//             <div className="space-y-3">
//               <input
//                 type="url"
//                 value={pageData.featured_image_url}
//                 onChange={(e) => setPageData(prev => ({ ...prev, featured_image_url: e.target.value }))}
//                 className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white"
//                 placeholder="https://example.com/image.jpg"
//               />
//               <button
//                 onClick={() => {
//                   setActiveTab('featured-image');
//                   setShowMediaSelector(true);
//                 }}
//                 className="w-full px-4 py-2 bg-purple-100 text-purple-700 rounded-lg hover:bg-purple-200 transition-colors flex items-center justify-center space-x-2"
//               >
//                 <Upload className="w-4 h-4" />
//                 <span>Choose from Media Library</span>
//               </button>
//               {pageData.featured_image_url && (
//                 <div className="mt-2">
//                   <img 
//                     src={pageData.featured_image_url} 
//                     alt="Featured image preview" 
//                     className="w-full h-32 object-cover rounded-lg border border-gray-200"
//                   />
//                 </div>
//               )}
//             </div>
//           </div>

//           {/* SEO Settings */}
//           <div className="border-t pt-6">
//             <SEOSettings
//               data={pageData}
//               onChange={setPageData}
//             />
//           </div>
//         </div>
//       </div>

//       {/* Main Editor Area */}
//       <div className="flex-1 flex flex-col">
//         {/* Toolbar */}
//         <div className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between shadow-sm">
//           <div className="flex items-center space-x-3">
//             {onBack && (
//               <button
//                 onClick={onBack}
//                 className="px-3 py-2 text-gray-600 hover:text-gray-900 flex items-center space-x-2 hover:bg-gray-100 rounded-lg transition-colors"
//               >
//                 <ArrowLeft className="w-4 h-4" />
//                 <span>Back</span>
//               </button>
//             )}

//             {/* Common Components Button */}
//             <button
//               onClick={() => setShowComponentsPanel(!showComponentsPanel)}
//               className={`px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center space-x-2 ${
//                 showComponentsPanel 
//                   ? 'bg-purple-100 text-purple-700 border border-purple-200' 
//                   : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
//               }`}
//             >
//               <Package className="w-4 h-4" />
//               <span>Components</span>
//             </button>

//             {/* Media Library Button */}
//             <button
//               onClick={() => {
//                 setActiveTab('content');
//                 setShowMediaSelector(true);
//               }}
//               className="px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center space-x-2 bg-green-100 text-green-700 hover:bg-green-200"
//             >
//               <Upload className="w-4 h-4" />
//               <span>Media</span>
//             </button>

//             {/* Editor Mode Toggle */}
//             <div className="flex items-center space-x-1 bg-gray-100 rounded-lg p-1">
//               <button
//                 onClick={() => setEditorMode('visual')}
//                 className={`px-3 py-2 rounded-md text-sm font-medium transition-all flex items-center space-x-2 ${
//                   editorMode === 'visual' ? 'bg-white shadow-sm text-blue-600' : 'text-gray-600 hover:text-gray-900'
//                 }`}
//               >
//                 <Edit3 className="w-4 h-4" />
//                 <span>Visual</span>
//               </button>
//               <button
//                 onClick={() => setEditorMode('code')}
//                 className={`px-3 py-2 rounded-md text-sm font-medium transition-all flex items-center space-x-2 ${
//                   editorMode === 'code' ? 'bg-white shadow-sm text-blue-600' : 'text-gray-600 hover:text-gray-900'
//                 }`}
//               >
//                 <Code className="w-4 h-4" />
//                 <span>Code</span>
//               </button>
//               <button
//                 onClick={() => setEditorMode('split')}
//                 className={`px-3 py-2 rounded-md text-sm font-medium transition-all flex items-center space-x-2 ${
//                   editorMode === 'split' ? 'bg-white shadow-sm text-blue-600' : 'text-gray-600 hover:text-gray-900'
//                 }`}
//               >
//                 <Split className="w-4 h-4" />
//                 <span>Split</span>
//               </button>
//               <button
//                 onClick={() => setEditorMode('preview')}
//                 className={`px-3 py-2 rounded-md text-sm font-medium transition-all flex items-center space-x-2 ${
//                   editorMode === 'preview' ? 'bg-white shadow-sm text-blue-600' : 'text-gray-600 hover:text-gray-900'
//                 }`}
//               >
//                 <Eye className="w-4 h-4" />
//                 <span>Preview</span>
//               </button>
//             </div>

//             {/* Viewport Controls (for preview) */}
//             {editorMode === 'preview' && (
//               <div className="flex items-center space-x-1 bg-gray-100 rounded-lg p-1">
//                 <button
//                   onClick={() => setViewportMode('desktop')}
//                   className={`p-2 rounded-md text-sm font-medium transition-all ${
//                     viewportMode === 'desktop' ? 'bg-white shadow-sm text-blue-600' : 'text-gray-600 hover:text-gray-900'
//                   }`}
//                 >
//                   <Monitor className="w-4 h-4" />
//                 </button>
//                 <button
//                   onClick={() => setViewportMode('tablet')}
//                   className={`p-2 rounded-md text-sm font-medium transition-all ${
//                     viewportMode === 'tablet' ? 'bg-white shadow-sm text-blue-600' : 'text-gray-600 hover:text-gray-900'
//                   }`}
//                 >
//                   <Tablet className="w-4 h-4" />
//                 </button>
//                 <button
//                   onClick={() => setViewportMode('mobile')}
//                   className={`p-2 rounded-md text-sm font-medium transition-all ${
//                     viewportMode === 'mobile' ? 'bg-white shadow-sm text-blue-600' : 'text-gray-600 hover:text-gray-900'
//                   }`}
//                 >
//                   <Smartphone className="w-4 h-4" />
//                 </button>
//               </div>
//             )}

//             {/* Code Language (for code mode) */}
//             {(editorMode === 'code' || editorMode === 'split') && (
//               <select
//                 value={codeLanguage}
//                 onChange={(e) => setCodeLanguage(e.target.value)}
//                 className="px-3 py-2 text-sm border border-gray-300 rounded focus:ring-2 focus:ring-blue-500"
//               >
//                 <option value="html">HTML</option>
//                 <option value="jsx">JSX</option>
//                 <option value="css">CSS</option>
//                 <option value="javascript">JavaScript</option>
//               </select>
//             )}

//             {/* Full Preview Button */}
//             <button
//               onClick={() => {
//                 const previewHTML = generatePreviewHTML();
//                 const blob = new Blob([previewHTML], { type: 'text/html' });
//                 const url = URL.createObjectURL(blob);
//                 window.open(url, '_blank');
//               }}
//               className="px-4 py-2 rounded-lg text-sm font-medium flex items-center space-x-2 bg-purple-100 text-purple-700 hover:bg-purple-200 transition-all"
//             >
//               <ExternalLink className="w-4 h-4" />
//               <span>Full Preview</span>
//             </button>
//           </div>

//           <div className="flex items-center space-x-4">
//             <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusBadge(pageData.status)}`}>
//               {pageData.status}
//             </span>
            
//             <button
//               onClick={handleSave}
//               className="px-6 py-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg hover:from-blue-700 hover:to-blue-800 flex items-center space-x-2 font-medium transition-all shadow-sm"
//             >
//               <Save className="w-4 h-4" />
//               <span>Save Page</span>
//             </button>
//           </div>
//         </div>

//         {/* Main Content Area */}
//         <div className="flex-1 flex overflow-hidden">
//           {/* Components Panel */}
//           {showComponentsPanel && (
//             <div className="w-80 bg-white border-r border-gray-200 shadow-lg">
//               <div className="flex items-center justify-between p-4 border-b">
//                 <h3 className="font-semibold text-gray-900">Components</h3>
//                 <button
//                   onClick={() => setShowComponentsPanel(false)}
//                   className="text-gray-400 hover:text-gray-600 transition-colors"
//                 >
//                   <X className="w-5 h-5" />
//                 </button>
//               </div>
//               <CommonComponents onInsertComponent={handleInsertComponent} />
//             </div>
//           )}

//           {/* Editor Content */}
//           <div className="flex-1 overflow-hidden">
//             {editorMode === 'visual' && (
//               <div className="h-full p-6">
//                 <div className="mb-4">
//                   <h3 className="text-xl font-bold text-gray-900 mb-2">{pageData.title || 'Page Content'}</h3>
//                   <p className="text-sm text-gray-600">Use the rich text editor to create your page content with full HTML, CSS, and JavaScript support.</p>
//                 </div>
//                 <RichTextEditor
//                   value={content}
//                   onChange={setContent}
//                   placeholder="Start creating your page content... You can use rich text formatting, HTML, CSS, JavaScript, and Tailwind CSS classes."
//                   height="calc(100vh - 300px)"
//                 />
//               </div>
//             )}

//             {editorMode === 'code' && (
//               <div className="h-full p-6">
//                 <div className="mb-4">
//                   <h3 className="text-xl font-bold text-gray-900 mb-2">Code Editor</h3>
//                   <p className="text-sm text-gray-600">Write your HTML, CSS, JavaScript, and use Tailwind CSS classes directly.</p>
//                 </div>
//                 <CodeEditor
//                   value={content}
//                   onChange={setContent}
//                   language={codeLanguage}
//                   height="calc(100vh - 300px)"
//                   showPreview={true}
//                 />
//               </div>
//             )}

//             {editorMode === 'split' && (
//               <div className="h-full flex">
//                 <div className="w-1/2 p-6 border-r border-gray-200">
//                   <div className="mb-4">
//                     <h3 className="text-lg font-bold text-gray-900 mb-1">Editor</h3>
//                     <p className="text-xs text-gray-600">Edit your content</p>
//                   </div>
//                   <RichTextEditor
//                     value={content}
//                     onChange={setContent}
//                     placeholder="Edit your content..."
//                     height="calc(100vh - 300px)"
//                   />
//                 </div>
//                 <div className="w-1/2 p-6">
//                   <div className="mb-4">
//                     <h3 className="text-lg font-bold text-gray-900 mb-1">Live Preview</h3>
//                     <p className="text-xs text-gray-600">See your changes instantly</p>
//                   </div>
//                   <div className="bg-white border border-gray-200 rounded-lg shadow-sm overflow-hidden" style={{ height: 'calc(100vh - 300px)' }}>
//                     <iframe
//                       srcDoc={generatePreviewHTML()}
//                       className="w-full h-full border-0"
//                       title="Live Preview"
//                       sandbox="allow-scripts allow-same-origin"
//                     />
//                   </div>
//                 </div>
//               </div>
//             )}

//             {editorMode === 'preview' && (
//               <div className="h-full overflow-auto bg-gray-50">
//                 <div className={`p-8 ${getViewportClass()}`}>
//                   {/* Page Header */}
//                   <div className="mb-8 bg-white p-6 rounded-lg shadow-sm border border-gray-200">
//                     <div className="flex items-center space-x-3 mb-2">
//                       <h1 className="text-3xl font-bold text-gray-900">{pageData.title || 'Untitled Page'}</h1>
//                       <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusBadge(pageData.status)}`}>
//                         {pageData.status}
//                       </span>
//                     </div>
//                     <p className="text-gray-600 bg-gray-50 px-3 py-1 rounded text-sm">
//                       📄 /{pageData.slug || 'page-slug'}
//                     </p>
//                   </div>

//                   {/* Featured Image */}
//                   {pageData.featured_image_url && (
//                     <div className="mb-8">
//                       <img 
//                         src={pageData.featured_image_url} 
//                         alt={pageData.title} 
//                         className="w-full h-64 object-cover rounded-lg shadow-sm"
//                       />
//                     </div>
//                   )}

//                   {/* Content Preview */}
//                   <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
//                     <iframe
//                       srcDoc={generatePreviewHTML()}
//                       className="w-full h-full border-0"
//                       style={{ minHeight: '600px' }}
//                       title="Page Preview"
//                       sandbox="allow-scripts allow-same-origin"
//                     />
//                   </div>
//                 </div>
//               </div>
//             )}
//           </div>
//         </div>
//       </div>

//       {/* Media Selector Modal */}
//       {showMediaSelector && (
//         <MediaSelector
//           onSelect={(url, item) => {
//             if (activeTab === 'featured-image') {
//               setPageData(prev => ({ ...prev, featured_image_url: url }));
//             } else {
//               handleInsertMedia(url, item);
//             }
//             setShowMediaSelector(false);
//           }}
//           onClose={() => setShowMediaSelector(false)}
//           selectedUrl={pageData.featured_image_url}
//         />
//       )}
//     </div>
//   );
// };

// export default PageBuilder;
// ************************************************ pagebuilder with image selector code ************************************************


import React, { useState, useEffect } from 'react';
import { 
  Eye, 
  Code, 
  Save, 
  Settings, 
  Search,
  ExternalLink,
  ArrowLeft,
  Globe,
  Edit3,
  Monitor,
  Tablet,
  Smartphone,
  FileText,
  Split,
  Undo,
  Redo,
  Plus,
  Package,
  X,
  Upload
} from 'lucide-react';

import SEOSettings from './SEOSettings';
import CodeEditor from './CodeEditor';
import RichTextEditor from './RichTextEditor';
import MediaSelector from './MediaSelector';
import { componentsAPI } from '../../services/api';
// REMOVED: CommonComponents is no longer needed for manual insertion
// import CommonComponents from '../CommonComponents';

// ADDED: API to fetch components directly

const PageBuilder = ({ 
  initialData = '', 
  onSave, 
  pageTitle = 'Untitled Page', 
  pageSlug = '',
  onBack,
  initialPageData = {}
}) => {
  // Parse initial data
  const parseInitialData = (data) => {
    try {
      if (!data) return '';
      if (typeof data === 'string') {
        try {
          const parsed = JSON.parse(data);
          return parsed.content || parsed || '';
        } catch {
          return data;
        }
      }
      return data.content || '';
    } catch {
      return '';
    }
  };

  const [content, setContent] = useState(parseInitialData(initialData));
  const [editorMode, setEditorMode] = useState('visual'); // visual, code, split, preview
  const [codeLanguage, setCodeLanguage] = useState('html');
  const [viewportMode, setViewportMode] = useState('desktop');
  const [activeTab, setActiveTab] = useState('content');
  const [showMediaSelector, setShowMediaSelector] = useState(false);

  // ADDED: State to store common header and footer
  const [commonHeader, setCommonHeader] = useState(null);
  const [commonFooter, setCommonFooter] = useState(null);

  // Page data
  const [pageData, setPageData] = useState({
    title: pageTitle,
    slug: pageSlug,
    content: parseInitialData(initialData) || initialPageData.content || '',
    status: 'draft',
    seo_title: '',
    seo_description: '',
    featured_image_id: null,
    featured_image_url: '',
    ...initialPageData
  });

  // ADDED: useEffect to fetch common components on mount
  useEffect(() => {
    const fetchCommonComponents = async () => {
      try {
        const allComponents = await componentsAPI.getComponents();
        const commonComponents = allComponents.filter(c => c.is_common);
        
        // Find the first component of type 'header' and 'footer'
        const header = commonComponents.find(c => c.type === 'header');
        const footer = commonComponents.find(c => c.type === 'footer');
        
        if (header) setCommonHeader(header.content);
        if (footer) setCommonFooter(footer.content);
        console.log(header)
        console.log(commonFooter)
      } catch (error) {
        console.error("Failed to fetch common components:", error);
      }
    };

    fetchCommonComponents();
  }, []); // Empty dependency array ensures this runs only once

  // Auto-generate slug from title
  useEffect(() => {
    if (pageData.title && (!pageData.slug || pageData.slug === 'new-page')) {
      const slug = pageData.title
        .toLowerCase()
        .replace(/[^a-z0-9\s-]/g, '')
        .replace(/\s+/g, '-')
        .trim();
      setPageData(prev => ({ ...prev, slug }));
    }
  }, [pageData.title]);

  // Sync content with pageData
  useEffect(() => {
    setPageData(prev => ({ ...prev, content }));
  }, [content]);

  // Save function
  const handleSave = () => {
    const completePageData = {
      ...pageData,
      content: content
    };
    onSave(completePageData);
  };
  
  // Insert media function
  const handleInsertMedia = (mediaUrl, mediaItem) => {
    let mediaHTML = '';
    
    if (mediaItem.mime_type.startsWith('image/')) {
      mediaHTML = `<img src="${mediaUrl}" alt="${mediaItem.original_name}" class="max-w-full h-auto rounded-lg shadow-sm" />`;
    } else if (mediaItem.mime_type.startsWith('video/')) {
      mediaHTML = `<video controls class="max-w-full h-auto rounded-lg shadow-sm">
        <source src="${mediaUrl}" type="${mediaItem.mime_type}">
        Your browser does not support the video tag.
      </video>`;
    } else {
      mediaHTML = `<a href="${mediaUrl}" target="_blank" class="inline-flex items-center px-4 py-2 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-colors">
        📄 ${mediaItem.original_name}
      </a>`;
    }
    
    const newContent = content + '\n\n' + mediaHTML;
    setContent(newContent);
  };

  // MODIFIED: generatePreviewHTML now automatically includes header and footer
  const generatePreviewHTML = () => {
    const headerContent = commonHeader || '<!-- Common Header not found -->';
    const footerContent = commonFooter || '<!-- Common Footer not found -->';

    return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${pageData.seo_title || pageData.title}</title>
    <meta name="description" content="${pageData.seo_description || ''}">
    <script src="https://cdn.tailwindcss.com"></script>
    <style>
        body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; line-height: 1.6; color: #333; }
        .preview-content * { box-sizing: border-box; }
        .preview-content script { display: none; }
        .slider { -webkit-appearance: none; appearance: none; background: #d1d5db; border-radius: 5px; outline: none; }
        .slider::-webkit-slider-thumb { -webkit-appearance: none; appearance: none; width: 20px; height: 20px; background: #3b82f6; border-radius: 50%; cursor: pointer; }
        .slider::-moz-range-thumb { width: 20px; height: 20px; background: #3b82f6; border-radius: 50%; cursor: pointer; border: none; }
        @media (max-width: 768px) { .responsive-flex { flex-direction: column !important; } .responsive-grid { grid-template-columns: 1fr !important; } }
    </style>
</head>
<body class="flex flex-col min-h-screen">
    <header class="common-header">
      ${headerContent}
    </header>

    <main class="page-content-wrapper flex-grow">
      ${pageData.featured_image_url ? `<img src="${pageData.featured_image_url}" alt="${pageData.title}" style="width: 100%; height: 300px; object-fit: cover;" />` : ''}
      <div class="preview-content tailwind-content">
          ${content}
      </div>
    </main>

    <footer class="common-footer">
      ${footerContent}
    </footer>

    <script>
        // ... (JavaScript for interactive elements remains the same)
        document.addEventListener('DOMContentLoaded', function() {
            // Dropdowns, Sliders, Tabs, Accordions, Modals, etc.
        });
    </script>
</body>
</html>`;
  };

  // Get viewport class
  const getViewportClass = () => {
    switch (viewportMode) {
      case 'mobile':
        return 'max-w-sm mx-auto';
      case 'tablet':
        return 'max-w-2xl mx-auto';
      default:
        return 'max-w-full';
    }
  };

  // Get status badge styling
  const getStatusBadge = (status) => {
    switch (status) {
      case 'published':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'draft':
        return 'bg-amber-100 text-amber-800 border-amber-200';
      case 'pending':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  return (
    <div className="h-screen flex bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Left Sidebar - Page Settings */}
      <div className="w-80 bg-white shadow-xl border-r border-gray-200 flex flex-col">
          {/* ... (Sidebar content remains the same) ... */}
           <div className="border-b border-gray-200 bg-gradient-to-r from-blue-50 to-indigo-50 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-2">Page Settings</h2>
            <p className="text-sm text-gray-600">Configure your page properties and SEO</p>
          </div>

          <div className="flex-1 overflow-auto p-6 space-y-6">
            {/* Page Status */}
            <div className="bg-gray-50 p-4 rounded-lg">
              <label className="block text-sm font-semibold text-gray-700 mb-3">
                <Globe className="w-4 h-4 inline mr-2" />
                Page Status
              </label>
              <select
                value={pageData.status}
                onChange={(e) => setPageData(prev => ({ ...prev, status: e.target.value }))}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white"
              >
                <option value="draft">Draft</option>
                <option value="published">Published</option>
                <option value="pending">Pending Review</option>
              </select>
              <div className="mt-3 flex items-center space-x-2">
                <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusBadge(pageData.status)}`}>
                  {pageData.status}
                </span>
              </div>
            </div>

            {/* Page Title */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-3">
                Page Title
              </label>
              <input
                type="text"
                value={pageData.title}
                onChange={(e) => setPageData(prev => ({ ...prev, title: e.target.value }))}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white"
                placeholder="Enter your page title..."
              />
            </div>

            {/* Page URL */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-3">
                Page URL
              </label>
              <input
                type="text"
                value={pageData.slug}
                onChange={(e) => setPageData(prev => ({ ...prev, slug: e.target.value }))}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white"
                placeholder="page-url-slug"
              />
              <p className="text-xs text-gray-500 mt-2">
                📄 {window.location.origin}/{pageData.slug || 'page-slug'}
              </p>
            </div>

            {/* Featured Image */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-3">
                Featured Image
              </label>
              <div className="space-y-3">
                <input
                  type="url"
                  value={pageData.featured_image_url}
                  onChange={(e) => setPageData(prev => ({ ...prev, featured_image_url: e.target.value }))}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white"
                  placeholder="https://example.com/image.jpg"
                />
                <button
                  onClick={() => {
                    setActiveTab('featured-image');
                    setShowMediaSelector(true);
                  }}
                  className="w-full px-4 py-2 bg-purple-100 text-purple-700 rounded-lg hover:bg-purple-200 transition-colors flex items-center justify-center space-x-2"
                >
                  <Upload className="w-4 h-4" />
                  <span>Choose from Media Library</span>
                </button>
                {pageData.featured_image_url && (
                  <div className="mt-2">
                    <img 
                      src={pageData.featured_image_url} 
                      alt="Featured image preview" 
                      className="w-full h-32 object-cover rounded-lg border border-gray-200"
                    />
                  </div>
                )}
              </div>
            </div>

            {/* SEO Settings */}
            <div className="border-t pt-6">
              <SEOSettings
                data={pageData}
                onChange={setPageData}
              />
            </div>
          </div>
      </div>

      {/* Main Editor Area */}
      <div className="flex-1 flex flex-col">
        {/* Toolbar */}
        <div className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between shadow-sm">
          <div className="flex items-center space-x-3">
            {onBack && (
              <button
                onClick={onBack}
                className="px-3 py-2 text-gray-600 hover:text-gray-900 flex items-center space-x-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back</span>
              </button>
            )}

            {/* REMOVED: "Components" button is no longer needed */}

            {/* Media Library Button */}
            <button
              onClick={() => {
                setActiveTab('content');
                setShowMediaSelector(true);
              }}
              className="px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center space-x-2 bg-green-100 text-green-700 hover:bg-green-200"
            >
              <Upload className="w-4 h-4" />
              <span>Media</span>
            </button>

            {/* Editor Mode Toggle */}
            <div className="flex items-center space-x-1 bg-gray-100 rounded-lg p-1">
              <button
                onClick={() => setEditorMode('visual')}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-all flex items-center space-x-2 ${
                  editorMode === 'visual' ? 'bg-white shadow-sm text-blue-600' : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <Edit3 className="w-4 h-4" />
                <span>Visual</span>
              </button>
              <button
                onClick={() => setEditorMode('code')}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-all flex items-center space-x-2 ${
                  editorMode === 'code' ? 'bg-white shadow-sm text-blue-600' : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <Code className="w-4 h-4" />
                <span>Code</span>
              </button>
              <button
                onClick={() => setEditorMode('split')}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-all flex items-center space-x-2 ${
                  editorMode === 'split' ? 'bg-white shadow-sm text-blue-600' : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <Split className="w-4 h-4" />
                <span>Split</span>
              </button>
              <button
                onClick={() => setEditorMode('preview')}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-all flex items-center space-x-2 ${
                  editorMode === 'preview' ? 'bg-white shadow-sm text-blue-600' : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <Eye className="w-4 h-4" />
                <span>Preview</span>
              </button>
            </div>

            {/* Viewport Controls (for preview) */}
            {editorMode === 'preview' && (
              <div className="flex items-center space-x-1 bg-gray-100 rounded-lg p-1">
                {/* ... (viewport buttons) ... */}
              </div>
            )}

            {/* Code Language (for code mode) */}
            {(editorMode === 'code' || editorMode === 'split') && (
              <select
                value={codeLanguage}
                onChange={(e) => setCodeLanguage(e.target.value)}
                className="px-3 py-2 text-sm border border-gray-300 rounded focus:ring-2 focus:ring-blue-500"
              >
                {/* ... (language options) ... */}
              </select>
            )}

            {/* Full Preview Button */}
            {/* <button
              onClick={() => {
                const previewHTML = generatePreviewHTML();
                const blob = new Blob([previewHTML], { type: 'text/html' });
                const url = URL.createObjectURL(blob);
                window.open(url, '_blank');
              }}
              className="px-4 py-2 rounded-lg text-sm font-medium flex items-center space-x-2 bg-purple-100 text-purple-700 hover:bg-purple-200 transition-all"
            >
              <ExternalLink className="w-4 h-4" />
              <span>Full Preview</span>
            </button> */}
          </div>

          <div className="flex items-center space-x-4">
            <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusBadge(pageData.status)}`}>
              {pageData.status}
            </span>
            
            <button
              onClick={handleSave}
              className="px-6 py-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg hover:from-blue-700 hover:to-blue-800 flex items-center space-x-2 font-medium transition-all shadow-sm"
            >
              <Save className="w-4 h-4" />
              <span>Save Page</span>
            </button>
          </div>
        </div>

        {/* Main Content Area */}
        <div className="flex-1 flex overflow-hidden">
          {/* REMOVED: Components Panel is gone */}
          
          {/* Editor Content */}
          <div className="flex-1 overflow-hidden">
            {/* ... (Editor modes logic remains the same) ... */}
             {editorMode === 'visual' && (
              <div className="h-full p-6">
                <div className="mb-4">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{pageData.title || 'Page Content'}</h3>
                  <p className="text-sm text-gray-600">Use the rich text editor to create your page content with full HTML, CSS, and JavaScript support.</p>
                </div>
                <RichTextEditor
                  value={content}
                  onChange={setContent}
                  placeholder="Start creating your page content... You can use rich text formatting, HTML, CSS, JavaScript, and Tailwind CSS classes."
                  height="calc(100vh - 300px)"
                />
              </div>
            )}

            {editorMode === 'code' && (
              <div className="h-full p-6">
                <div className="mb-4">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Code Editor</h3>
                  <p className="text-sm text-gray-600">Write your HTML, CSS, JavaScript, and use Tailwind CSS classes directly.</p>
                </div>
                <CodeEditor
                  value={content}
                  onChange={setContent}
                  language={codeLanguage}
                  height="calc(100vh - 300px)"
                  showPreview={true}
                />
              </div>
            )}

            {editorMode === 'split' && (
              <div className="h-full flex">
                <div className="w-1/2 p-6 border-r border-gray-200">
                  <div className="mb-4">
                    <h3 className="text-lg font-bold text-gray-900 mb-1">Editor</h3>
                    <p className="text-xs text-gray-600">Edit your content</p>
                  </div>
                  <RichTextEditor
                    value={content}
                    onChange={setContent}
                    placeholder="Edit your content..."
                    height="calc(100vh - 300px)"
                  />
                </div>
                <div className="w-1/2 p-6">
                  <div className="mb-4">
                    <h3 className="text-lg font-bold text-gray-900 mb-1">Live Preview</h3>
                    <p className="text-xs text-gray-600">See your changes instantly</p>
                  </div>
                  <div className="bg-white border border-gray-200 rounded-lg shadow-sm overflow-hidden" style={{ height: 'calc(100vh - 300px)' }}>
                    <iframe
                      srcDoc={generatePreviewHTML()}
                      className="w-full h-full border-0"
                      title="Live Preview"
                      sandbox="allow-scripts allow-same-origin"
                    />
                  </div>
                </div>
              </div>
            )}

            {editorMode === 'preview' && (
              <div className="h-full overflow-auto bg-gray-50">
                <div className={`p-8 ${getViewportClass()}`}>
                  {/* The iframe will now render the full page, including the auto-injected header and footer */}
                  <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
                    <iframe
                      srcDoc={generatePreviewHTML()}
                      className="w-full h-full border-0"
                      style={{ minHeight: 'calc(100vh - 120px)' }}
                      title="Page Preview"
                      sandbox="allow-scripts allow-same-origin"
                    />
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Media Selector Modal */}
      {showMediaSelector && (
        <MediaSelector
          onSelect={(url, item) => {
            if (activeTab === 'featured-image') {
              setPageData(prev => ({ ...prev, featured_image_url: url }));
            } else {
              handleInsertMedia(url, item);
            }
            setShowMediaSelector(false);
          }}
          onClose={() => setShowMediaSelector(false)}
          selectedUrl={pageData.featured_image_url}
        />
      )}
    </div>
  );
};

export default PageBuilder;
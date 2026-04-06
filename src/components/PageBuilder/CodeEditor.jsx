// import React, { useState, useRef } from 'react';
// import Editor from '@monaco-editor/react';
// import {
//   Copy,
//   Download,
//   Play,
//   Settings,
//   Moon,
//   Sun,
//   Code2,
//   FileText,
//   Eye,
//   Split
// } from 'lucide-react';

// const CodeEditor = ({
//   value,
//   onChange,
//   language = 'javascript',
//   theme = 'light',
//   height = '400px',
//   showPreview = false
// }) => {
//   const [editorTheme, setEditorTheme] = useState(theme);
//   const [currentLanguage, setCurrentLanguage] = useState(language);
//   const [viewMode, setViewMode] = useState('code');
//   const editorRef = useRef(null);

//   const languages = [
//     { value: 'javascript', label: 'JavaScript' },
//     { value: 'typescript', label: 'TypeScript' },
//     { value: 'jsx', label: 'JSX' },
//     { value: 'tsx', label: 'TSX' },
//     { value: 'css', label: 'CSS' },
//     { value: 'html', label: 'HTML' },
//     { value: 'json', label: 'JSON' },
//     { value: 'markdown', label: 'Markdown' }
//   ];

//   const copyToClipboard = () => {
//     navigator.clipboard.writeText(value);
//   };

//   const downloadCode = () => {
//     const element = document.createElement('a');
//     const file = new Blob([value], { type: 'text/plain' });
//     element.href = URL.createObjectURL(file);
//     element.download = `code.${currentLanguage}`;
//     document.body.appendChild(element);
//     element.click();
//     document.body.removeChild(element);
//   };

//   const formatCode = () => {
//     if (editorRef.current) {
//       editorRef.current.getAction('editor.action.formatDocument').run();
//     }
//   };

//   const handleEditorDidMount = (editor) => {
//     editorRef.current = editor;
//   };

//   const renderPreview = () => {
//     if (currentLanguage === 'jsx' || currentLanguage === 'tsx') {
//       return (
//         <div className="p-4 bg-gray-50 border-l">
//           <div className="mb-2 text-sm font-medium text-gray-600">Live Preview:</div>
//           <div className="bg-white p-4 rounded border">
//             <div dangerouslySetInnerHTML={{ __html: value }} />
//           </div>
//         </div>
//       );
//     }

//     return (
//       <div className="p-4 bg-gray-50 border-l">
//         <div className="mb-2 text-sm font-medium text-gray-600">Code Preview:</div>
//         <pre className="bg-gray-900 text-green-400 p-4 rounded text-sm overflow-auto">
//           <code>{value}</code>
//         </pre>
//       </div>
//     );
//   };

//   return (
//     <div className="border border-gray-300 rounded-lg overflow-hidden">
//       <div className="bg-gray-50 border-b border-gray-300 p-2 flex items-center justify-between">
//         <div className="flex items-center space-x-2">
//           <select
//             value={currentLanguage}
//             onChange={(e) => setCurrentLanguage(e.target.value)}
//             className="px-3 py-1 text-sm border border-gray-300 rounded focus:ring-2 focus:ring-blue-500"
//           >
//             {languages.map(lang => (
//               <option key={lang.value} value={lang.value}>{lang.label}</option>
//             ))}
//           </select>

//           <div className="flex border border-gray-300 rounded overflow-hidden">
//             <button
//               onClick={() => setViewMode('code')}
//               className={`px-3 py-1 text-sm flex items-center space-x-1 ${
//                 viewMode === 'code' ? 'bg-blue-500 text-white' : 'bg-white hover:bg-gray-100'
//               }`}
//             >
//               <Code2 className="w-4 h-4" />
//               <span>Code</span>
//             </button>
//             <button
//               onClick={() => setViewMode('preview')}
//               className={`px-3 py-1 text-sm flex items-center space-x-1 border-l border-gray-300 ${
//                 viewMode === 'preview' ? 'bg-blue-500 text-white' : 'bg-white hover:bg-gray-100'
//               }`}
//             >
//               <Eye className="w-4 h-4" />
//               <span>Preview</span>
//             </button>
//             <button
//               onClick={() => setViewMode('split')}
//               className={`px-3 py-1 text-sm flex items-center space-x-1 border-l border-gray-300 ${
//                 viewMode === 'split' ? 'bg-blue-500 text-white' : 'bg-white hover:bg-gray-100'
//               }`}
//             >
//               <Split className="w-4 h-4" />
//               <span>Split</span>
//             </button>
//           </div>
//         </div>

//         <div className="flex items-center space-x-2">
//           <button
//             onClick={copyToClipboard}
//             className="p-2 hover:bg-gray-200 rounded transition-colors"
//             title="Copy to Clipboard"
//           >
//             <Copy className="w-4 h-4" />
//           </button>
//           <button
//             onClick={downloadCode}
//             className="p-2 hover:bg-gray-200 rounded transition-colors"
//             title="Download Code"
//           >
//             <Download className="w-4 h-4" />
//           </button>
//           <button
//             onClick={formatCode}
//             className="p-2 hover:bg-gray-200 rounded transition-colors"
//             title="Format Code"
//           >
//             <Settings className="w-4 h-4" />
//           </button>
//           <button
//             onClick={() => setEditorTheme(editorTheme === 'light' ? 'dark' : 'light')}
//             className="p-2 hover:bg-gray-200 rounded transition-colors"
//             title="Toggle Theme"
//           >
//             {editorTheme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
//           </button>
//         </div>
//       </div>

//       <div className="flex" style={{ height }}>
//         {(viewMode === 'code' || viewMode === 'split') && (
//           <div className={viewMode === 'split' ? 'flex-1' : 'w-full'}>
//             <Editor
//               height="100%"
//               language={currentLanguage}
//               value={value}
//               onChange={(val) => onChange(val || '')}
//               onMount={handleEditorDidMount}
//               theme={editorTheme === 'dark' ? 'vs-dark' : 'light'}
//               options={{
//                 minimap: { enabled: false },
//                 fontSize: 14,
//                 lineNumbers: 'on',
//                 roundedSelection: false,
//                 scrollBeyondLastLine: false,
//                 automaticLayout: true,
//                 tabSize: 2,
//                 insertSpaces: true,
//                 wordWrap: 'on',
//                 suggestOnTriggerCharacters: true,
//                 acceptSuggestionOnEnter: 'on',
//                 snippetSuggestions: 'top'
//               }}
//             />
//           </div>
//         )}

//         {(viewMode === 'preview' || viewMode === 'split') && (
//           <div className={viewMode === 'split' ? 'flex-1' : 'w-full'}>
//             {renderPreview()}
//           </div>
//         )}
//       </div>

//       <div className="bg-gray-100 border-t border-gray-300 px-4 py-2 text-xs text-gray-600 flex justify-between">
//         <div>
//           Language: {languages.find(l => l.value === currentLanguage)?.label} | 
//           Theme: {editorTheme} | 
//           Lines: {value.split('\n').length}
//         </div>
//         <div>
//           Characters: {value.length}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default CodeEditor;
import React, { useState, useRef } from 'react';
import Editor from '@monaco-editor/react';
import {
  Copy,
  Download,
  Settings,
  Moon,
  Sun,
  Code2,
  Eye,
  Split,
  Play
} from 'lucide-react';

const CodeEditor = ({
  value,
  onChange,
  language = 'html',
  theme = 'light',
  height = '400px',
  showPreview = false
}) => {
  const [editorTheme, setEditorTheme] = useState(theme);
  const [currentLanguage, setCurrentLanguage] = useState(language);
  const [viewMode, setViewMode] = useState('code');
  const editorRef = useRef(null);

  const languages = [
    { value: 'html', label: 'HTML' },
    { value: 'javascript', label: 'JavaScript' },
    { value: 'css', label: 'CSS' }
  ];

  const copyToClipboard = () => {
    navigator.clipboard.writeText(value);
  };

  const downloadCode = () => {
    const element = document.createElement('a');
    const file = new Blob([value], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    
    // Set appropriate file extension
    let extension = 'txt';
    switch (currentLanguage) {
      case 'html':
        extension = 'html';
        break;
      case 'javascript':
        extension = 'js';
        break;
      case 'css':
        extension = 'css';
        break;
    }
    
    element.download = `code.${extension}`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const formatCode = () => {
    if (editorRef.current) {
      editorRef.current.getAction('editor.action.formatDocument').run();
    }
  };

  const runCode = () => {
    if (currentLanguage === 'html') {
      // Open HTML in new window
      const newWindow = window.open();
      newWindow.document.write(value);
      newWindow.document.close();
    } else if (currentLanguage === 'javascript') {
      // Execute JavaScript
      try {
        eval(value);
      } catch (error) {
        console.error('JavaScript execution error:', error);
        alert('JavaScript Error: ' + error.message);
      }
    }
  };

  const handleEditorDidMount = (editor) => {
    editorRef.current = editor;
  };

  const renderPreview = () => {
    if (currentLanguage === 'html') {
      return (
        <div className="p-4 bg-gray-50 border-l h-full overflow-auto">
          <div className="mb-2 text-sm font-medium text-gray-600">Live Preview:</div>
          <div className="bg-white border rounded min-h-[300px]">
            <iframe
              srcDoc={value}
              className="w-full h-full min-h-[300px] border-0"
              title="HTML Preview"
              sandbox="allow-scripts allow-same-origin"
            />
          </div>
        </div>
      );
    }

    if (currentLanguage === 'css') {
      return (
        <div className="p-4 bg-gray-50 border-l h-full overflow-auto">
          <div className="mb-2 text-sm font-medium text-gray-600">CSS Preview:</div>
          <div className="bg-white p-4 rounded border min-h-[300px]">
            <style dangerouslySetInnerHTML={{ __html: value }} />
            <div className="space-y-4">
              <div className="sample-element p-4 border rounded">
                <h3 className="text-lg font-semibold mb-2">Sample Element</h3>
                <p className="text-gray-600">This is a sample element to preview your CSS styles.</p>
                <button className="mt-2 px-4 py-2 bg-blue-500 text-white rounded">Sample Button</button>
              </div>
            </div>
          </div>
        </div>
      );
    }

    return (
      <div className="p-4 bg-gray-50 border-l h-full overflow-auto">
        <div className="mb-2 text-sm font-medium text-gray-600">Code Preview:</div>
        <pre className="bg-gray-900 text-green-400 p-4 rounded text-sm overflow-auto min-h-[300px]">
          <code>{value}</code>
        </pre>
      </div>
    );
  };

  return (
    <div className="border border-gray-300 rounded-lg overflow-hidden">
      <div className="bg-gray-50 border-b border-gray-300 p-2 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <select
            value={currentLanguage}
            onChange={(e) => setCurrentLanguage(e.target.value)}
            className="px-3 py-1 text-sm border border-gray-300 rounded focus:ring-2 focus:ring-blue-500"
          >
            {languages.map(lang => (
              <option key={lang.value} value={lang.value}>{lang.label}</option>
            ))}
          </select>

          <div className="flex border border-gray-300 rounded overflow-hidden">
            <button
              onClick={() => setViewMode('code')}
              className={`px-3 py-1 text-sm flex items-center space-x-1 ${
                viewMode === 'code' ? 'bg-blue-500 text-white' : 'bg-white hover:bg-gray-100'
              }`}
            >
              <Code2 className="w-4 h-4" />
              <span>Code</span>
            </button>
            <button
              onClick={() => setViewMode('preview')}
              className={`px-3 py-1 text-sm flex items-center space-x-1 border-l border-gray-300 ${
                viewMode === 'preview' ? 'bg-blue-500 text-white' : 'bg-white hover:bg-gray-100'
              }`}
            >
              <Eye className="w-4 h-4" />
              <span>Preview</span>
            </button>
            <button
              onClick={() => setViewMode('split')}
              className={`px-3 py-1 text-sm flex items-center space-x-1 border-l border-gray-300 ${
                viewMode === 'split' ? 'bg-blue-500 text-white' : 'bg-white hover:bg-gray-100'
              }`}
            >
              <Split className="w-4 h-4" />
              <span>Split</span>
            </button>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={runCode}
            className="p-2 hover:bg-gray-200 rounded transition-colors"
            title="Run Code"
          >
            <Play className="w-4 h-4" />
          </button>
          <button
            onClick={copyToClipboard}
            className="p-2 hover:bg-gray-200 rounded transition-colors"
            title="Copy to Clipboard"
          >
            <Copy className="w-4 h-4" />
          </button>
          <button
            onClick={downloadCode}
            className="p-2 hover:bg-gray-200 rounded transition-colors"
            title="Download Code"
          >
            <Download className="w-4 h-4" />
          </button>
          <button
            onClick={formatCode}
            className="p-2 hover:bg-gray-200 rounded transition-colors"
            title="Format Code"
          >
            <Settings className="w-4 h-4" />
          </button>
          <button
            onClick={() => setEditorTheme(editorTheme === 'light' ? 'dark' : 'light')}
            className="p-2 hover:bg-gray-200 rounded transition-colors"
            title="Toggle Theme"
          >
            {editorTheme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
          </button>
        </div>
      </div>

      <div className="flex" style={{ height }}>
        {(viewMode === 'code' || viewMode === 'split') && (
          <div className={viewMode === 'split' ? 'flex-1' : 'w-full'}>
            <Editor
              height="100%"
              language={currentLanguage}
              value={value}
              onChange={(val) => onChange(val || '')}
              onMount={handleEditorDidMount}
              theme={editorTheme === 'dark' ? 'vs-dark' : 'light'}
              options={{
                minimap: { enabled: false },
                fontSize: 14,
                lineNumbers: 'on',
                roundedSelection: false,
                scrollBeyondLastLine: false,
                automaticLayout: true,
                tabSize: 2,
                insertSpaces: true,
                wordWrap: 'on',
                suggestOnTriggerCharacters: true,
                acceptSuggestionOnEnter: 'on',
                snippetSuggestions: 'top',
                // HTML specific options
                ...(currentLanguage === 'html' && {
                  formatOnPaste: true,
                  formatOnType: true,
                }),
                // JavaScript specific options
                ...(currentLanguage === 'javascript' && {
                  quickSuggestions: true,
                  parameterHints: { enabled: true },
                  suggestOnTriggerCharacters: true,
                }),
                // CSS specific options
                ...(currentLanguage === 'css' && {
                  colorDecorators: true,
                  formatOnPaste: true,
                })
              }}
            />
          </div>
        )}

        {(viewMode === 'preview' || viewMode === 'split') && (
          <div className={viewMode === 'split' ? 'flex-1' : 'w-full'}>
            {renderPreview()}
          </div>
        )}
      </div>

      <div className="bg-gray-100 border-t border-gray-300 px-4 py-2 text-xs text-gray-600 flex justify-between">
        <div>
          Language: {languages.find(l => l.value === currentLanguage)?.label} | 
          Theme: {editorTheme} | 
          Lines: {value.split('\n').length}
        </div>
        <div>
          Characters: {value.length}
        </div>
      </div>
    </div>
  );
};

export default CodeEditor;
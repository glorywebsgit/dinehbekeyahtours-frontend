
import React, { useState, useRef, useEffect } from 'react';
import { 
  Bold, 
  Italic, 
  Underline, 
  List, 
  ListOrdered, 
  Link, 
  Image, 
  AlignLeft, 
  AlignCenter, 
  AlignRight,
  Quote,
  Code,
  Undo,
  Redo,
  Code2,
  Eye,
  FileText,
  Palette,
  Type,
  Layers,
  ChevronDown,
  Play,
  Zap
} from 'lucide-react';
import CodeEditor from './CodeEditor';

const RichTextEditor = ({ value, onChange, placeholder = "Start writing...", height = "400px" }) => {
  const editorRef = useRef(null);
  const [showLinkDialog, setShowLinkDialog] = useState(false);
  const [linkUrl, setLinkUrl] = useState('');
  const [editorMode, setEditorMode] = useState('rich');
  const [codeLanguage, setCodeLanguage] = useState('jsx');
  const [showColorPicker, setShowColorPicker] = useState(false);
  const [showFontSizeMenu, setShowFontSizeMenu] = useState(false);
  const [showTailwindMenu, setShowTailwindMenu] = useState(false);
  const [showInteractiveMenu, setShowInteractiveMenu] = useState(false);

  // Execute JavaScript in the editor content
  const executeJavaScript = (container) => {
    if (!container) return;
    
    // Find and execute all script tags
    const scripts = container.querySelectorAll('script');
    scripts.forEach(script => {
      try {
        // Create a new script element to execute
        const newScript = document.createElement('script');
        if (script.src) {
          newScript.src = script.src;
        } else {
          newScript.textContent = script.textContent;
        }
        
        // Remove the old script and add the new one
        script.parentNode.removeChild(script);
        container.appendChild(newScript);
        
        // Execute inline scripts immediately
        if (!script.src && script.textContent) {
          eval(script.textContent);
        }
      } catch (error) {
        console.warn('Error executing script:', error);
      }
    });

    // Initialize interactive elements
    initializeInteractiveElements(container);
  };

  // Initialize interactive elements like dropdowns, sliders, etc.
  const initializeInteractiveElements = (container) => {
    // Initialize dropdowns
    const dropdowns = container.querySelectorAll('[data-dropdown]');
    dropdowns.forEach(dropdown => {
      const button = dropdown.querySelector('[data-dropdown-button]');
      const menu = dropdown.querySelector('[data-dropdown-menu]');
      
      if (button && menu) {
        button.addEventListener('click', (e) => {
          e.preventDefault();
          menu.classList.toggle('hidden');
        });
        
        // Close dropdown when clicking outside
        document.addEventListener('click', (e) => {
          if (!dropdown.contains(e.target)) {
            menu.classList.add('hidden');
          }
        });
      }
    });

    // Initialize sliders
    const sliders = container.querySelectorAll('[data-slider]');
    sliders.forEach(slider => {
      const input = slider.querySelector('input[type="range"]');
      const output = slider.querySelector('[data-slider-output]');
      
      if (input && output) {
        input.addEventListener('input', (e) => {
          output.textContent = e.target.value;
        });
      }
    });

    // Initialize tabs
    const tabGroups = container.querySelectorAll('[data-tabs]');
    tabGroups.forEach(tabGroup => {
      const buttons = tabGroup.querySelectorAll('[data-tab-button]');
      const contents = tabGroup.querySelectorAll('[data-tab-content]');
      
      buttons.forEach(button => {
        button.addEventListener('click', (e) => {
          e.preventDefault();
          const target = button.dataset.tabButton;
          
          // Hide all contents and remove active states
          contents.forEach(content => content.classList.add('hidden'));
          buttons.forEach(btn => btn.classList.remove('bg-blue-500', 'text-white'));
          
          // Show target content and activate button
          const targetContent = tabGroup.querySelector(`[data-tab-content="${target}"]`);
          if (targetContent) {
            targetContent.classList.remove('hidden');
            button.classList.add('bg-blue-500', 'text-white');
          }
        });
      });
    });

    // Initialize accordions
    const accordions = container.querySelectorAll('[data-accordion]');
    accordions.forEach(accordion => {
      const button = accordion.querySelector('[data-accordion-button]');
      const content = accordion.querySelector('[data-accordion-content]');
      
      if (button && content) {
        button.addEventListener('click', (e) => {
          e.preventDefault();
          content.classList.toggle('hidden');
          
          // Rotate arrow icon if present
          const arrow = button.querySelector('[data-accordion-arrow]');
          if (arrow) {
            arrow.classList.toggle('rotate-180');
          }
        });
      }
    });

    // Initialize modals
    const modalTriggers = container.querySelectorAll('[data-modal-trigger]');
    modalTriggers.forEach(trigger => {
      trigger.addEventListener('click', (e) => {
        e.preventDefault();
        const modalId = trigger.dataset.modalTrigger;
        const modal = document.querySelector(`[data-modal="${modalId}"]`);
        if (modal) {
          modal.classList.remove('hidden');
        }
      });
    });

    const modalCloses = container.querySelectorAll('[data-modal-close]');
    modalCloses.forEach(close => {
      close.addEventListener('click', (e) => {
        e.preventDefault();
        const modal = close.closest('[data-modal]');
        if (modal) {
          modal.classList.add('hidden');
        }
      });
    });

    // Initialize form validation
    const forms = container.querySelectorAll('form[data-validate]');
    forms.forEach(form => {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const inputs = form.querySelectorAll('input[required], textarea[required]');
        let valid = true;
        
        inputs.forEach(input => {
          if (!input.value.trim()) {
            input.classList.add('border-red-500');
            valid = false;
          } else {
            input.classList.remove('border-red-500');
          }
        });
        
        if (valid) {
          alert('Form submitted successfully!');
        }
      });
    });

    // Initialize tooltips
    const tooltips = container.querySelectorAll('[data-tooltip]');
    tooltips.forEach(tooltip => {
      const text = tooltip.dataset.tooltip;
      
      tooltip.addEventListener('mouseenter', (e) => {
        const tooltipEl = document.createElement('div');
        tooltipEl.className = 'absolute bg-black text-white text-xs px-2 py-1 rounded shadow-lg z-50';
        tooltipEl.textContent = text;
        tooltipEl.style.top = e.target.offsetTop - 30 + 'px';
        tooltipEl.style.left = e.target.offsetLeft + 'px';
        tooltipEl.id = 'tooltip-' + Math.random();
        
        e.target.parentNode.appendChild(tooltipEl);
        e.target.tooltipId = tooltipEl.id;
      });
      
      tooltip.addEventListener('mouseleave', (e) => {
        if (e.target.tooltipId) {
          const tooltipEl = document.getElementById(e.target.tooltipId);
          if (tooltipEl) {
            tooltipEl.remove();
          }
        }
      });
    });
  };

  // Process content to ensure Tailwind classes and JavaScript work
  useEffect(() => {
    if (editorRef.current && value) {
      // Force re-render of Tailwind classes
      const tempDiv = document.createElement('div');
      tempDiv.innerHTML = value;
      
      // Process all elements to ensure Tailwind classes are applied
      const processElement = (element) => {
        if (element.classList) {
          // Force browser to recognize Tailwind classes
          element.classList.forEach(className => {
            if (className.startsWith('bg-') || className.startsWith('text-') || 
                className.startsWith('p-') || className.startsWith('m-') ||
                className.startsWith('rounded') || className.startsWith('shadow') ||
                className.startsWith('border') || className.startsWith('flex') ||
                className.startsWith('grid') || className.startsWith('w-') ||
                className.startsWith('h-') || className.startsWith('max-w') ||
                className.startsWith('font-') || className.startsWith('hover:') ||
                className.startsWith('hidden') || className.startsWith('transition') ||
                className.startsWith('transform') || className.startsWith('rotate')) {
              element.classList.remove(className);
              element.classList.add(className);
            }
          });
        }
        
        // Process child elements
        Array.from(element.children).forEach(processElement);
      };
      
      Array.from(tempDiv.children).forEach(processElement);
      
      if (editorRef.current.innerHTML !== tempDiv.innerHTML) {
        editorRef.current.innerHTML = tempDiv.innerHTML;
        // Execute JavaScript after content is set
        executeJavaScript(editorRef.current);
      }
    }
  }, [value]);

  const execCommand = (command, value = null) => {
    document.execCommand(command, false, value);
    editorRef.current?.focus();
    setTimeout(() => {
      if (onChange) {
        onChange(editorRef.current?.innerHTML || '');
      }
    }, 0);
  };

  const handleKeyDown = (e) => {
    if (e.ctrlKey || e.metaKey) {
      switch (e.key) {
        case 'b':
          e.preventDefault();
          execCommand('bold');
          break;
        case 'i':
          e.preventDefault();
          execCommand('italic');
          break;
        case 'u':
          e.preventDefault();
          execCommand('underline');
          break;
        case 'z':
          e.preventDefault();
          execCommand('undo');
          break;
        case 'y':
          e.preventDefault();
          execCommand('redo');
          break;
      }
    }
  };

  const insertLink = () => {
    if (linkUrl) {
      execCommand('createLink', linkUrl);
      setShowLinkDialog(false);
      setLinkUrl('');
    }
  };

  const insertImage = () => {
    const url = prompt('Enter image URL:');
    if (url) {
      execCommand('insertImage', url);
    }
  };

  const formatBlock = (tag) => {
    execCommand('formatBlock', tag);
  };

  const insertCodeBlock = () => {
    const codeContent = prompt('Enter your code:');
    if (codeContent) {
      const codeHtml = `<pre class="bg-gray-100 p-4 rounded-lg border overflow-x-auto my-4"><code class="text-sm font-mono">${codeContent}</code></pre>`;
      execCommand('insertHTML', codeHtml);
    }
  };

  const insertHTML = (html) => {
    execCommand('insertHTML', html);
    // Execute JavaScript after insertion
    setTimeout(() => {
      executeJavaScript(editorRef.current);
    }, 100);
  };


  const colors = [
    '#000000', '#333333', '#666666', '#999999', '#cccccc', '#ffffff',
    '#ff0000', '#ff6600', '#ffcc00', '#33cc33', '#0066cc', '#6600cc',
    '#ff3366', '#ff9933', '#ffff33', '#66ff66', '#3399ff', '#9966ff'
  ];

  const fontSizes = [
    { label: 'Small', value: '1' },
    { label: 'Normal', value: '3' },
    { label: 'Large', value: '5' },
    { label: 'Extra Large', value: '7' }
  ];

  const toolbarButtons = [
    { icon: Bold, command: 'bold', title: 'Bold (Ctrl+B)' },
    { icon: Italic, command: 'italic', title: 'Italic (Ctrl+I)' },
    { icon: Underline, command: 'underline', title: 'Underline (Ctrl+U)' },
    { icon: List, command: 'insertUnorderedList', title: 'Bullet List' },
    { icon: ListOrdered, command: 'insertOrderedList', title: 'Numbered List' },
    { icon: AlignLeft, command: 'justifyLeft', title: 'Align Left' },
    { icon: AlignCenter, command: 'justifyCenter', title: 'Align Center' },
    { icon: AlignRight, command: 'justifyRight', title: 'Align Right' },
    { icon: Quote, command: 'formatBlock', value: 'blockquote', title: 'Quote' },
    { icon: Undo, command: 'undo', title: 'Undo (Ctrl+Z)' },
    { icon: Redo, command: 'redo', title: 'Redo (Ctrl+Y)' }
  ];

  const renderRichTextEditor = () => (
    <div className="border border-gray-300 rounded-lg overflow-hidden">
      {/* Rich Text Toolbar */}
      <div className="bg-gray-50 border-b border-gray-300 p-2 flex flex-wrap gap-1 items-center">
        {/* Format Dropdown */}
        <select
          onChange={(e) => formatBlock(e.target.value)}
          className="px-2 py-1 text-sm border border-gray-300 rounded mr-2"
          defaultValue=""
        >
          <option value="">Format</option>
          <option value="h1">Heading 1</option>
          <option value="h2">Heading 2</option>
          <option value="h3">Heading 3</option>
          <option value="h4">Heading 4</option>
          <option value="h5">Heading 5</option>
          <option value="h6">Heading 6</option>
          <option value="p">Paragraph</option>
        </select>

        {/* Font Size */}
        <div className="relative">
          <button
            onClick={() => setShowFontSizeMenu(!showFontSizeMenu)}
            className="p-2 hover:bg-gray-200 rounded transition-colors flex items-center space-x-1"
            title="Font Size"
          >
            <Type className="w-4 h-4" />
          </button>
          {showFontSizeMenu && (
            <div className="absolute top-full left-0 mt-1 bg-white border border-gray-300 rounded shadow-lg z-10">
              {fontSizes.map((size) => (
                <button
                  key={size.value}
                  onClick={() => {
                    execCommand('fontSize', size.value);
                    setShowFontSizeMenu(false);
                  }}
                  className="block w-full text-left px-3 py-2 hover:bg-gray-100 text-sm"
                >
                  {size.label}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Color Picker */}
        <div className="relative">
          <button
            onClick={() => setShowColorPicker(!showColorPicker)}
            className="p-2 hover:bg-gray-200 rounded transition-colors"
            title="Text Color"
          >
            <Palette className="w-4 h-4" />
          </button>
          {showColorPicker && (
            <div className="absolute top-full left-0 mt-1 bg-white border border-gray-300 rounded shadow-lg p-2 z-10">
              <div className="grid grid-cols-6 gap-1">
                {colors.map((color) => (
                  <button
                    key={color}
                    onClick={() => {
                      execCommand('foreColor', color);
                      setShowColorPicker(false);
                    }}
                    className="w-6 h-6 rounded border border-gray-300 hover:scale-110 transition-transform"
                    style={{ backgroundColor: color }}
                    title={color}
                  />
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Toolbar Buttons */}
        {toolbarButtons.map((button, index) => (
          <button
            key={index}
            type="button"
            onClick={() => execCommand(button.command, button.value)}
            className="p-2 hover:bg-gray-200 rounded transition-colors"
            title={button.title}
          >
            <button.icon className="w-4 h-4" />
          </button>
        ))}

        {/* Special Buttons */}
        <button
          type="button"
          onClick={() => setShowLinkDialog(true)}
          className="p-2 hover:bg-gray-200 rounded transition-colors"
          title="Insert Link"
        >
          <Link className="w-4 h-4" />
        </button>

        <button
          type="button"
          onClick={insertImage}
          className="p-2 hover:bg-gray-200 rounded transition-colors"
          title="Insert Image"
        >
          <Image className="w-4 h-4" />
        </button>

        <button
          type="button"
          onClick={insertCodeBlock}
          className="p-2 hover:bg-gray-200 rounded transition-colors"
          title="Insert Code Block"
        >
          <Code className="w-4 h-4" />
        </button>

    
      </div>

      {/* Rich Text Editor with Enhanced HTML and JavaScript Support */}
      {/* <div
        ref={editorRef}
        contentEditable
        className="p-4 focus:outline-none prose max-w-none tailwind-content interactive-content"
        style={{ minHeight: height }}
        onInput={(e) => {
          if (onChange) {
            onChange(e.target.innerHTML);
          }
        }}
        onKeyDown={handleKeyDown}
        dangerouslySetInnerHTML={{ __html: value }}
        data-placeholder={placeholder}
      /> */}
      <div
  ref={editorRef}
  contentEditable
  className="p-4 focus:outline-none prose max-w-none tailwind-content interactive-content"
  style={{
    minHeight: height,
    position: 'relative',            // Optional but helps with other positioning
    transform: 'translateZ(0)',      // 👈 This is the magic line
    overflow: 'auto',                // Allow scrolling if needed
  }}
  onInput={(e) => {
    if (onChange) {
      onChange(e.target.innerHTML);
    }
  }}
  onKeyDown={handleKeyDown}
  dangerouslySetInnerHTML={{ __html: value }}
  data-placeholder={placeholder}
/>
    </div>
  );

  return (
    <div className="w-full">
      {/* Mode Selector */}
      <div className="mb-4 flex items-center space-x-2">
        <div className="flex border border-gray-300 rounded overflow-hidden">
          <button
            onClick={() => setEditorMode('rich')}
            className={`px-4 py-2 text-sm flex items-center space-x-2 ${
              editorMode === 'rich' ? 'bg-blue-500 text-white' : 'bg-white hover:bg-gray-100'
            }`}
          >
            <FileText className="w-4 h-4" />
            <span>Rich Text</span>
          </button>
          <button
            onClick={() => setEditorMode('code')}
            className={`px-4 py-2 text-sm flex items-center space-x-2 border-l border-gray-300 ${
              editorMode === 'code' ? 'bg-blue-500 text-white' : 'bg-white hover:bg-gray-100'
            }`}
          >
            <Code2 className="w-4 h-4" />
            <span>Code Editor</span>
          </button>
          <button
            onClick={() => setEditorMode('split')}
            className={`px-4 py-2 text-sm flex items-center space-x-2 border-l border-gray-300 ${
              editorMode === 'split' ? 'bg-blue-500 text-white' : 'bg-white hover:bg-gray-100'
            }`}
          >
            <Eye className="w-4 h-4" />
            <span>Split View</span>
          </button>
        </div>

        {editorMode === 'code' && (
          <select
            value={codeLanguage}
            onChange={(e) => setCodeLanguage(e.target.value)}
            className="px-3 py-2 text-sm border border-gray-300 rounded focus:ring-2 focus:ring-blue-500"
          >
            
            <option value="javascript">JavaScript</option>
            <option value="css">CSS</option>
            <option value="html">HTML</option>
          </select>
        )}
      </div>

      {/* Editor Content */}
      <div className={editorMode === 'split' ? 'grid grid-cols-2 gap-4' : ''}>
        {/* Rich Text Editor */}
        {(editorMode === 'rich' || editorMode === 'split') && (
          <div>
            {renderRichTextEditor()}
          </div>
        )}

        {/* Code Editor */}
        {(editorMode === 'code' || editorMode === 'split') && (
          <div>
            <CodeEditor
              value={value}
              onChange={onChange}
              language={codeLanguage}
              height={height}
              showPreview={false}
            />
          </div>
        )}
      </div>

      {/* Link Dialog */}
      {showLinkDialog && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg shadow-lg max-w-md w-full mx-4">
            <h3 className="text-lg font-semibold mb-4">Insert Link</h3>
            <input
              type="url"
              value={linkUrl}
              onChange={(e) => setLinkUrl(e.target.value)}
              placeholder="Enter URL"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg mb-4 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              autoFocus
            />
            <div className="flex space-x-2">
              <button
                onClick={insertLink}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex-1"
              >
                Insert
              </button>
              <button
                onClick={() => {
                  setShowLinkDialog(false);
                  setLinkUrl('');
                }}
                className="px-4 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 flex-1"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Enhanced Styles for Full HTML/JavaScript Support */}
      <style jsx>{`
        [contenteditable]:empty:before {
          content: attr(data-placeholder);
          color: #9ca3af;
          pointer-events: none;
        }
        
        /* Enhanced Interactive Content Support */
        .interactive-content * {
          box-sizing: border-box;
        }
        
        .interactive-content script {
          display: none;
        }
        
        /* Slider Styles */
        .slider {
          -webkit-appearance: none;
          appearance: none;
          background: #d1d5db;
          border-radius: 5px;
          outline: none;
        }
        
        .slider::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          width: 20px;
          height: 20px;
          background: #3b82f6;
          border-radius: 50%;
          cursor: pointer;
        }
        
        .slider::-moz-range-thumb {
          width: 20px;
          height: 20px;
          background: #3b82f6;
          border-radius: 50%;
          cursor: pointer;
          border: none;
        }
        
        /* Prose styles */
        .prose h1 { font-size: 2em; font-weight: bold; margin: 0.67em 0; }
        .prose h2 { font-size: 1.5em; font-weight: bold; margin: 0.75em 0; }
        .prose h3 { font-size: 1.17em; font-weight: bold; margin: 0.83em 0; }
        .prose h4 { font-size: 1em; font-weight: bold; margin: 1.12em 0; }
        .prose h5 { font-size: 0.83em; font-weight: bold; margin: 1.5em 0; }
        .prose h6 { font-size: 0.75em; font-weight: bold; margin: 1.67em 0; }
        .prose p { margin: 1em 0; }
        .prose ul, .prose ol { margin: 1em 0; padding-left: 2em; }
        .prose blockquote { 
          margin: 1em 0; 
          padding-left: 1em; 
          border-left: 4px solid #e5e7eb; 
          color: #6b7280; 
        }
        .prose pre { 
          background: #f3f4f6; 
          padding: 1em; 
          border-radius: 0.375rem; 
          overflow-x: auto; 
          font-family: monospace; 
        }
        .prose code {
          background: #f3f4f6;
          padding: 0.2em 0.4em;
          border-radius: 0.25rem;
          font-family: monospace;
          font-size: 0.875em;
        }

        /* Enhanced Tailwind CSS Support - Force all classes to work */
        .tailwind-content * {
          box-sizing: border-box;
        }
        
        /* Layout & Display */
        .tailwind-content .block { display: block !important; }
        .tailwind-content .inline-block { display: inline-block !important; }
        .tailwind-content .inline { display: inline !important; }
        .tailwind-content .flex { display: flex !important; }
        .tailwind-content .inline-flex { display: inline-flex !important; }
        .tailwind-content .grid { display: grid !important; }
        .tailwind-content .hidden { display: none !important; }
        
        /* Flexbox */
        .tailwind-content .flex-col { flex-direction: column !important; }
        .tailwind-content .flex-row { flex-direction: row !important; }
        .tailwind-content .flex-wrap { flex-wrap: wrap !important; }
        .tailwind-content .items-center { align-items: center !important; }
        .tailwind-content .items-start { align-items: flex-start !important; }
        .tailwind-content .items-end { align-items: flex-end !important; }
        .tailwind-content .justify-center { justify-content: center !important; }
        .tailwind-content .justify-between { justify-content: space-between !important; }
        .tailwind-content .justify-around { justify-content: space-around !important; }
        .tailwind-content .flex-1 { flex: 1 1 0% !important; }
        .tailwind-content .flex-grow { flex-grow: 1 !important; }
        .tailwind-content .flex-shrink-0 { flex-shrink: 0 !important; }
        
        /* Grid */
        .tailwind-content .grid-cols-1 { grid-template-columns: repeat(1, minmax(0, 1fr)) !important; }
        .tailwind-content .grid-cols-2 { grid-template-columns: repeat(2, minmax(0, 1fr)) !important; }
        .tailwind-content .grid-cols-3 { grid-template-columns: repeat(3, minmax(0, 1fr)) !important; }
        .tailwind-content .gap-1 { gap: 0.25rem !important; }
        .tailwind-content .gap-2 { gap: 0.5rem !important; }
        .tailwind-content .gap-4 { gap: 1rem !important; }
        
        /* Positioning */
        .tailwind-content .relative { position: relative !important; }
        .tailwind-content .absolute { position: absolute !important; }
        .tailwind-content .fixed { position: fixed !important; }
        .tailwind-content .top-0 { top: 0px !important; }
        .tailwind-content .top-1 { top: 0.25rem !important; }
        .tailwind-content .top-4 { top: 1rem !important; }
        .tailwind-content .bottom-4 { bottom: 1rem !important; }
        .tailwind-content .left-0 { left: 0px !important; }
        .tailwind-content .left-1 { left: 0.25rem !important; }
        .tailwind-content .left-2 { left: 0.5rem !important; }
        .tailwind-content .left-3 { left: 0.75rem !important; }
        .tailwind-content .left-4 { left: 1rem !important; }
        .tailwind-content .right-4 { right: 1rem !important; }
        .tailwind-content .z-10 { z-index: 10 !important; }
        .tailwind-content .z-50 { z-index: 50 !important; }
        
        /* Sizing */
        .tailwind-content .w-full { width: 100% !important; }
        .tailwind-content .w-1\\/2 { width: 50% !important; }
        .tailwind-content .w-1\\/3 { width: 33.333333% !important; }
        .tailwind-content .w-1\\/4 { width: 25% !important; }
        .tailwind-content .w-3 { width: 0.75rem !important; }
        .tailwind-content .w-4 { width: 1rem !important; }
        .tailwind-content .w-5 { width: 1.25rem !important; }
        .tailwind-content .w-14 { width: 3.5rem !important; }
        .tailwind-content .w-16 { width: 4rem !important; }
        .tailwind-content .w-48 { width: 12rem !important; }
        .tailwind-content .w-56 { width: 14rem !important; }
        .tailwind-content .h-full { height: 100% !important; }
        .tailwind-content .h-2 { height: 0.5rem !important; }
        .tailwind-content .h-3 { height: 0.75rem !important; }
        .tailwind-content .h-5 { height: 1.25rem !important; }
        .tailwind-content .h-10 { height: 2.5rem !important; }
        .tailwind-content .h-20 { height: 5rem !important; }
        .tailwind-content .h-48 { height: 12rem !important; }
        .tailwind-content .max-w-sm { max-width: 24rem !important; }
        .tailwind-content .max-w-md { max-width: 28rem !important; }
        .tailwind-content .max-w-2xl { max-width: 42rem !important; }
        .tailwind-content .max-w-6xl { max-width: 72rem !important; }
        .tailwind-content .max-h-80 { max-height: 20rem !important; }
        .tailwind-content .max-w-full { max-width: 100% !important; }
        
        /* Spacing */
        .tailwind-content .p-0 { padding: 0px !important; }
        .tailwind-content .p-1 { padding: 0.25rem !important; }
        .tailwind-content .p-2 { padding: 0.5rem !important; }
        .tailwind-content .p-4 { padding: 1rem !important; }
        .tailwind-content .p-5 { padding: 1.25rem !important; }
        .tailwind-content .p-6 { padding: 1.5rem !important; }
        .tailwind-content .p-8 { padding: 2rem !important; }
        .tailwind-content .px-2 { padding-left: 0.5rem !important; padding-right: 0.5rem !important; }
        .tailwind-content .px-2\\.5 { padding-left: 0.625rem !important; padding-right: 0.625rem !important; }
        .tailwind-content .px-3 { padding-left: 0.75rem !important; padding-right: 0.75rem !important; }
        .tailwind-content .px-4 { padding-left: 1rem !important; padding-right: 1rem !important; }
        .tailwind-content .py-0\\.5 { padding-top: 0.125rem !important; padding-bottom: 0.125rem !important; }
        .tailwind-content .py-1 { padding-top: 0.25rem !important; padding-bottom: 0.25rem !important; }
        .tailwind-content .py-2 { padding-top: 0.5rem !important; padding-bottom: 0.5rem !important; }
        .tailwind-content .py-3 { padding-top: 0.75rem !important; padding-bottom: 0.75rem !important; }
        .tailwind-content .m-0 { margin: 0px !important; }
        .tailwind-content .mx-auto { margin-left: auto !important; margin-right: auto !important; }
        .tailwind-content .mx-1 { margin-left: 0.25rem !important; margin-right: 0.25rem !important; }
        .tailwind-content .mx-4 { margin-left: 1rem !important; margin-right: 1rem !important; }
        .tailwind-content .my-4 { margin-top: 1rem !important; margin-bottom: 1rem !important; }
        .tailwind-content .mb-2 { margin-bottom: 0.5rem !important; }
        .tailwind-content .mb-4 { margin-bottom: 1rem !important; }
        .tailwind-content .mb-6 { margin-bottom: 1.5rem !important; }
        .tailwind-content .mt-1 { margin-top: 0.25rem !important; }
        .tailwind-content .mt-2 { margin-top: 0.5rem !important; }
        .tailwind-content .mt-4 { margin-top: 1rem !important; }
        .tailwind-content .ml-2 { margin-left: 0.5rem !important; }
        .tailwind-content .space-x-1 > :not([hidden]) ~ :not([hidden]) { margin-left: 0.25rem !important; }
        .tailwind-content .space-x-2 > :not([hidden]) ~ :not([hidden]) { margin-left: 0.5rem !important; }
        .tailwind-content .space-x-8 > :not([hidden]) ~ :not([hidden]) { margin-left: 2rem !important; }
        .tailwind-content .space-y-2 > :not([hidden]) ~ :not([hidden]) { margin-top: 0.5rem !important; }
        
        /* Colors */
        .tailwind-content .bg-white { background-color: #ffffff !important; }
        .tailwind-content .bg-gray-50 { background-color: #f9fafb !important; }
        .tailwind-content .bg-gray-100 { background-color: #f3f4f6 !important; }
        .tailwind-content .bg-gray-200 { background-color: #e5e7eb !important; }
        .tailwind-content .bg-gray-300 { background-color: #d1d5db !important; }
        .tailwind-content .bg-gray-500 { background-color: #6b7280 !important; }
        .tailwind-content .bg-gray-900 { background-color: #111827 !important; }
        .tailwind-content .bg-blue-100 { background-color: #dbeafe !important; }
        .tailwind-content .bg-blue-300 { background-color: #93c5fd !important; }
        .tailwind-content .bg-blue-500 { background-color: #3b82f6 !important; }
        .tailwind-content .bg-blue-600 { background-color: #2563eb !important; }
        .tailwind-content .bg-blue-900 { background-color: #1e3a8a !important; }
        .tailwind-content .bg-green-100 { background-color: #dcfce7 !important; }
        .tailwind-content .bg-green-500 { background-color: #22c55e !important; }
        .tailwind-content .bg-yellow-100 { background-color: #fef3c7 !important; }
        .tailwind-content .bg-yellow-500 { background-color: #eab308 !important; }
        .tailwind-content .bg-red-500 { background-color: #ef4444 !important; }
        .tailwind-content .bg-indigo-500 { background-color: #6366f1 !important; }
        .tailwind-content .bg-black { background-color: #000000 !important; }
        .tailwind-content .bg-opacity-50 { background-color: rgba(0, 0, 0, 0.5) !important; }
        .tailwind-content .bg-cover { background-size: cover !important; }
        .tailwind-content .bg-center { background-position: center !important; }
        
        .tailwind-content .text-white { color: #ffffff !important; }
        .tailwind-content .text-black { color: #000000 !important; }
        .tailwind-content .text-gray-500 { color: #6b7280 !important; }
        .tailwind-content .text-gray-600 { color: #4b5563 !important; }
        .tailwind-content .text-gray-700 { color: #374151 !important; }
        .tailwind-content .text-gray-900 { color: #111827 !important; }
        .tailwind-content .text-blue-400 { color: #60a5fa !important; }
        .tailwind-content .text-blue-600 { color: #2563eb !important; }
        .tailwind-content .text-blue-700 { color: #1d4ed8 !important; }
        .tailwind-content .text-blue-800 { color: #1e40af !important; }
        .tailwind-content .text-green-700 { color: #15803d !important; }
        .tailwind-content .text-green-800 { color: #166534 !important; }
        .tailwind-content .text-yellow-700 { color: #a16207 !important; }
        .tailwind-content .text-yellow-800 { color: #854d0e !important; }
        .tailwind-content .text-indigo-500 { color: #6366f1 !important; }
        .tailwind-content .text-slate-500 { color: #64748b !important; }
        
        /* Typography */
        .tailwind-content .text-xs { font-size: 0.75rem !important; line-height: 1rem !important; }
        .tailwind-content .text-sm { font-size: 0.875rem !important; line-height: 1.25rem !important; }
        .tailwind-content .text-lg { font-size: 1.125rem !important; line-height: 1.75rem !important; }
        .tailwind-content .text-xl { font-size: 1.25rem !important; line-height: 1.75rem !important; }
        .tailwind-content .text-3xl { font-size: 1.875rem !important; line-height: 2.25rem !important; }
        .tailwind-content .font-medium { font-weight: 500 !important; }
        .tailwind-content .font-semibold { font-weight: 600 !important; }
        .tailwind-content .font-bold { font-weight: 700 !important; }
        .tailwind-content .text-center { text-align: center !important; }
        .tailwind-content .text-left { text-align: left !important; }
        .tailwind-content .uppercase { text-transform: uppercase !important; }
        .tailwind-content .tracking-wide { letter-spacing: 0.025em !important; }
        .tailwind-content .leading-tight { line-height: 1.25 !important; }
        
        /* Borders */
        .tailwind-content .border { border-width: 1px !important; border-style: solid !important; border-color: #d1d5db !important; }
        .tailwind-content .border-l-4 { border-left-width: 4px !important; }
        .tailwind-content .border-gray-200 { border-color: #e5e7eb !important; }
        .tailwind-content .border-gray-300 { border-color: #d1d5db !important; }
        .tailwind-content .border-blue-500 { border-color: #3b82f6 !important; }
        .tailwind-content .border-green-500 { border-color: #22c55e !important; }
        .tailwind-content .border-yellow-500 { border-color: #eab308 !important; }
        .tailwind-content .border-red-500 { border-color: #ef4444 !important; }
        .tailwind-content .border-t { border-top-width: 1px !important; }
        .tailwind-content .border-b { border-bottom-width: 1px !important; }
        
        .tailwind-content .rounded { border-radius: 0.25rem !important; }
        .tailwind-content .rounded-sm { border-radius: 0.125rem !important; }
        .tailwind-content .rounded-md { border-radius: 0.375rem !important; }
        .tailwind-content .rounded-lg { border-radius: 0.5rem !important; }
        .tailwind-content .rounded-xl { border-radius: 0.75rem !important; }
        .tailwind-content .rounded-full { border-radius: 9999px !important; }
        
        /* Effects */
        .tailwind-content .shadow-sm { box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.05) !important; }
        .tailwind-content .shadow-md { box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06) !important; }
        .tailwind-content .shadow-lg { box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05) !important; }
        .tailwind-content .shadow-xl { box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04) !important; }
        .tailwind-content .backdrop-blur-sm { backdrop-filter: blur(4px) !important; }
        .tailwind-content .overflow-hidden { overflow: hidden !important; }
        .tailwind-content .overflow-y-auto { overflow-y: auto !important; }
        .tailwind-content .overflow-x-auto { overflow-x: auto !important; }
        .tailwind-content .object-cover { object-fit: cover !important; }
        .tailwind-content .appearance-none { appearance: none !important; }
        .tailwind-content .cursor-pointer { cursor: pointer !important; }
        .tailwind-content .cursor-help { cursor: help !important; }
        .tailwind-content .outline-none { outline: none !important; }
        .tailwind-content .opacity-75 { opacity: 0.75 !important; }
        
        /* Transitions */
        .tailwind-content .transition { transition-property: color, background-color, border-color, text-decoration-color, fill, stroke, opacity, box-shadow, transform, filter, backdrop-filter !important; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) !important; transition-duration: 150ms !important; }
        .tailwind-content .transition-colors { transition-property: color, background-color, border-color, text-decoration-color, fill, stroke !important; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) !important; transition-duration: 150ms !important; }
        .tailwind-content .transition-all { transition-property: all !important; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) !important; transition-duration: 150ms !important; }
        .tailwind-content .transition-opacity { transition-property: opacity !important; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) !important; transition-duration: 150ms !important; }
        .tailwind-content .transition-transform { transition-property: transform !important; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) !important; transition-duration: 150ms !important; }
        .tailwind-content .duration-200 { transition-duration: 200ms !important; }
        .tailwind-content .duration-300 { transition-duration: 300ms !important; }
        
        /* Transforms */
        .tailwind-content .rotate-180 { transform: rotate(180deg) !important; }
        .tailwind-content .scale-110 { transform: scale(1.1) !important; }
        
        /* Hover states */
        .tailwind-content .hover\\:underline:hover { text-decoration: underline !important; }
        .tailwind-content .hover\\:bg-gray-50:hover { background-color: #f9fafb !important; }
        .tailwind-content .hover\\:bg-gray-100:hover { background-color: #f3f4f6 !important; }
        .tailwind-content .hover\\:bg-gray-200:hover { background-color: #e5e7eb !important; }
        .tailwind-content .hover\\:bg-gray-400:hover { background-color: #9ca3af !important; }
        .tailwind-content .hover\\:bg-gray-600:hover { background-color: #4b5563 !important; }
        .tailwind-content .hover\\:bg-blue-400:hover { background-color: #60a5fa !important; }
        .tailwind-content .hover\\:bg-blue-600:hover { background-color: #2563eb !important; }
        .tailwind-content .hover\\:bg-blue-700:hover { background-color: #1d4ed8 !important; }
        .tailwind-content .hover\\:bg-red-50:hover { background-color: #fef2f2 !important; }
        .tailwind-content .hover\\:bg-red-600:hover { background-color: #dc2626 !important; }
        .tailwind-content .hover\\:bg-green-600:hover { background-color: #16a34a !important; }
        .tailwind-content .hover\\:text-blue-400:hover { color: #60a5fa !important; }
        .tailwind-content .hover\\:text-gray-900:hover { color: #111827 !important; }
        .tailwind-content .hover\\:scale-110:hover { transform: scale(1.1) !important; }
        .tailwind-content .hover\\:opacity-75:hover { opacity: 0.75 !important; }
        
        /* Focus states */
        .tailwind-content .focus\\:outline-none:focus { outline: none !important; }
        .tailwind-content .focus\\:ring-2:focus { box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.5) !important; }
        .tailwind-content .focus\\:ring-blue-500:focus { box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.5) !important; }
        .tailwind-content .focus\\:border-blue-500:focus { border-color: #3b82f6 !important; }
        
        /* Ring */
        .tailwind-content .ring-1 { box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.05) !important; }
        .tailwind-content .ring-black { box-shadow: 0 0 0 1px rgba(0, 0, 0, 1) !important; }
        .tailwind-content .ring-opacity-5 { box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.05) !important; }
        
        /* Responsive classes */
        @media (min-width: 768px) {
          .tailwind-content .md\\:flex { display: flex !important; }
          .tailwind-content .md\\:shrink-0 { flex-shrink: 0 !important; }
          .tailwind-content .md\\:h-full { height: 100% !important; }
          .tailwind-content .md\\:w-48 { width: 12rem !important; }
          .tailwind-content .md\\:max-w-2xl { max-width: 42rem !important; }
        }
        
        @media (max-width: 767px) {
          .tailwind-content .hidden { display: none !important; }
        }
      `}</style>
    </div>
  );
};

export default RichTextEditor;



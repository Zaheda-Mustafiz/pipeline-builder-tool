import { useState, useEffect, useRef, useMemo } from 'react';
import { Position, useUpdateNodeInternals } from 'reactflow';
import { NodeWrapper } from '../components/NodeWrapper';
import { useStore } from '../store';

export const TextNode = ({ id, data, selected }) => {
  const [currText, setCurrText] = useState(data?.text || '');
  const textareaRef = useRef(null);
  
  // NEW: Hook to update node internals after resize
  const updateNodeInternals = useUpdateNodeInternals();
  const updateNodeData = useStore((state) => state.updateNodeData);

  // NEW: Extract variables from text
  const variables = useMemo(() => {
    const regex = /\{\{(\w+)\}\}/g;
    const matches = [];
    let match;
    
    while ((match = regex.exec(currText)) !== null) {
      matches.push(match[1]);
    }
    
    return [...new Set(matches)];
  }, [currText]);

  // NEW: Generate handles dynamically
  const handles = useMemo(() => {
    const handlesList = [
      {
        type: 'source',
        position: Position.Bottom,
        id: 'output'
      }
    ];
    
    // NEW: Add target handles for each variable
    variables.forEach((variable, index) => {
      handlesList.push({
        type: 'target',
        position: Position.Left,
        id: variable,
        style: {
          top: `${50 + (index * 30)}px`
        }
      });
    });
    
    return handlesList;
  }, [variables]);

  // NEW: Auto-resize textarea based on content
  useEffect(() => {
    if (textareaRef.current) {
      // Reset height to auto to get the correct scrollHeight
      textareaRef.current.style.height = 'auto';
      // Set height to scrollHeight
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
      
      // NEW: Critical - update node internals after resize
      updateNodeInternals(id);
    }
  }, [currText, id, updateNodeInternals]);

  const handleTextChange = (e) => {
    const newText = e.target.value;
    setCurrText(newText);
    updateNodeData(id, { text: newText });
  };

  // NEW: Initialize with data
  useEffect(() => {
    if (data?.text !== undefined && data.text !== currText) {
      setCurrText(data.text);
    }
  }, [data?.text]);

  return (
    // NEW: Use NodeWrapper for consistent styling
    <NodeWrapper
      id={id}
      type="text"
      title="Text Node"
      selected={selected}
      handles={handles}
    >
      <div className="w-full space-y-3">
        {/* NEW: Auto-resizing textarea */}
        <textarea
          ref={textareaRef}
          value={currText}
          onChange={handleTextChange}
          placeholder="Enter text... Use {{variable}} for dynamic inputs"
          className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg 
                     focus:outline-none focus:border-purple-400 focus:ring-2 
                     focus:ring-purple-100 transition-all duration-200
                     resize-none font-mono min-h-[60px]"
          style={{
            // NEW: Override height will be set by useEffect
            overflow: 'hidden'
          }}
        />
        
        {/* NEW: Variable display section */}
        {variables.length > 0 && (
          <div className="border-t border-gray-100 pt-3">
            <p className="text-xs font-semibold text-gray-600 mb-2">
              Variables Detected: {variables.length}
            </p>
            <div className="flex flex-wrap gap-2">
              {variables.map((variable) => (
                <div 
                  key={variable}
                  className="inline-flex items-center gap-1 px-2 py-1 
                           bg-purple-50 text-purple-700 rounded-md text-xs font-medium
                           border border-purple-200"
                >
                  <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
                  {variable}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </NodeWrapper>
  );
};
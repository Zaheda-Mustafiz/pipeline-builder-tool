import { useState, useEffect, useRef } from 'react';
import { Position } from 'reactflow';
import { NodeWrapper } from '../components/NodeWrapper';
import { useStore } from '../store';

export const InputNode = ({ id, data, selected }) => {
  const [currName, setCurrName] = useState(data?.inputName || '');
  // NEW: Dynamic width state
  const [nodeWidth, setNodeWidth] = useState(200);
  
  // NEW: Refs for measurement
  const inputRef = useRef(null);
  const measurementRef = useRef(null);
  
  const updateNodeData = useStore((state) => state.updateNodeData);

  // NEW: Measure and update width
  useEffect(() => {
    if (!measurementRef.current || !inputRef.current) return;

    const measureEl = measurementRef.current;
    const inputEl = inputRef.current;
    
    // Copy styles
    const styles = window.getComputedStyle(inputEl);
    measureEl.style.font = styles.font;
    measureEl.style.padding = styles.padding;
    
    // Set content
    measureEl.textContent = currName || 'Enter input name...';
    
    // Calculate width
    const padding = 60; // Account for node padding
    const minWidth = 180;
    const maxWidth = 300;
    
    const contentWidth = measureEl.scrollWidth;
    const optimalWidth = Math.min(maxWidth, Math.max(minWidth, contentWidth + padding));
    
    setNodeWidth(optimalWidth);
  }, [currName]);

  const handleChange = (e) => {
    setCurrName(e.target.value);
    updateNodeData(id, { inputName: e.target.value });
  };

  return (
    <>
      {/* NEW: Hidden measurement element */}
      <div
        ref={measurementRef}
        style={{
          position: 'absolute',
          visibility: 'hidden',
          pointerEvents: 'none',
          fontSize: '14px',
          whiteSpace: 'nowrap'
        }}
        aria-hidden="true"
      />
      
      <NodeWrapper
        id={id}
        type="input"
        title="Input"
        selected={selected}
        handles={[
          { type: 'source', position: Position.Bottom }
        ]}
        style={{ width: `${nodeWidth}px` }}
      >
        <input
          ref={inputRef}
          value={currName}
          onChange={handleChange}
          placeholder="Enter input name..."
          className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg 
                     focus:outline-none focus:border-purple-400 focus:ring-2 
                     focus:ring-purple-100 transition-all duration-200"
        />
      </NodeWrapper>
    </>
  );
};
import { useState, useEffect, useRef } from 'react';
import { Position } from 'reactflow';
import { NodeWrapper } from '../components/NodeWrapper';
import { useStore } from '../store';

export const OutputNode = ({ id, data, selected }) => {
  const [currName, setCurrName] = useState(data?.outputName || '');
  // NEW: Minimal initial width
  const [nodeWidth, setNodeWidth] = useState(150);
  
  const inputRef = useRef(null);
  const measurementRef = useRef(null);
  
  const updateNodeData = useStore((state) => state.updateNodeData);

  // NEW: Dynamic width calculation with minimal sizing
  useEffect(() => {
    if (!measurementRef.current) return;

    const measureEl = measurementRef.current;
    measureEl.textContent = currName || 'Output';
    
    const padding = 40;
    const minWidth = 120;
    const maxWidth = 200;
    
    const contentWidth = measureEl.scrollWidth;
    const optimalWidth = Math.min(maxWidth, Math.max(minWidth, contentWidth + padding));
    
    setNodeWidth(optimalWidth);
  }, [currName]);

  const handleChange = (e) => {
    setCurrName(e.target.value);
    updateNodeData(id, { outputName: e.target.value });
  };

  return (
    <>
      <div
        ref={measurementRef}
        style={{
          position: 'absolute',
          visibility: 'hidden',
          pointerEvents: 'none',
          fontSize: '12px',
          fontFamily: 'inherit',
          whiteSpace: 'nowrap'
        }}
        aria-hidden="true"
      />
      
      <NodeWrapper
        id={id}
        type="output"
        title="Output"
        selected={selected}
        handles={[
          { type: 'target', position: Position.Top }
        ]}
        style={{ width: `${nodeWidth}px` }}
        // NEW: Minimal initial dimensions
        initialWidth={150}
        initialHeight={50}
      >
        <input
          ref={inputRef}
          value={currName}
          onChange={handleChange}
          placeholder="Output name..."
          className="w-full px-2 py-1 text-xs border border-gray-200 rounded 
                     focus:outline-none focus:border-purple-400 focus:ring-1 
                     focus:ring-purple-100 transition-all duration-200"
        />
      </NodeWrapper>
    </>
  );
};
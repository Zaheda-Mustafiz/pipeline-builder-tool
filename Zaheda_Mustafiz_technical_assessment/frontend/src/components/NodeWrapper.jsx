import React, { useState } from 'react';
import { Handle, Position, NodeResizer } from 'reactflow';
import { useStore } from '../store';

export const NodeWrapper = ({ 
  id, 
  type, 
  title, 
  handles = [], 
  children, 
  className = '',
  selected,
  style = {},
  minWidth = 150,
  minHeight = 60,
  maxWidth = 400,
  maxHeight = 600,
  resizable = true
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const deleteNode = useStore((state) => state.deleteNode);

  const nodeGradients = {
    input: 'from-green-400 to-emerald-500',
    output: 'from-red-400 to-rose-500',
    text: 'from-blue-400 to-indigo-500',
    llm: 'from-purple-400 to-purple-600',
    filter: 'from-yellow-400 to-amber-500',
    transform: 'from-indigo-400 to-purple-500',
    merge: 'from-pink-400 to-rose-500',
    conditional: 'from-cyan-400 to-blue-500',
    api: 'from-teal-400 to-cyan-500',
  };

  const handleDelete = (e) => {
    e.stopPropagation();
    deleteNode(id);
  };

  return (
    <div 
      className={`
        relative bg-white rounded-xl shadow-md border border-gray-200
        transition-all duration-200
        ${selected ? 'shadow-lg border-purple-400 opacity-100' : 'opacity-70'}
        ${!selected && isHovered ? 'opacity-90' : ''}
        ${className}
      `}
      style={{
        minWidth: `${minWidth}px`,
        minHeight: `${minHeight}px`,
        maxWidth: `${maxWidth}px`,
        maxHeight: `${maxHeight}px`,
        ...style
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* NodeResizer */}
      {selected && resizable && (
        <NodeResizer 
          color="#8b5cf6"
          isVisible={selected}
          minWidth={minWidth}
          minHeight={minHeight}
          maxWidth={maxWidth}
          maxHeight={maxHeight}
          handleStyle={{
            width: '8px',
            height: '8px',
            borderRadius: '2px',
            background: '#8b5cf6',
            border: '2px solid white',
            boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
          }}
        />
      )}

      {/* Handles */}
      {handles.map((handle, index) => (
        <Handle
          key={`${handle.type}-${handle.position}-${handle.id || index}`}
          type={handle.type}
          position={handle.position}
          id={handle.id}
          style={{
            background: handle.type === 'source' ? '#8b5cf6' : '#6b7280',
            width: '10px',
            height: '10px',
            border: '2px solid white',
            zIndex: 10,
            ...handle.style
          }}
          className="transition-transform hover:scale-125"
        />
      ))}
      
      {/* Header */}
      <div className={`
        bg-gradient-to-r ${nodeGradients[type] || 'from-gray-400 to-gray-500'}
        text-white px-3 py-2 rounded-t-xl flex items-center justify-between
      `}>
        <span className="font-medium text-sm truncate">{title}</span>
        <div className="flex items-center gap-2">
          <span className="text-xs opacity-75">#{id.slice(-4)}</span>
          {isHovered && (
            <button
              onClick={handleDelete}
              className="hover:bg-white/20 rounded p-1 transition-all duration-200"
              title="Delete node"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          )}
        </div>
      </div>
      
      {/* Content */}
      <div className="p-3 overflow-auto">
        {children}
      </div>
    </div>
  );
};
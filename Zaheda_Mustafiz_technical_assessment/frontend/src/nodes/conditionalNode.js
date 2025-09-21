import { useState, useEffect } from 'react';
import { Position } from 'reactflow';
import { NodeWrapper } from '../components/NodeWrapper';
import { useStore } from '../store';

export const ConditionalNode = ({ id, data, selected }) => {
  const [operator, setOperator] = useState(data?.operator || '==');
  const updateNodeData = useStore((state) => state.updateNodeData);

  const handleChange = (e) => {
    const newOperator = e.target.value;
    setOperator(newOperator);
    updateNodeData(id, { operator: newOperator });
  };

  // NEW: Initialize with data
  useEffect(() => {
    if (data?.operator !== undefined && data.operator !== operator) {
      setOperator(data.operator);
    }
  }, [data?.operator]);

  // NEW: Properly positioned handles
  const handles = [
    {
      type: 'target',
      position: Position.Top,
      id: 'input'
    },
    {
      type: 'source',
      position: Position.Left,
      id: 'false',
      style: { top: '50%' }
    },
    {
      type: 'source',
      position: Position.Right,
      id: 'true',
      style: { top: '50%' }
    }
  ];

  return (
    // NEW: Use NodeWrapper for consistent styling
    <NodeWrapper
      id={id}
      type="conditional"
      title="Conditional"
      selected={selected}
      handles={handles}
    >
      <div className="w-full space-y-4">
        {/* NEW: Operator selection */}
        <div>
          <label className="block text-xs font-medium text-gray-700 mb-1">
            Condition Type
          </label>
          <select
            value={operator}
            onChange={handleChange}
            className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg 
                       focus:outline-none focus:border-purple-400 focus:ring-2 
                       focus:ring-purple-100 transition-all duration-200
                       bg-white cursor-pointer"
          >
            <option value="==">Equals (==)</option>
            <option value="!=">Not Equals (!=)</option>
            <option value=">">Greater Than (&gt;)</option>
            <option value="<">Less Than (&lt;)</option>
            <option value=">=">Greater or Equal (&gt;=)</option>
            <option value="<=">Less or Equal (&lt;=)</option>
          </select>
        </div>
        
        {/* NEW: Visual flow indicators with proper alignment */}
        <div className="relative h-12">
          {/* NEW: Center line */}
          <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-gray-200 -translate-y-1/2"></div>
          
          {/* NEW: Labels properly aligned with handles */}
          <div className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-full pr-2">
            <span className="text-xs font-medium text-red-600 bg-red-50 px-2 py-1 rounded">
              False
            </span>
          </div>
          
          <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-full pl-2">
            <span className="text-xs font-medium text-green-600 bg-green-50 px-2 py-1 rounded">
              True
            </span>
          </div>
          
          {/* NEW: Center indicator */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
            <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
              <span className="text-purple-600 font-bold text-xs">{operator}</span>
            </div>
          </div>
        </div>
        
        {/* NEW: Help text */}
        <p className="text-xs text-gray-500 text-center">
          Evaluates condition and routes to True or False output
        </p>
      </div>
    </NodeWrapper>
  );
};
import { useState } from 'react';
import { Position } from 'reactflow';
import { NodeWrapper } from '../components/NodeWrapper';
import { useStore } from '../store';

export const FilterNode = ({ id, data, selected }) => {
  const [condition, setCondition] = useState(data?.condition || '');
  const updateNodeData = useStore((state) => state.updateNodeData);

  const handleChange = (e) => {
    setCondition(e.target.value);
    updateNodeData(id, { condition: e.target.value });
  };

  return (
    <NodeWrapper
      id={id}
      type="filter"
      title="Filter"
      selected={selected}
      handles={[
        { type: 'target', position: Position.Top },
        { type: 'source', position: Position.Bottom, id: 'true', style: { left: '30%' } },
        { type: 'source', position: Position.Bottom, id: 'false', style: { left: '70%' } }
      ]}
    >
      <div className="space-y-2">
        <input
          value={condition}
          onChange={handleChange}
          placeholder="Enter condition..."
          className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg 
                     focus:outline-none focus:border-purple-400 focus:ring-2 
                     focus:ring-purple-100 transition-all duration-200"
        />
        <div className="flex justify-between text-xs text-gray-500">
          <span>✓ True</span>
          <span>✗ False</span>
        </div>
      </div>
    </NodeWrapper>
  );
};
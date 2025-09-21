import { useState } from 'react';
import { Position } from 'reactflow';
import { NodeWrapper } from '../components/NodeWrapper';
import { useStore } from '../store';

export const TransformNode = ({ id, data, selected }) => {
  const [transformation, setTransformation] = useState(data?.transformation || '');
  const updateNodeData = useStore((state) => state.updateNodeData);

  const handleChange = (e) => {
    setTransformation(e.target.value);
    updateNodeData(id, { transformation: e.target.value });
  };

  return (
    <NodeWrapper
      id={id}
      type="transform"
      title="Transform"
      selected={selected}
      handles={[
        { type: 'target', position: Position.Top },
        { type: 'source', position: Position.Bottom }
      ]}
    >
      <select
        value={transformation}
        onChange={handleChange}
        className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg 
                   focus:outline-none focus:border-purple-400 focus:ring-2 
                   focus:ring-purple-100 transition-all duration-200"
      >
        <option value="">Select transformation</option>
        <option value="uppercase">Uppercase</option>
        <option value="lowercase">Lowercase</option>
        <option value="reverse">Reverse</option>
        <option value="trim">Trim</option>
        <option value="replace">Replace</option>
        <option value="split">Split</option>
      </select>
    </NodeWrapper>
  );
};
import { useState } from 'react';
import { Position } from 'reactflow';
import { NodeWrapper } from '../components/NodeWrapper';
import { useStore } from '../store';

export const ApiNode = ({ id, data, selected }) => {
  const [endpoint, setEndpoint] = useState(data?.endpoint || '');
  const [method, setMethod] = useState(data?.method || 'GET');
  const updateNodeData = useStore((state) => state.updateNodeData);

  const handleEndpointChange = (e) => {
    setEndpoint(e.target.value);
    updateNodeData(id, { endpoint: e.target.value });
  };

  const handleMethodChange = (e) => {
    setMethod(e.target.value);
    updateNodeData(id, { method: e.target.value });
  };

  return (
    <NodeWrapper
      id={id}
      type="api"
      title="API Call"
      selected={selected}
      handles={[
        { type: 'target', position: Position.Top },
        { type: 'source', position: Position.Bottom }
      ]}
    >
      <div className="space-y-3">
        <select
          value={method}
          onChange={handleMethodChange}
          className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg 
                     focus:outline-none focus:border-purple-400 focus:ring-2 
                     focus:ring-purple-100 transition-all duration-200"
        >
          <option value="GET">GET</option>
          <option value="POST">POST</option>
          <option value="PUT">PUT</option>
          <option value="DELETE">DELETE</option>
        </select>
        <input
          value={endpoint}
          onChange={handleEndpointChange}
          placeholder="Enter API endpoint..."
          className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg 
                     focus:outline-none focus:border-purple-400 focus:ring-2 
                     focus:ring-purple-100 transition-all duration-200"
        />
      </div>
    </NodeWrapper>
  );
};
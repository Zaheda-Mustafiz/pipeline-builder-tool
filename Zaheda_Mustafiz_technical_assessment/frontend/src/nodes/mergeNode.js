import React from 'react';
import { Position } from 'reactflow';
import { NodeWrapper } from '../components/NodeWrapper';

export const MergeNode = ({ id, data, selected }) => {
  return (
    <NodeWrapper
      id={id}
      type="merge"
      title="Merge"
      selected={selected}
      handles={[
        { type: 'target', position: Position.Top, id: 'input1', style: { left: '30%' } },
        { type: 'target', position: Position.Top, id: 'input2', style: { left: '70%' } },
        { type: 'source', position: Position.Bottom }
      ]}
      minWidth={200}
      minHeight={100}
    >
      <div className="text-center">
        <p className="text-sm text-gray-600">Merge multiple inputs</p>
        <div className="flex justify-around mt-2 text-xs text-gray-500">
          <span>Input 1</span>
          <span>Input 2</span>
        </div>
      </div>
    </NodeWrapper>
  );
};
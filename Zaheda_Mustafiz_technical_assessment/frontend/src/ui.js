// File: frontend/src/ui.js
import { useState, useRef, useCallback } from 'react';
import ReactFlow, { Controls, Background, MiniMap } from 'reactflow';
import 'reactflow/dist/style.css';
import { useStore } from './store';
import { InputNode } from './nodes/inputNode';
import { TextNode } from './nodes/textNode';
import { LLMNode } from './nodes/llmNode';
import { OutputNode } from './nodes/outputNode';
import { FilterNode } from './nodes/filterNode';
import { TransformNode } from './nodes/transformNode';
import { MergeNode } from './nodes/mergeNode';
import { ConditionalNode } from './nodes/conditionalNode';
import { ApiNode } from './nodes/apiNode';

const nodeTypes = {
  inputNode: InputNode,
  textNode: TextNode,
  llmNode: LLMNode,
  outputNode: OutputNode,
  filterNode: FilterNode,
  transformNode: TransformNode,
  mergeNode: MergeNode,
  conditionalNode: ConditionalNode,
  apiNode: ApiNode,
};

export const PipelineUI = () => {
  const reactFlowWrapper = useRef(null);
  const [reactFlowInstance, setReactFlowInstance] = useState(null);
  const { nodes, edges, onNodesChange, onEdgesChange, onConnect } = useStore();

  const onDrop = useCallback((event) => {
    event.preventDefault();

    const reactFlowBounds = reactFlowWrapper.current.getBoundingClientRect();
    const appData = JSON.parse(event.dataTransfer.getData('application/reactflow'));

    if (!appData) return;

    const position = reactFlowInstance.project({
      x: event.clientX - reactFlowBounds.left,
      y: event.clientY - reactFlowBounds.top,
    });

    const newNode = {
      id: `${appData.nodeType}-${Date.now()}`,
      type: appData.nodeType,
      position,
      data: {},
    };

    useStore.setState({
      nodes: [...useStore.getState().nodes, newNode],
    });
  }, [reactFlowInstance]);

  const onDragOver = useCallback((event) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  return (
    // NEW: Full height container
    <div className="h-full w-full" ref={reactFlowWrapper}>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        nodeTypes={nodeTypes}
        onDrop={onDrop}
        onDragOver={onDragOver}
        onInit={setReactFlowInstance}
        fitView
        className="bg-gradient-to-br from-gray-50 to-gray-100"
        defaultEdgeOptions={{
          animated: true,
          style: { 
            stroke: '#8b5cf6', 
            strokeWidth: 2 
          },
          type: 'smoothstep'
        }}
      >
        <Controls 
          className="bg-white border border-gray-200 shadow-md rounded-lg"
          showInteractive={false}
        />
        <MiniMap 
          className="bg-white border border-gray-200 shadow-md rounded-lg"
          nodeColor={(node) => {
            const colors = {
              inputNode: '#10b981',
              outputNode: '#ef4444',
              textNode: '#3b82f6',
              llmNode: '#8b5cf6',
              filterNode: '#f59e0b',
              transformNode: '#6366f1',
              mergeNode: '#ec4899',
              conditionalNode: '#06b6d4',
              apiNode: '#14b8a6'
            };
            return colors[node.type] || '#9ca3af';
          }}
          nodeStrokeWidth={3}
          pannable
          zoomable
        />
        <Background 
          color="#e5e7eb" 
          gap={20}
          size={1}
          style={{ opacity: 0.5 }}
        />
      </ReactFlow>
    </div>
  );
};
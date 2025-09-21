import React from 'react';
import { DraggableNode } from './draggableNode';

export const PipelineToolbar = () => {
    return (
        <div className="h-full flex flex-col bg-white">
            {/* Header */}
            <div className="flex-shrink-0 p-6 border-b border-gray-200 bg-gradient-to-br from-purple-50 to-pink-50">
                <h1 className="text-2xl font-bold text-gray-900 tracking-tight">
                    PIPELINE BUILDER
                </h1>
                <p className="text-sm-semibold text-gray-600 mt-1">
                    Drag nodes to build your pipeline
                </p>
            </div>
            
            {/* Node list */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-thin">
                <div>
                    <h2 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
                        Input / Output
                    </h2>
                    <div className="space-y-2">
                        <DraggableNode type="inputNode" label="Input" icon="📥" />
                        <DraggableNode type="outputNode" label="Output" icon="📤" />
                    </div>
                </div>
                
                <div>
                    <h2 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
                        Processing
                    </h2>
                    <div className="space-y-2">
                        <DraggableNode type="textNode" label="Text" icon="📝" />
                        <DraggableNode type="llmNode" label="LLM" icon="🤖" />
                        <DraggableNode type="transformNode" label="Transform" icon="🔄" />
                        <DraggableNode type="apiNode" label="API" icon="🌐" />
                    </div>
                </div>
                
                <div>
                    <h2 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
                        Logic & Control
                    </h2>
                    <div className="space-y-2">
                        <DraggableNode type="filterNode" label="Filter" icon="🔍" />
                        <DraggableNode type="mergeNode" label="Merge" icon="🔀" />
                        <DraggableNode type="conditionalNode" label="Conditional" icon="❓" />
                    </div>
                </div>
            </div>
        </div>
    );
};
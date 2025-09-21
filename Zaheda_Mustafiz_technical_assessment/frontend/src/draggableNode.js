import React from 'react';

export const DraggableNode = ({ type, label, icon }) => {
    const onDragStart = (event, nodeType) => {
        const appData = { nodeType };
        event.target.style.cursor = 'grabbing';
        event.dataTransfer.setData('application/reactflow', JSON.stringify(appData));
        event.dataTransfer.effectAllowed = 'move';
    };

    const onDragEnd = (event) => {
        event.target.style.cursor = 'grab';
    };

    const nodeGradients = {
        inputNode: 'from-green-400 to-emerald-500',
        outputNode: 'from-red-400 to-rose-500',
        textNode: 'from-blue-400 to-indigo-500',
        llmNode: 'from-purple-400 to-purple-600',
        filterNode: 'from-yellow-400 to-amber-500',
        transformNode: 'from-indigo-400 to-purple-500',
        mergeNode: 'from-pink-400 to-rose-500',
        conditionalNode: 'from-cyan-400 to-blue-500',
        apiNode: 'from-teal-400 to-cyan-500',
    };

    return (
        <div
            className={`
                relative overflow-hidden rounded-lg cursor-grab active:cursor-grabbing
                transition-all duration-200 hover:scale-105 active:scale-95
                bg-gradient-to-r ${nodeGradients[type] || 'from-gray-400 to-gray-500'}
                text-white shadow-md hover:shadow-lg
                px-4 py-3 flex items-center gap-3
                opacity-90 hover:opacity-100
            `}
            onDragStart={(event) => onDragStart(event, type)}
            onDragEnd={onDragEnd}
            draggable
        >
            {icon && <span className="text-lg">{icon}</span>}
            <span className="font-medium text-sm">{label}</span>
        </div>
    );
};
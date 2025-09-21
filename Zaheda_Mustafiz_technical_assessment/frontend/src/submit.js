// File: frontend/src/submit.js
import { useState } from 'react';
import { useStore } from './store';
import { ResponseModal } from './components/ResponseModal';

export const SubmitButton = () => {
    const [isLoading, setIsLoading] = useState(false);
    const [modalData, setModalData] = useState(null);
    const [showModal, setShowModal] = useState(false);
    const { nodes, edges } = useStore();

    const handleSubmit = async () => {
        // NEW: Check if pipeline is empty
        if (nodes.length === 0) {
            alert('Build a pipeline first!');
            return;
        }

        setIsLoading(true);

        try {
            const pipelineData = {
                nodes: nodes.map(node => ({
                    id: node.id,
                    type: node.type,
                    position: node.position,
                    data: node.data || {}
                })),
                edges: edges.map(edge => ({
                    id: edge.id,
                    source: edge.source,
                    target: edge.target,
                    sourceHandle: edge.sourceHandle || null,
                    targetHandle: edge.targetHandle || null
                }))
            };

            const response = await fetch('http://localhost:8000/pipelines/parse', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(pipelineData),
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const data = await response.json();
            
            // Show modal with results
            setModalData(data);
            setShowModal(true);
            
        } catch (error) {
            console.error('Error submitting pipeline:', error);
            // NEW: Show error in modal instead of alert
            setModalData({
                error: true,
                message: `Error: ${error.message}`
            });
            setShowModal(true);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <>
            <button
                onClick={handleSubmit}
                disabled={isLoading}
                className={`
                    px-6 py-2 rounded-lg font-medium text-white text-sm
                    transition-all duration-300 transform
                    ${isLoading 
                        ? 'bg-gray-400 cursor-not-allowed' 
                        : 'bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 active:scale-95 shadow-md hover:shadow-lg'
                    }
                `}
            >
                {isLoading ? (
                    <span className="flex items-center gap-2">
                        <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                            <circle 
                                className="opacity-25" 
                                cx="12" 
                                cy="12" 
                                r="10" 
                                stroke="currentColor" 
                                strokeWidth="4" 
                                fill="none" 
                            />
                            <path 
                                className="opacity-75" 
                                fill="currentColor" 
                                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" 
                            />
                        </svg>
                        Processing...
                    </span>
                ) : (
                    <span className="flex items-center gap-2">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                        </svg>
                        Run Pipeline
                    </span>
                )}
            </button>
            
            {/* Response Modal */}
            <ResponseModal 
                isOpen={showModal}
                onClose={() => setShowModal(false)}
                data={modalData}
            />
        </>
    );
};
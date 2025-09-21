
import { useState } from 'react';
import { Position } from 'reactflow';
import { NodeWrapper } from '../components/NodeWrapper';
// NEW: Import useStore for state management
import { useStore } from '../store';

export const LLMNode = ({ id, data, selected }) => {
  // NEW: State management for selected model
  const [selectedModel, setSelectedModel] = useState(data?.model || 'gpt-4');
  
  // NEW: Get updateNodeData function from store
  const updateNodeData = useStore((state) => state.updateNodeData);

  // NEW: Define AI models with their documentation links
  const aiModels = [
    {
      label: 'GPT-4',
      value: 'gpt-4',
      link: 'https://platform.openai.com/docs/models/gpt-4'
    },
    {
      label: 'GPT-3.5 Turbo',
      value: 'gpt-3.5-turbo',
      link: 'https://platform.openai.com/docs/models/gpt-3-5'
    },
    {
      label: 'Claude 3 Opus',
      value: 'claude-3-opus',
      link: 'https://docs.anthropic.com/claude/docs/models-overview'
    },
    {
      label: 'Claude 3 Sonnet',
      value: 'claude-3-sonnet',
      link: 'https://docs.anthropic.com/claude/docs/models-overview'
    },
    {
      label: 'Gemini Pro',
      value: 'gemini-pro',
      link: 'https://ai.google.dev/models/gemini'
    },
    {
      label: 'Gemini Pro Vision',
      value: 'gemini-pro-vision',
      link: 'https://ai.google.dev/models/gemini#gemini-pro-vision'
    },
    {
      label: 'Llama 2 70B',
      value: 'llama-2-70b',
      link: 'https://ai.meta.com/llama/'
    },
    {
      label: 'Mistral 7B',
      value: 'mistral-7b',
      link: 'https://docs.mistral.ai/models/'
    },
    {
      label: 'Mixtral 8x7B',
      value: 'mixtral-8x7b',
      link: 'https://mistral.ai/news/mixtral-of-experts/'
    }
  ];

  // NEW: Handler function for model selection
  const handleModelChange = (e) => {
    const newModel = e.target.value;
    setSelectedModel(newModel);
    updateNodeData(id, { model: newModel });
  };

  // NEW: Get the current model's link
  const currentModelLink = aiModels.find(model => model.value === selectedModel)?.link || '#';

  return (
    <NodeWrapper
      id={id}
      type="llm"
      title="LLM"
      selected={selected}
      handles={[
        { type: 'target', position: Position.Top },
        { type: 'source', position: Position.Bottom }
      ]}
    >
      <div className="space-y-3">
        {/* NEW: Model selection dropdown */}
        <div className="space-y-2">
          <label className="text-xs font-medium text-gray-600">
            Select AI Model
          </label>
          <select
            value={selectedModel}
            onChange={handleModelChange}
            className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg 
                       focus:outline-none focus:border-purple-400 focus:ring-2 
                       focus:ring-purple-100 transition-all duration-200
                       bg-white cursor-pointer"
          >
            {aiModels.map((model) => (
              <option key={model.value} value={model.value}>
                {model.label}
              </option>
            ))}
          </select>
        </div>

        {/* NEW: Documentation link for selected model */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs text-gray-500">
            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
            Ready
          </div>
          
          <a
            href={currentModelLink}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-purple-600 hover:text-purple-700 
                       underline decoration-dotted underline-offset-2
                       transition-colors duration-200 flex items-center gap-1"
          >
            <span>View Docs</span>
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                    d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </a>
        </div>

        {/* NEW: Display selected model info */}
        <div className="bg-purple-50 rounded-lg p-2 border border-purple-100">
          <p className="text-xs text-purple-700 font-medium">
            Active Model: {aiModels.find(m => m.value === selectedModel)?.label}
          </p>
        </div>
      </div>
    </NodeWrapper>
  );
};
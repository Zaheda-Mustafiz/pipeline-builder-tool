import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';

export const ResponseModal = ({ isOpen, onClose, data }) => {
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => setIsAnimating(true), 10);
    }
  }, [isOpen]);

  const handleClose = () => {
    setIsAnimating(false);
    setTimeout(onClose, 300);
  };

  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape' && isOpen) {
        handleClose();
      }
    };
    
    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      return () => document.removeEventListener('keydown', handleEscape);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return createPortal(
    <>
      <div 
        className={`
          fixed inset-0 bg-black/40 backdrop-blur-md z-50
          transition-all duration-300 ease-out
          ${isAnimating ? 'opacity-100' : 'opacity-0'}
        `}
        onClick={handleClose}
      />
      
      <div className="fixed inset-0 flex items-center justify-center z-50 p-4 pointer-events-none">
        <div 
          className={`
            bg-white rounded-2xl shadow-2xl max-w-md w-full pointer-events-auto
            transform transition-all duration-500 ease-out
            ${isAnimating 
              ? 'scale-100 opacity-100 translate-y-0 rotate-0' 
              : 'scale-75 opacity-0 translate-y-8 rotate-1'
            }
          `}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-purple-400 to-pink-400 rounded-2xl opacity-20 blur-xl"></div>
          
          <div className="relative bg-white rounded-2xl overflow-hidden">
            {/* Error State */}
            {data?.error ? (
              <div className="p-8">
                <div className="flex items-center justify-center w-16 h-16 mx-auto bg-red-100 rounded-full mb-4 animate-bounce">
                  <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900 text-center mb-2">Oops!</h3>
                <p className="text-gray-600 text-center mb-6">{data.message}</p>
                <button
                  onClick={handleClose}
                  className="w-full py-3 bg-gradient-to-r from-red-500 to-red-600 text-white rounded-xl font-medium
                           hover:from-red-600 hover:to-red-700 transform hover:scale-[1.02] 
                           transition-all duration-200 shadow-lg"
                >
                  Got it
                </button>
              </div>
            ) : (
              <>
                {/* Success State */}
                <div className="bg-gradient-to-br from-purple-500 via-purple-600 to-pink-600 p-6 text-white">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-2xl font-bold">Pipeline Analysis</h3>
                      <p className="text-purple-100 text-sm mt-1">Results are ready!</p>
                    </div>
                    <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                      </svg>
                    </div>
                  </div>
                </div>
                
                <div className="p-6">
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div 
                      className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-4 text-center transform transition-all duration-500 hover:scale-105"
                      style={{ animationDelay: '100ms' }}
                    >
                      <div className="text-3xl font-bold text-blue-700 mb-1">
                        {data?.num_nodes || 0}
                      </div>
                      <div className="text-sm text-blue-600 font-medium">Nodes</div>
                    </div>
                    <div 
                      className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-4 text-center transform transition-all duration-500 hover:scale-105"
                      style={{ animationDelay: '200ms' }}
                    >
                      <div className="text-3xl font-bold text-purple-700 mb-1">
                        {data?.num_edges || 0}
                      </div>
                      <div className="text-sm text-purple-600 font-medium">Edges</div>
                    </div>
                  </div>
                  
                  {/* DAG Status Section */}
                  <div className={`
                    rounded-xl p-5 mb-6 text-center transform transition-all duration-500
                    ${data?.is_dag 
                      ? 'bg-gradient-to-br from-green-50 to-green-100 border-2 border-green-300' 
                      : 'bg-gradient-to-br from-red-50 to-red-100 border-2 border-red-300'
                    }
                  `}>
                    <div className="flex items-center justify-center mb-3">
                      {data?.is_dag ? (
                        <div className="relative">
                          <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center animate-pulse">
                            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                            </svg>
                          </div>
                          <div className="absolute inset-0 flex items-center justify-center">
                            <div className="w-20 h-20 bg-green-400 rounded-full animate-ping opacity-20"></div>
                          </div>
                        </div>
                      ) : (
                        <div className="relative">
                          <div className="w-16 h-16 bg-red-500 rounded-full flex items-center justify-center animate-shake">
                            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                          </div>
                        </div>
                      )}
                    </div>
                    
                    <h4 className={`text-lg font-bold mb-1 ${data?.is_dag ? 'text-green-700' : 'text-red-700'}`}>
                      {data?.is_dag ? '✨ Valid DAG Structure' : '⚠️ Cycle Detected'}
                    </h4>
                    
                    <p className={`text-sm ${data?.is_dag ? 'text-green-600' : 'text-red-600'}`}>
                      {data?.is_dag 
                        ? 'Your pipeline is ready for execution!' 
                        : 'Pipeline contains cycles.'}
                    </p>
                  </div>
                  
                  <div className="flex gap-3">
                    <button
                      onClick={handleClose}
                      className="flex-1 py-3 bg-gradient-to-r from-purple-500 to-purple-600 
                               text-white rounded-xl font-medium shadow-lg
                               hover:from-purple-600 hover:to-purple-700 
                               transform hover:scale-[1.02] transition-all duration-200"
                    >
                      Close
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </>,
    document.body
  );
};
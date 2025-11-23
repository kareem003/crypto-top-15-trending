import React from 'react';
import { RefreshCw } from 'lucide-react';

const ErrorMessage = ({ message, onRetry, darkMode }) => (
  <div className={`max-w-2xl mx-auto border-l-4 border-red-500 rounded-lg p-6 shadow-lg ${darkMode ? 'bg-red-900 bg-opacity-30' : 'bg-red-50'}`}>
    <div className="flex items-start justify-between">
      <div className="flex items-start">
        <div className="flex-shrink-0">
          <div className="w-6 h-6 bg-red-500 rounded-full flex items-center justify-center text-white font-bold">!</div>
        </div>
        <div className="ml-3">
          <h3 className={`text-lg font-semibold mb-1 ${darkMode ? 'text-red-300' : 'text-red-800'}`}>Something went wrong</h3>
          <p className={darkMode ? 'text-red-400' : 'text-red-700'}>{message}</p>
        </div>
      </div>
      <button 
        onClick={onRetry} 
        className="ml-4 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors flex items-center gap-2 font-medium"
      >
        <RefreshCw className="w-4 h-4" />
        Retry
      </button>
    </div>
  </div>
);
export default ErrorMessage;
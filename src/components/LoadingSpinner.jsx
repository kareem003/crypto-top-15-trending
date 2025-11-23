import React from 'react';

const LoadingSpinner = ({darkMode}) => (
  <div className="flex justify-center items-center py-12">
    <div className="relative">
      <div className="w-20 h-20 border-4 border-blue-200 rounded-full"></div>
      <div className="w-20 h-20 border-4 border-blue-600 rounded-full animate-spin border-t-transparent absolute top-0 left-0"></div>
    </div>
  </div>
);

export default LoadingSpinner;
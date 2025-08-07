import React from 'react';

function Loader() {
  return (
    <div className="flex items-center justify-center gap-2">
      <div className="animate-spin rounded-full h-6 w-6 border-t-2 border-b-2 border-blue-600"></div>
    </div>
  );
} 


export default Loader;

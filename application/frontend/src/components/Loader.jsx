import React from 'react';

const Loader = ({ small = false }) => (
  <div className={`flex items-center justify-center ${small ? 'py-2' : 'py-12'}`}>
    <div
      className={`animate-spin rounded-full border-4 border-gray-200 border-t-brand-500 ${
        small ? 'h-5 w-5' : 'h-10 w-10'
      }`}
    />
  </div>
);

export default Loader;

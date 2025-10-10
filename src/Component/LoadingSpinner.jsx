// LoadingSpinner.jsx
import React from 'react';
import spinner from '../assets/logo.png'

const LoadingSpinner = () => {
  return (
    <div className="fixed inset-1 flex items-center justify-center bg-white bg-opacity-30 z-50">
      <div className="w-16 h-16  animate-spin">
        <img src={spinner} alt="" />
      </div>
    </div>
  );
};

export default LoadingSpinner;

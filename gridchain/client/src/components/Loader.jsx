import React from 'react';

const Loader = ({ size = 'md', message = 'Loading...' }) => {
  const sizeClass = {
    sm: 'w-8 h-8',
    md: 'w-12 h-12',
    lg: 'w-16 h-16',
  };

  return (
    <div className="flex flex-col items-center justify-center gap-4">
      <div className={`${sizeClass[size]} relative`}>
        <div className="absolute inset-0 border-4 border-primary/20 rounded-full" />
        <div className="absolute inset-0 border-4 border-transparent border-t-primary border-r-primary rounded-full animate-spin" />
      </div>
      {message && <p className="text-text-secondary">{message}</p>}
    </div>
  );
};

export default Loader;

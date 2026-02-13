
import React from 'react';

export const Spinner: React.FC = () => {
  return (
    <div className="flex justify-center items-center py-10">
      <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-brand-pink-600"></div>
      <p className="ml-4 text-lg text-brand-pink-800 font-semibold">Fetching Drug Profile...</p>
    </div>
  );
};

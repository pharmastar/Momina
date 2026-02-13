
import React, { useState } from 'react';
import { SearchIcon } from './IconComponents';

interface SearchBarProps {
  onSearch: (query: string) => void;
  isLoading: boolean;
}

export const SearchBar: React.FC<SearchBarProps> = ({ onSearch, isLoading }) => {
  const [query, setQuery] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(query);
  };

  return (
    <form onSubmit={handleSubmit} className="relative">
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search for a drug (e.g., Paracetamol)"
        className="w-full px-5 py-4 pr-20 text-lg text-gray-700 bg-white border-2 border-brand-pink-200 rounded-full focus:outline-none focus:ring-4 focus:ring-brand-pink-200 focus:border-brand-pink-500 transition-shadow duration-300"
        disabled={isLoading}
      />
      <button
        type="submit"
        className="absolute inset-y-0 right-0 flex items-center justify-center w-16 h-full text-white bg-brand-pink-600 rounded-r-full hover:bg-brand-pink-700 focus:outline-none focus:ring-4 focus:ring-brand-pink-300 disabled:bg-brand-pink-300 transition-colors"
        disabled={isLoading}
      >
        <SearchIcon className="w-6 h-6" />
      </button>
    </form>
  );
};

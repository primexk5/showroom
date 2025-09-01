'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { FiSearch } from 'react-icons/fi';
import { useTheme } from 'next-themes';

const Searchbar = () => {
  const [query, setQuery] = useState('');
  const router = useRouter();
  const { theme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedQuery = query.trim();
    if (trimmedQuery) {
      router.push(`/searchpage?query=${encodeURIComponent(trimmedQuery)}`);
    }
  };
  
  // Conditionally set className after component mounts
  const inputClassName = mounted && theme === 'dark' 
    ? 'w-full rounded-md border border-gray-300 bg-gray-100 p-2 pl-10 outline-none focus:ring-2 focus:ring-green-500 dark:border-gray-600 dark:bg-gray-700'
    : 'w-full rounded-md border border-gray-300 bg-gray-100 p-2 pl-10 outline-none focus:ring-2 focus:ring-green-500';

  return (
    <form onSubmit={handleSearch} className="relative flex w-full items-center">
      <input
        type="text"
        placeholder="Search movies..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className={inputClassName}
      />
      <button type="submit" aria-label="Search" className="absolute left-3">
        <FiSearch className="text-gray-400" />
      </button>
    </form>
  );
};

export default Searchbar;
'use client'

import { useState, useEffect } from 'react'; // 1. Import useState and useEffect
import { useTheme } from 'next-themes';
import { GoMoon } from "react-icons/go";
import { MdOutlineWbSunny } from "react-icons/md";

export default function Toggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false); // 2. Create a 'mounted' state

  useEffect(() => {
    setMounted(true); // 3. Set 'mounted' to true on the client
  }, []);

  if (!mounted) {
    return null; // 4. Don't render anything on the server
  }

  return (
    <button
      onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
      className="lg:p-2 p-1 text-sm bg-transparent text-gray-500 hover:text-green-600 dark:border-gray-600"
      aria-label="Toggle theme"
    >
      {theme === 'dark' ? <MdOutlineWbSunny className='text-2xl' /> : <GoMoon className='text-2xl' />}
    </button>
  );
}
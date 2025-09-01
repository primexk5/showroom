'use client'

import React from 'react'
import { MdOutlineLocalMovies } from "react-icons/md";
import { useTheme } from 'next-themes';

const Footer = () => {
  const { theme } = useTheme();
  return (
    <footer className={ theme === 'dark' ? 'w-full border-t-2 border-gray-200 bg-white/80 backdrop-blur-2xl dark:border-gray-800 dark:bg-gray-900/80'
      : 'w-full border-t-2 border-gray-200 bg-white/80 backdrop-blur-2xl dark:border-gray-200 dark:bg-gray-300/10'
    } suppressHydrationWarning>
      <div className='mx-auto max-w-screen-xl px-4 py-8 sm:px-6 lg:px-8'>
        <span className='flex gap-2 items-center text-2xl text-green-800'>
          <MdOutlineLocalMovies />
          <h1 className='bg-clip-text text-transparent bg-gradient-to-r  from-green-800 to-green-300 font-extrabold text-xl'>  ShowRoom</h1>
        </span>

        <div className='mt-8 flex flex-col items-center justify-between gap-8 text-center text-sm text-gray-500 sm:flex-row sm:text-left'>
          <p>&copy; 2023 ShowRoom. All rights reserved.</p>
          <div className="flex flex-col items-center gap-4 sm:flex-row sm:gap-6">
            <div className='flex gap-4'>
              <p>English</p>
              <p>Español</p>
            </div>
            <div className="flex gap-4">
              <p>Facebook</p>
              <p>Twitter</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
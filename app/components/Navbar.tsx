



'use client';

import React, { useState } from 'react';
import Toogle from './Toogle';
import Link from 'next/link';
import Search from './Searchbar';
import {  MdOutlineLocalMovies, MdMenu, MdClose } from "react-icons/md";
import { useTheme } from 'next-themes';

const navItems = [
  { label: 'Home', href: '/Hero' },
  { label: 'Popular', href: '/Popular' },
  { label: 'Top Rated', href: '/Toprated' },
  { label: 'Upcoming', href: '/Upcoming' },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { theme } = useTheme();


  return (
    <header className={ theme === 'dark' ? 'bg-gray-900 text-white' : 'bg-white text-black'  } suppressHydrationWarning>
      <nav className={theme === 'dark' ? 'fixed top-0 left-0 z-50 right-0 flex py-4 px-4 sm:px-8 md:px-20 lg:px-64 justify-between items-center border-b-2 border-gray-600 dark:border-gray-600 bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl'
         : 'fixed top-0 left-0 z-50 right-0 flex py-4 px-4 sm:px-8 md:px-20 lg:px-64 justify-between items-center border-b-2 border-gray-200 dark:border-gray-200 bg-white/10  backdrop-blur-2xl'}>
        <Link href="/" className='flex gap-2 items-center text-3xl md:text-5xl text-green-800'  suppressHydrationWarning>
          <MdOutlineLocalMovies />
          <h1 className='bg-clip-text text-transparent bg-gradient-to-r from-green-800 to-green-300 font-extrabold text-2xl md:text-3xl'>ShowRoom</h1>
        </Link>

        {/* Desktop Navigation */}
        <div className='hidden md:flex gap-10 font-bold text-gray-400'>
          {navItems.map((item) => (
            <Link key={item.label} href={item.href} className='cursor-pointer hover:text-green-600'>
              {item.label}
            </Link>
          ))}
        </div>

        <div className='hidden md:flex gap-5 items-center'>
          <Toogle />
          <Search />
        </div>

        {/* Mobile Menu Button */}
        <div className='md:hidden flex items-center'>
          <button onClick={() => setIsOpen(!isOpen)} className='text-gray-500 focus:outline-none' aria-label="Toggle menu">
            <MdMenu size={30} />
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`md:hidden fixed inset-0 z-50 transform transition-transform duration-300 ease-in-out bg-white dark:bg-gray-950 ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}
      >
        <div className='flex justify-end p-4 border-b'>
            <button onClick={() => setIsOpen(false)} className='text-gray-500 focus:outline-none' aria-label="Close menu">
                <MdClose size={30} />
            </button>
        </div>
        <div className='flex flex-col items-center pt-8 gap-6 font-bold text-gray-400 text-lg'>
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className='cursor-pointer hover:text-green-600 py-2 block text-center'
              onClick={() => setIsOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <div className='flex flex-col items-center gap-5 mt-4 w-full px-8'>
            <Toogle />
            <Search/>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Navbar

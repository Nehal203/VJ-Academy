'use client';

import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import Image from 'next/image';
import logo from '../assets/logo2.png';

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'About Us', href: '#about' },
    { name: 'Courses', href: '#courses' },
    { name: 'Contact Us', href: '#contact' },
  ];

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <motion.nav
      className="flex justify-between items-center py-4 px-4 md:py-3 md:px-8 shadow-md bg-white sticky top-0 z-50"
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <Link href="/">
        <Image src={logo} alt="Astrology Logo" className="w-[300px]" />
      </Link>

      <div className="hidden md:flex items-center space-x-6 ml-auto">
        <ul className="flex space-x-6 text-gray-700">
          {navLinks.map((link, index) => (
            <motion.li
              key={index}
              whileHover={{ y: -3, scale: 1.05 }}
              transition={{ duration: 0.2 }}
            >
              <a href={link.href} className="hover:text-[#ee5a36] font-medium">
                {link.name}
              </a>
            </motion.li>
          ))}
        </ul>

        <motion.button
          className="bg-[#ee5a36] text-white px-4 py-2 rounded-md hover:bg-[#fc2e00] cursor-pointer"
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.3 }}
        >
          <a href="#contact">Speak to Our IELTS Experts</a>
        </motion.button>
      </div>

      <button
        className="md:hidden flex flex-col justify-center items-center w-8 h-8 space-y-1"
        onClick={toggleMobileMenu}
        aria-label="Toggle mobile menu"
      >
        <motion.span
          className={`block w-6 h-0.5 bg-gray-700 transition-all duration-300 ${
            isMobileMenuOpen ? 'rotate-45 translate-y-1.5' : ''
          }`}
        />
        <motion.span
          className={`block w-6 h-0.5 bg-gray-700 transition-all duration-300 ${
            isMobileMenuOpen ? 'opacity-0' : ''
          }`}
        />
        <motion.span
          className={`block w-6 h-0.5 bg-gray-700 transition-all duration-300 ${
            isMobileMenuOpen ? '-rotate-45 -translate-y-1.5' : ''
          }`}
        />
      </button>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            className="absolute top-full left-0 right-0 bg-white shadow-lg md:hidden"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <ul className="flex flex-col py-4">
              {navLinks.map((link, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="border-b border-gray-100"
                >
                  <a
                    href={link.href}
                    className="block px-6 py-4 text-gray-700 hover:text-[#ee5a36] hover:bg-gray-50 font-medium"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {link.name}
                  </a>
                </motion.li>
              ))}
              <motion.li
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: navLinks.length * 0.1 }}
                className="px-6 py-4"
              >
                <motion.button
                  className="w-full bg-[#ee5a36] text-white px-4 py-3 rounded-md hover:bg-[#fc2e00] cursor-pointer font-medium"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Consult Our Experts
                </motion.button>
              </motion.li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}

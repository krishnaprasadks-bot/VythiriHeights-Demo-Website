'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, PhoneCall } from 'lucide-react';
import Link from 'next/link';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Rooms', href: '#rooms' },
    { name: 'Amenities', href: '#amenities' },
    { name: 'Experiences', href: '#experiences' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 border-b ${
        isScrolled
          ? 'bg-forest-900/95 backdrop-blur-md border-white/10 py-4 shadow-lg'
          : 'bg-transparent border-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
        <Link href="/" className="flex items-center gap-2 group">
           <div className="w-10 h-10 border border-gold-500 rounded-full flex items-center justify-center transform group-hover:rotate-45 transition-transform duration-700">
             <div className="w-6 h-6 border border-gold-500 rounded-sm transform rotate-45"></div>
           </div>
           <span className="font-serif text-2xl font-bold tracking-wider text-white">
             Vythiri<span className="text-gold-500 font-normal">Heights</span>
           </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-white/80 hover:text-gold-500 text-sm tracking-widest uppercase transition-colors"
            >
              {link.name}
            </Link>
          ))}
          <a
            href="#booking"
            className="bg-gold-500 hover:bg-gold-400 text-forest-900 px-6 py-2.5 rounded-sm font-semibold tracking-wide transition-colors flex items-center gap-2 text-sm"
          >
            <PhoneCall className="w-4 h-4" />
            Book Now
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          className="lg:hidden text-white hover:text-gold-500 transition-colors"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="lg:hidden absolute top-full left-0 right-0 bg-forest-900 border-b border-white/10 px-4 py-6 flex flex-col gap-4 shadow-xl"
          >
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-white/80 hover:text-gold-500 tracking-wider text-lg block py-2"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <a
              href="#booking"
              className="bg-gold-500 text-forest-900 px-6 py-3 rounded-sm font-semibold tracking-wide text-center mt-2"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Book Your Stay
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

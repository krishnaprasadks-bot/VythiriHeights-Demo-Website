'use client';

import { Facebook, Instagram, Twitter, Youtube } from 'lucide-react';
import Link from 'next/link';

export function Footer() {
  return (
    <footer className="bg-forest-900 text-white pt-20 pb-10 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          <div className="space-y-6">
             <Link href="/" className="inline-flex items-center gap-2 group">
                <div className="w-8 h-8 border border-gold-500 rounded-full flex items-center justify-center">
                  <div className="w-4 h-4 border border-gold-500 rounded-sm transform rotate-45"></div>
                </div>
                <span className="font-serif text-xl font-bold tracking-wider">
                  Vythiri<span className="text-gold-500 font-normal">Heights</span>
                </span>
             </Link>
             <p className="text-sand-100/60 font-light text-sm">
               A premium eco-luxury resort offering an authentic Wayanad experience amidst lush greenery and tranquility.
             </p>
             <div className="flex gap-4">
               {[Facebook, Instagram, Twitter, Youtube].map((Icon, i) => (
                 <a key={i} href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-gold-500 hover:text-forest-900 transition-colors">
                   <Icon className="w-4 h-4" />
                 </a>
               ))}
             </div>
          </div>

          <div>
             <h4 className="font-serif text-lg mb-6">Quick Links</h4>
             <ul className="space-y-3">
               {['About Us', 'Rooms & Suites', 'Activities', 'Ayurveda Spa', 'Dining', 'Gallery'].map((link) => (
                 <li key={link}>
                   <a href="#" className="text-sand-100/60 hover:text-gold-500 transition-colors text-sm">{link}</a>
                 </li>
               ))}
             </ul>
          </div>

          <div>
             <h4 className="font-serif text-lg mb-6">Support</h4>
             <ul className="space-y-3">
               {['Contact Us', 'FAQs', 'Terms & Conditions', 'Privacy Policy', 'Cancellation Policy'].map((link) => (
                 <li key={link}>
                   <a href="#" className="text-sand-100/60 hover:text-gold-500 transition-colors text-sm">{link}</a>
                 </li>
               ))}
             </ul>
          </div>

          <div>
            <h4 className="font-serif text-lg mb-6">Newsletter</h4>
            <p className="text-sand-100/60 font-light text-sm mb-4">Subscribe to receive special offers and updates.</p>
            <form className="space-y-3" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Your email address" 
                className="w-full bg-forest-800/50 border border-white/20 px-4 py-3 text-sm focus:outline-none focus:border-gold-500 transition-colors"
                required
              />
              <button 
                type="submit" 
                className="w-full bg-gold-500 text-forest-900 py-3 text-sm font-semibold tracking-widest uppercase hover:bg-white transition-colors"
              >
                Subscribe
              </button>
            </form>
          </div>

        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-center">
           <p className="text-sand-100/40 text-xs tracking-wider">&copy; {new Date().getFullYear()} Vythiri Heights Resort. All rights reserved.</p>
           <p className="text-sand-100/40 text-xs tracking-wider">Designed for Luxury</p>
        </div>
      </div>
    </footer>
  );
}

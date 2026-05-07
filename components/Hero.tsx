'use client';

import { motion } from 'motion/react';
import Image from 'next/image';
import { ArrowDown, Star } from 'lucide-react';

export function Hero() {
  return (
    <section id="home" className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Parallax Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?auto=format&fit=crop&w=1920&q=80"
          alt="Luxury Resort Landscape"
          fill
          priority
          className="object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-forest-900/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-900 via-transparent to-transparent opacity-80" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 text-center mt-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="flex items-center justify-center gap-2 mb-6"
        >
          <div className="h-px w-12 bg-gold-500"></div>
          <span className="text-gold-500 uppercase tracking-[0.3em] font-medium text-sm">
            Wayanad, Kerala
          </span>
          <div className="h-px w-12 bg-gold-500"></div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="text-5xl md:text-7xl lg:text-8xl font-serif text-white font-medium mb-6 leading-tight drop-shadow-xl"
        >
          Escape Into <br className="hidden md:block"/> Nature&apos;s Luxury
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="text-lg md:text-xl text-sand-100 max-w-2xl mx-auto font-light mb-10 tracking-wide"
        >
          Discover a sanctuary of peace where world-class hospitality meets the untouched beauty of Kerala&apos;s lush rainforests.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6"
        >
          <a
            href="#booking"
            className="px-8 py-4 bg-gold-500 text-forest-900 font-semibold tracking-widest uppercase hover:bg-white transition-colors duration-300 min-w-[200px]"
          >
            Book Now
          </a>
          <a
            href="#about"
            className="px-8 py-4 bg-transparent border border-white/30 text-white font-semibold tracking-widest uppercase hover:bg-white hover:text-forest-900 transition-colors duration-300 min-w-[200px]"
          >
            Explore Resort
          </a>
        </motion.div>
      </div>

      {/* Floating Trust Badge */}
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1, delay: 1.2 }}
        className="absolute bottom-10 py-8 left-4 md:left-10 z-20"
      >
        <div className="glass-card-dark p-4 rounded-xl flex items-center gap-4">
          <div className="flex -space-x-2">
             {[1,2,3].map(i => (
               <div key={i} className="w-10 h-10 rounded-full border-2 border-forest-900 overflow-hidden relative">
                 <Image src={`https://picsum.photos/seed/guest${i}/100/100`} fill alt="Guest" />
               </div>
             ))}
          </div>
          <div>
            <div className="flex text-gold-500 mb-1">
              {[1,2,3,4,5].map(i => <Star key={i} className="w-3 h-3 fill-current" />)}
            </div>
            <p className="text-white text-xs font-medium">Rated 4.9/5 by 1000+ guests</p>
          </div>
        </div>
      </motion.div>

      {/* Scroll Down Indicator */}
      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.5 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center text-white/50 hover:text-gold-500 transition-colors"
      >
        <span className="text-xs uppercase tracking-widest mb-2 writing-vertical">Scroll</span>
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 1.5 }}>
          <ArrowDown className="w-4 h-4" />
        </motion.div>
      </motion.a>
    </section>
  );
}

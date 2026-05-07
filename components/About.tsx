'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'motion/react';
import Image from 'next/image';

const stats = [
  { value: 15, suffix: '+', label: 'Years of Hospitality' },
  { value: 25, suffix: 'k+', label: 'Happy Guests' },
  { value: 45, suffix: '', label: 'Luxury Suites & Villas' },
  { value: 12, suffix: '', label: 'Premium Amenities' },
];

function AnimatedCounter({ end, suffix }: { end: number, suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const duration = 2000; // 2 seconds
      const increment = end / (duration / 16); // 60fps
      
      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, 16);
      return () => clearInterval(timer);
    }
  }, [isInView, end]);

  return <span ref={ref}>{count}{suffix}</span>;
}

export function About() {
  return (
    <section id="about" className="py-24 bg-sand-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="h-px w-12 bg-gold-600"></div>
              <span className="text-gold-600 uppercase tracking-[0.2em] font-medium text-sm">
                About The Resort
              </span>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-serif text-forest-900 mb-8 leading-tight">
              A Peaceful Retreat Surrounded by Nature&apos;s Splendor
            </h2>
            
            <div className="space-y-6 text-forest-700 font-light text-lg">
              <p>
                Nestled amidst the lush canopy of Wayanad&apos;s tropical forests, Vythiri Heights offers an unparalleled escape from the mundane. Spread across 20 acres of pristine greenery, our resort is a sanctuary where luxury harmonizes with nature.
              </p>
              <p>
                Whether you seek a romantic honeymoon, a joyous family vacation, or a rejuvenating wellness retreat, our meticulously crafted villas, authentic Ayurvedic therapies, and world-class hospitality ensure an experience that lingers in your memory long after you leave.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-6">
              {stats.map((stat, index) => (
                <div key={index} className="text-center sm:text-left">
                  <div className="text-3xl font-serif text-forest-900 mb-2">
                    <AnimatedCounter end={stat.value} suffix={stat.suffix} />
                  </div>
                  <div className="text-xs tracking-wider text-forest-700 uppercase font-medium">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="relative h-[600px] w-full isolate"
          >
            <div className="absolute inset-0 bg-forest-900 rounded-tl-[100px] rounded-br-[100px] translate-x-4 translate-y-4 -z-10"></div>
            <div className="relative h-full w-full rounded-tl-[100px] rounded-br-[100px] overflow-hidden shadow-2xl">
              <Image 
                src="https://images.unsplash.com/photo-1542273917363-3b1817f69a2d?auto=format&fit=crop&w=800&q=80" 
                alt="Resort View" 
                fill 
                className="object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            
            <div className="absolute -bottom-8 -left-8 bg-white p-6 shadow-xl max-w-xs z-20">
              <p className="font-serif italic text-forest-800 text-lg mb-4">&quot;The perfect blend of wilderness and comfort. A truly transformative experience.&quot;</p>
              <div className="text-sm font-bold text-gold-600 uppercase tracking-widest">— Travel & Leisure</div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

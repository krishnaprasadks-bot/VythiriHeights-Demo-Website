'use client';

import { motion } from 'motion/react';
import Image from 'next/image';
import { Star, Quote } from 'lucide-react';
import { useState } from 'react';

const testimonials = [
  {
    name: 'Sarah Johnson',
    location: 'London, UK',
    text: 'An absolute slice of paradise! The treehouse was magical, and the staff went above and beyond. The Ayurvedic massage is a must-try. We will definitely be back.',
    image: 'https://picsum.photos/seed/user1/100/100',
  },
  {
    name: 'Amit Patel',
    location: 'Mumbai, IN',
    text: 'A perfect getaway from city life. Food was exceptional, especially the authentic Kerala cuisine. Waking up to the sound of birds and the misty forest view was surreal.',
    image: 'https://picsum.photos/seed/user2/100/100',
  },
  {
    name: 'Emily Davis',
    location: 'Sydney, AU',
    text: 'The most peaceful resort I have ever stayed at. The infinity pool looking over the dense jungle is breathtaking. Fantastic hospitality and immaculate rooms.',
    image: 'https://picsum.photos/seed/user3/100/100',
  }
];

export function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section id="reviews" className="py-24 bg-forest-900 text-white relative overflow-hidden">
      <div className="absolute -left-40 -top-40 w-96 h-96 bg-forest-800 rounded-full blur-3xl opacity-50"></div>
      <div className="absolute -right-40 -bottom-40 w-96 h-96 bg-gold-600/10 rounded-full blur-3xl"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-4 mb-4">
             <div className="h-px w-12 bg-gold-500"></div>
             <span className="text-gold-500 uppercase tracking-[0.2em] font-medium text-sm">Guest Reviews</span>
             <div className="h-px w-12 bg-gold-500"></div>
          </div>
          <h2 className="text-4xl md:text-5xl font-serif">Stories From Our Guests</h2>
        </div>

        <div className="max-w-4xl mx-auto text-center">
          <Quote className="w-16 h-16 mx-auto text-gold-500/20 mb-8" />
          
          <div className="min-h-[200px]">
             <motion.div
                key={activeIndex}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.5 }}
             >
                <div className="flex justify-center gap-1 mb-6">
                  {[1,2,3,4,5].map(i => <Star key={i} className="w-5 h-5 fill-gold-500 text-gold-500" />)}
                </div>
                <p className="text-xl md:text-3xl font-serif leading-relaxed mb-8 font-light text-sand-50">
                  &quot;{testimonials[activeIndex].text}&quot;
                </p>
                <div className="flex items-center justify-center gap-4">
                  <div className="w-14 h-14 rounded-full overflow-hidden relative border-2 border-gold-500/50">
                    <Image src={testimonials[activeIndex].image} alt="Guest" fill />
                  </div>
                  <div className="text-left">
                    <div className="font-medium text-lg">{testimonials[activeIndex].name}</div>
                    <div className="text-xs text-gold-500 tracking-wider uppercase">{testimonials[activeIndex].location}</div>
                  </div>
                </div>
             </motion.div>
          </div>

          <div className="flex justify-center gap-3 mt-12">
             {testimonials.map((_, index) => (
                <button 
                  key={index} 
                  onClick={() => setActiveIndex(index)}
                  className={`w-3 h-3 rounded-full transition-colors ${index === activeIndex ? 'bg-gold-500' : 'bg-white/20'}`}
                  aria-label={`Show testimonial ${index + 1}`}
                />
             ))}
          </div>
        </div>
      </div>
    </section>
  );
}

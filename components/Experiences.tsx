'use client';

import { motion } from 'motion/react';
import Image from 'next/image';

const experiences = [
  {
    title: 'Ayurvedic Spa',
    image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=800&q=80',
    colSpan: 'md:col-span-2 md:row-span-2'
  },
  {
    title: 'Nature Walk',
    image: 'https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&w=600&q=80',
    colSpan: 'md:col-span-1 md:row-span-1'
  },
  {
    title: 'Campfire Nights',
    image: 'https://www.gogoland.in/resort/wp-content/uploads/2019/11/GoGo-Land-Resort-Adventire-Park-Family-Tent.jpg',
    colSpan: 'md:col-span-1 md:row-span-1'
  },
  {
    title: 'Jeep Safari',
    image: 'https://www.keralatourism.org/images/enchanting_kerala/large/jeep_safari_wayanad_wildlife_sanctuary20191112080144_963_1.jpg',
    colSpan: 'md:col-span-1 md:row-span-1'
  },
  {
    title: 'Candlelight Dinner',
    image: 'https://i0.wp.com/isoladicocco.com/wp-content/uploads/2015/12/candle-light-dinner-2-2.jpg?ssl=1',
    colSpan: 'md:col-span-1 md:row-span-1'
  }
];

export function Experiences() {
  return (
    <section id="experiences" className="py-24 bg-forest-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16">
          <div>
            <div className="flex items-center gap-4 mb-4">
               <div className="h-px w-12 bg-gold-500"></div>
               <span className="text-gold-500 uppercase tracking-[0.2em] font-medium text-sm">Activities</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-serif max-w-lg">Curated Experiences For You</h2>
          </div>
          <p className="text-sand-200/80 max-w-sm font-light mt-6 md:mt-0">Immerse yourself in activities that connect you deeply with nature and local culture.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-2 gap-4 h-auto md:h-[600px]">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`relative group overflow-hidden ${exp.colSpan} min-h-[250px] md:min-h-0`}
            >
              <Image 
                src={exp.image} 
                alt={exp.title} 
                fill 
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest-900 via-forest-900/40 to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-500" />
              <div className="absolute inset-0 p-6 flex flex-col justify-end">
                <h3 className="text-xl md:text-2xl font-serif text-white translate-y-4 group-hover:translate-y-0 transition-transform duration-500">{exp.title}</h3>
                <div className="h-px w-0 bg-gold-500 group-hover:w-12 transition-all duration-500 mt-4 opacity-0 group-hover:opacity-100"></div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

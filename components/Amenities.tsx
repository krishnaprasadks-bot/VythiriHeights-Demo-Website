'use client';

import { motion } from 'motion/react';
import { Waves, Wifi, Sparkles, Utensils, Flame, Tent, Umbrella, TreePine, Trees, Car, LayoutTemplate, Dumbbell } from 'lucide-react';

const amenities = [
  { icon: Waves, name: 'Infinity Pool' },
  { icon: Sparkles, name: 'Spa & Wellness' },
  { icon: Utensils, name: 'Multi-cuisine Restaurant' },
  { icon: Flame, name: 'Campfire' },
  { icon: Tent, name: 'Trekking' },
  { icon: Umbrella, name: 'Private Balcony' },
  { icon: TreePine, name: 'Forest View' },
  { icon: Trees, name: 'Kids Play Area' },
  { icon: Car, name: 'Valet Parking' },
  { icon: LayoutTemplate, name: 'Conference Hall' },
  { icon: Dumbbell, name: 'Fitness Center' },
  { icon: Wifi, name: 'High-Speed WiFi' },
];

export function Amenities() {
  return (
    <section id="amenities" className="py-24 bg-sand-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-4 mb-4">
             <div className="h-px w-12 bg-gold-600"></div>
             <span className="text-gold-600 uppercase tracking-[0.2em] font-medium text-sm">Resort Facilities</span>
             <div className="h-px w-12 bg-gold-600"></div>
          </div>
          <h2 className="text-4xl md:text-5xl font-serif text-forest-900 mb-6">Premium Amenities</h2>
          <p className="text-forest-700 max-w-2xl mx-auto font-light">Every detail is designed to enrich your stay, providing the perfect balance of indulgence and wilderness.</p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">
          {amenities.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="bg-white p-6 rounded-md text-center group hover:-translate-y-2 transition-all duration-300 shadow-[0_4px_24px_-8px_rgba(0,0,0,0.05)] border border-transparent hover:border-sand-200"
              >
                <div className="w-16 h-16 mx-auto mb-4 bg-sand-50 rounded-full flex items-center justify-center group-hover:bg-forest-900 transition-colors duration-300">
                  <Icon className="w-8 h-8 text-forest-800 group-hover:text-gold-500 transition-colors duration-300" strokeWidth={1.5} />
                </div>
                <h3 className="font-serif text-forest-900 font-medium text-lg">{item.name}</h3>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

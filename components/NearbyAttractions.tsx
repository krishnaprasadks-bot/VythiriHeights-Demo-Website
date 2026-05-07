'use client';

import { motion } from 'motion/react';
import Image from 'next/image';
import { MapPin } from 'lucide-react';

const attractions = [
  { name: 'Pookode Lake', distance: '3 km | 10 mins', image: 'https://www.wayanad.com/admin/userfiles/1494571003_pookode-lake1.jpg' },
  { name: 'Soochipara Waterfalls', distance: '22 km | 45 mins', image: 'https://ticketstotrip.com/cdn-assets/thumb/soochipara-waterfalls-wayanad.webp' },
  { name: 'Chembra Peak', distance: '15 km | 40 mins', image: 'https://upload.wikimedia.org/wikipedia/commons/a/af/Chembra.jpg' },
  { name: 'Edakkal Caves', distance: '30 km | 1 hr', image: 'https://www.keralatourism.org/images/enchanting_kerala/hri/Edakkal_Caves_Wayanad_A_Journey_to_the_Past_1087.jpg' },
];

export function NearbyAttractions() {
  return (
    <section id="attractions" className="py-24 bg-sand-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16">
          <div>
            <div className="flex items-center gap-4 mb-4">
               <div className="h-px w-12 bg-gold-600"></div>
               <span className="text-gold-600 uppercase tracking-[0.2em] font-medium text-sm">Explore Wayanad</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-serif text-forest-900">Nearby Attractions</h2>
          </div>
          <p className="text-forest-700 max-w-sm font-light mt-6 md:mt-0">Discover the best of Wayanad, all conveniently located just a short drive from the resort.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {attractions.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-lg overflow-hidden group shadow-[0_8px_30px_-12px_rgba(0,0,0,0.06)] border border-transparent hover:border-sand-200 transition-colors"
            >
              <div className="relative h-48 overflow-hidden">
                <Image 
                  src={item.image} 
                  alt={item.name} 
                  fill 
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-6">
                <h3 className="text-lg font-serif text-forest-900 mb-2">{item.name}</h3>
                <div className="flex items-center gap-2 text-sm text-forest-700/80">
                  <MapPin className="w-4 h-4 text-gold-600" />
                  {item.distance}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

'use client';

import { motion } from 'motion/react';
import Image from 'next/image';
import { Users, Maximize, Wifi, Coffee } from 'lucide-react';

const rooms = [
  {
    name: 'Deluxe Forest View',
    image: 'https://images.unsplash.com/photo-1449844908441-8829872d2607?auto=format&fit=crop&w=800&q=80',
    capacity: '2 Guests',
    size: '450 sq.ft',
    price: '₹8,500',
    description: 'Elegant rooms featuring private balconies overlooking the dense forest canopy.',
  },
  {
    name: 'Premium Pool Villa',
    image: 'https://images.unsplash.com/photo-1587061949409-02df41d5e562?auto=format&fit=crop&w=800&q=80',
    capacity: '2 Guests',
    size: '850 sq.ft',
    price: '₹14,000',
    description: 'Exclusive villa with a private plunge pool, outdoor shower and luxurious amenities.',
  },
  {
    name: 'Honeymoon Treehouse',
    image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=800&q=80',
    capacity: '2 Guests',
    size: '400 sq.ft',
    price: '₹18,000',
    description: 'Perched high in the trees, offering ultimate privacy and stunning valley views.',
  },
  {
    name: 'Royal Family Suite',
    image: 'https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?auto=format&fit=crop&w=800&q=80',
    capacity: '4 Guests',
    size: '1200 sq.ft',
    price: '₹22,000',
    description: 'Spacious two-bedroom suite with a living area, perfect for families and groups.',
  }
];

export function Rooms() {
  return (
    <section id="rooms" className="py-24 bg-forest-900 text-white relative">
      {/* Subtle Pattern Background */}
      <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'radial-gradient(#d4af37 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-4 mb-4">
             <div className="h-px w-12 bg-gold-500"></div>
             <span className="text-gold-500 uppercase tracking-[0.2em] font-medium text-sm">Accommodations</span>
             <div className="h-px w-12 bg-gold-500"></div>
          </div>
          <h2 className="text-4xl md:text-5xl font-serif mb-6">Stay in Lap of Luxury</h2>
          <p className="text-sand-200/80 max-w-2xl mx-auto font-light">Experience unmatched comfort in our thoughtfully designed rooms and villas, each offering a unique perspective of the surrounding wilderness.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {rooms.map((room, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-forest-800/50 border border-white/5 group overflow-hidden"
            >
              <div className="relative h-64 sm:h-80 overflow-hidden">
                <Image 
                  src={room.image} 
                  alt={room.name} 
                  fill 
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest-900 via-transparent to-transparent opacity-80" />
                <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
                   <h3 className="text-2xl font-serif text-white">{room.name}</h3>
                   <div className="text-right">
                      <span className="block text-xs text-gold-500 tracking-widest uppercase mb-1">Starting from</span>
                      <span className="text-xl font-medium">{room.price}</span>
                   </div>
                </div>
              </div>
              
              <div className="p-6 md:p-8">
                <p className="text-sand-100/70 font-light mb-6 line-clamp-2">{room.description}</p>
                
                <div className="flex items-center gap-6 mb-8 text-sm text-sand-100/80">
                  <div className="flex items-center gap-2"><Users className="w-4 h-4 text-gold-500" /> {room.capacity}</div>
                  <div className="flex items-center gap-2"><Maximize className="w-4 h-4 text-gold-500" /> {room.size}</div>
                  <div className="flex items-center gap-2"><Wifi className="w-4 h-4 text-gold-500" /> Free WiFi</div>
                </div>
                
                <a 
                  href="#booking" 
                  onClick={(e) => {
                    const el = document.getElementById('booking');
                    if (el) {
                      e.preventDefault();
                      el.scrollIntoView({ behavior: 'smooth' });
                    }
                    window.dispatchEvent(new CustomEvent('select-room', { detail: room.name }));
                  }}
                  className="inline-flex items-center justify-center w-full py-4 border border-gold-500 text-gold-500 hover:bg-gold-500 hover:text-forest-900 transition-colors uppercase tracking-widest text-sm font-semibold"
                >
                  Book Suite
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

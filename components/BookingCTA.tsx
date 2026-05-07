'use client';

import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Calendar, Users, Bed } from 'lucide-react';

export function BookingCTA() {
  const [selectedRoom, setSelectedRoom] = useState('');

  useEffect(() => {
    const handleSelectRoom = (e: Event) => {
      const customEvent = e as CustomEvent;
      setSelectedRoom(customEvent.detail);
    };
    window.addEventListener('select-room', handleSelectRoom);
    return () => window.removeEventListener('select-room', handleSelectRoom);
  }, []);

  return (
    <section id="booking" className="py-24 bg-forest-900 relative border-t border-gold-500/20">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1444858291040-58f756a3bdd6?auto=format&fit=crop&w=1920&q=80')] opacity-10 bg-cover mix-blend-overlay pointer-events-none"></div>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="text-center mb-12">
           <h2 className="text-4xl md:text-5xl font-serif text-white mb-6">Your Luxury Escape Starts Here</h2>
           <p className="text-sand-200/80 font-light max-w-xl mx-auto">Book direct with us for the best rates, exclusive offers, and a complimentary welcome fruit basket.</p>
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass-card-dark p-6 md:p-8 rounded-sm shadow-2xl relative"
        >
          {/* Decorative corners */}
          <div className="absolute top-0 left-0 w-8 h-8 border-t border-l border-gold-500/30"></div>
          <div className="absolute top-0 right-0 w-8 h-8 border-t border-r border-gold-500/30"></div>
          <div className="absolute bottom-0 left-0 w-8 h-8 border-b border-l border-gold-500/30"></div>
          <div className="absolute bottom-0 right-0 w-8 h-8 border-b border-r border-gold-500/30"></div>

          <form className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 items-end">
             
             <div className="w-full">
               <label className="block text-xs uppercase tracking-widest text-gold-500 mb-2">Check In - Check Out</label>
               <div className="relative">
                 <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/50" />
                 <input 
                   type="text" 
                   readOnly 
                   value="Select Dates"
                   className="w-full bg-forest-800/50 border border-white/10 text-white pl-12 pr-4 py-3 focus:outline-none focus:border-gold-500 transition-colors cursor-pointer" 
                 />
               </div>
             </div>

             <div className="w-full">
               <label className="block text-xs uppercase tracking-widest text-gold-500 mb-2">Room Type</label>
               <div className="relative">
                 <Bed className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/50" />
                 <select 
                   value={selectedRoom}
                   onChange={(e) => setSelectedRoom(e.target.value)}
                   className="w-full bg-forest-800/50 border border-white/10 text-white pl-12 pr-4 py-3 focus:outline-none focus:border-gold-500 transition-colors appearance-none cursor-pointer"
                 >
                    <option value="">Select Room</option>
                    <option value="Deluxe Forest View">Deluxe Forest View</option>
                    <option value="Premium Pool Villa">Premium Pool Villa</option>
                    <option value="Honeymoon Treehouse">Honeymoon Treehouse</option>
                    <option value="Royal Family Suite">Royal Family Suite</option>
                 </select>
               </div>
             </div>

             <div className="w-full">
               <label className="block text-xs uppercase tracking-widest text-gold-500 mb-2">Guests</label>
               <div className="relative">
                 <Users className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/50" />
                 <select className="w-full bg-forest-800/50 border border-white/10 text-white pl-12 pr-4 py-3 focus:outline-none focus:border-gold-500 transition-colors appearance-none cursor-pointer">
                    <option>2 Adults, 1 Room</option>
                    <option>2 Adults, 1 Child</option>
                    <option>4 Adults, 2 Rooms</option>
                 </select>
               </div>
             </div>

             <div className="w-full">
               <button 
                 type="button" 
                 className="w-full bg-forest-800/50 border border-gold-500 text-gold-500 hover:bg-gold-500 hover:text-forest-900 font-semibold tracking-widest uppercase transition-colors text-sm h-[50px]"
                 onClick={(e) => { e.preventDefault(); alert(`Booking system integration required.\nRoom: ${selectedRoom || 'Not specified'}`); }}
               >
                 Check Availability
               </button>
             </div>

          </form>
        </motion.div>

      </div>
    </section>
  );
}

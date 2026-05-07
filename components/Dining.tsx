'use client';

import { motion } from 'motion/react';
import Image from 'next/image';

export function Dining() {
  return (
    <section id="dining" className="py-24 bg-sand-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex flex-col gap-6"
          >
            <div className="relative h-96 rounded-se-[60px] rounded-es-[60px] overflow-hidden shadow-xl">
               <Image src="https://images.unsplash.com/photo-1544148103-0773bf10d330?auto=format&fit=crop&w=800&q=80" alt="Dining" fill className="object-cover" referrerPolicy="no-referrer" />
            </div>
            <div className="flex gap-6">
              <div className="relative h-64 w-1/2 rounded-es-[60px] overflow-hidden shadow-xl">
                 <Image src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=600&q=80" alt="Food" fill className="object-cover" referrerPolicy="no-referrer" />
              </div>
              <div className="relative h-64 w-1/2 rounded-se-[60px] overflow-hidden shadow-xl">
               <Image src="https://picsum.photos/seed/spice/600/600" alt="Spice" fill className="object-cover" referrerPolicy="no-referrer" />
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="h-px w-12 bg-gold-600"></div>
              <span className="text-gold-600 uppercase tracking-[0.2em] font-medium text-sm">
                Culinary Journey
              </span>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-serif text-forest-900 mb-8 leading-tight">
              Flavors as Rich as <br/> the Surrounding Forest
            </h2>
            
            <p className="text-forest-700 font-light text-lg mb-8">
              Savor authentic Kerala delicacies prepared with locally sourced spices, alongside global cuisines that cater to every palate. Enjoy your meals with sweeping views of the valley.
            </p>

            <ul className="space-y-6">
              {[
                { title: 'The Malabar Spice', desc: 'Our signature multi-cuisine restaurant with panoramic views.'},
                { title: 'Rooftop Lounge', desc: 'Specialty cocktails and small bites under the starry sky.'},
                { title: 'Private Candlelight Dinner', desc: 'Exclusive dining experiences curated for couples.'}
              ].map((item, i) => (
                 <li key={i} className="flex gap-4">
                   <div className="w-12 h-12 shrink-0 border border-gold-600/30 rounded-full flex items-center justify-center text-sm font-serif text-gold-600">0{i+1}</div>
                   <div>
                     <h4 className="text-xl font-serif text-forest-900 mb-2">{item.title}</h4>
                     <p className="text-forest-700/80 font-light text-sm">{item.desc}</p>
                   </div>
                 </li>
              ))}
            </ul>
            
            <a href="#booking" className="inline-block mt-10 uppercase tracking-widest text-sm font-semibold border-b-2 border-gold-600 pb-1 text-forest-900 hover:text-gold-600 transition-colors">
              Reserve a Table
            </a>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

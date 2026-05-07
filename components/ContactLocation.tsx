'use client';

import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { motion } from 'motion/react';

export function ContactLocation() {
  return (
    <section id="contact" className="py-24 bg-sand-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-4 mb-4">
               <div className="h-px w-12 bg-gold-600"></div>
               <span className="text-gold-600 uppercase tracking-[0.2em] font-medium text-sm">Get in Touch</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-serif text-forest-900 mb-10">How to Reach Us</h2>

            <div className="space-y-8">
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shrink-0 shadow-sm border border-sand-200">
                  <MapPin className="w-5 h-5 text-gold-600" />
                </div>
                <div>
                  <h4 className="text-lg font-serif text-forest-900 mb-1">Resort Address</h4>
                  <p className="text-forest-700/80 text-sm">Vythiri Heights, Lakkidi P.O,<br/>Wayanad, Kerala, India - 673576</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shrink-0 shadow-sm border border-sand-200">
                  <Phone className="w-5 h-5 text-gold-600" />
                </div>
                <div>
                  <h4 className="text-lg font-serif text-forest-900 mb-1">Reservations</h4>
                  <p className="text-forest-700/80 text-sm">+91 98765 43210 <br/>+91 87654 32109</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shrink-0 shadow-sm border border-sand-200">
                  <Mail className="w-5 h-5 text-gold-600" />
                </div>
                <div>
                  <h4 className="text-lg font-serif text-forest-900 mb-1">Email Queries</h4>
                  <p className="text-forest-700/80 text-sm">reservations@vythiriheights.com</p>
                </div>
              </div>
              
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shrink-0 shadow-sm border border-sand-200">
                  <Clock className="w-5 h-5 text-gold-600" />
                </div>
                <div>
                  <h4 className="text-lg font-serif text-forest-900 mb-1">Check-in / Check-out</h4>
                  <p className="text-forest-700/80 text-sm">Check-in: 2:00 PM <br/>Check-out: 11:00 AM</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="h-[400px] lg:h-full min-h-[400px] bg-gray-200 rounded-sm overflow-hidden"
          >
            {/* Fake Map implementation using an iframe for demo. In production use Google Maps React wrapper */}
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15646.903264627402!2d76.0123!3d11.5333!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTHCsDMyJzAwLjAiTiA3NsKwMDAnNDQuMyJF!5e0!3m2!1sen!2sus!4v1620000000000!5m2!1sen!2sus" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen 
              loading="lazy"
            ></iframe>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

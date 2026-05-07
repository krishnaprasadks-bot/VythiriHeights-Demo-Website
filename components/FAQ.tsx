'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Minus } from 'lucide-react';

const faqs = [
  { question: "What is your cancellation policy?", answer: "Free cancellation up to 72 hours before check-in. Cancellations made within 72 hours will incur a one-night charge. Non-refundable rates cannot be cancelled." },
  { question: "Is the resort pet-friendly?", answer: "Currently, we do not allow pets on the property to ensure the comfort of all our guests and to protect the local wildlife." },
  { question: "Are children allowed at the resort?", answer: "Yes, we are a family-friendly resort. We have a dedicated kids' play area and offer special activities for children." },
  { question: "Do you serve alcohol?", answer: "No, as per local regulations and our wellness philosophy, we do not serve alcohol on the premises." },
  { question: "How far is the resort from the nearest airport?", answer: "Calicut International Airport (CCJ) is the nearest airport, located approximately 75 km away. We can arrange airport transfers upon request for an additional fee." },
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-24 bg-sand-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif text-forest-900 mb-4">Frequently Asked Questions</h2>
          <p className="text-forest-700 font-light">Find answers to common queries about your stay with us.</p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="border border-sand-200 bg-white rounded-sm overflow-hidden">
              <button
                className="w-full p-6 text-left flex justify-between items-center hover:bg-sand-100/50 transition-colors"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <span className="font-serif text-forest-900 text-lg">{faq.question}</span>
                {openIndex === index ? <Minus className="w-5 h-5 text-gold-600 shrink-0" /> : <Plus className="w-5 h-5 text-forest-300 shrink-0" />}
              </button>
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="p-6 pt-0 text-forest-700/80 font-light text-sm">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

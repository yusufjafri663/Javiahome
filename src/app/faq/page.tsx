'use client';

import { motion } from 'framer-motion';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { faqs } from '@/data/models';

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
};

export default function FAQPage() {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <main className="bg-luxury-midnight min-h-screen">
      <Navbar />

      <section className="pt-32 pb-20 section-padding">
        <div className="max-w-4xl mx-auto">
          <motion.div initial="hidden" animate="visible" variants={fadeUp} className="text-center mb-16">
            <span className="text-luxury-gold text-sm uppercase tracking-[0.3em]">FAQ</span>
            <h1 className="heading-lg text-white mt-4 mb-4">Frequently Asked Questions</h1>
            <p className="text-white/60">Everything you need to know about Javea Home modular homes.</p>
          </motion.div>

          <motion.div initial="hidden" animate="visible" variants={fadeUp} className="space-y-4">
            {faqs.map((faq) => (
              <div key={faq.id} className="border border-white/10 rounded-2xl overflow-hidden">
                <button
                  onClick={() => setOpenId(openId === faq.id ? null : faq.id)}
                  className="w-full p-6 flex items-center justify-between text-left hover:bg-white/5 transition-colors"
                >
                  <span className="text-white font-medium pr-4">{faq.question}</span>
                  <ChevronDown className={`w-5 h-5 text-luxury-gold flex-shrink-0 transition-transform ${openId === faq.id ? 'rotate-180' : ''}`} />
                </button>
                {openId === faq.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    className="px-6 pb-6"
                  >
                    <p className="text-white/60 leading-relaxed">{faq.answer}</p>
                  </motion.div>
                )}
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { faqs } from '@/data/models';
import { ChevronDown, ArrowRight, MessageCircle } from 'lucide-react';

const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } };

export default function FAQPage() {
  const [openId, setOpenId] = useState<string | null>('1');

  return (
    <main className="bg-dark-900 min-h-screen">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-16 section-padding">
        <div className="max-w-7xl mx-auto">
          <motion.div initial="hidden" animate="visible" variants={fadeUp} transition={{ duration: 0.8 }}>
            <span className="text-luxury-gold text-sm uppercase tracking-widest">FAQ</span>
            <h1 className="heading-lg text-white mt-4">
              Frequently Asked <span className="text-gradient">Questions</span>
            </h1>
            <p className="text-xl text-white/60 mt-4 max-w-2xl">
              Everything you need to know about modular homes, our process, and working with Javea Home.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Accordion */}
      <section className="pb-24 section-padding">
        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={faq.id}
              className="luxury-card !p-0 overflow-hidden"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              transition={{ duration: 0.4, delay: index * 0.05 }}
            >
              <button
                onClick={() => setOpenId(openId === faq.id ? null : faq.id)}
                className="w-full flex items-center justify-between p-6 text-left"
              >
                <span className="text-white font-medium pr-4">{faq.question}</span>
                <ChevronDown
                  className={`w-5 h-5 text-luxury-gold flex-shrink-0 transition-transform ${
                    openId === faq.id ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {openId === faq.id && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  className="px-6 pb-6"
                >
                  <p className="text-white/70 border-t border-white/5 pt-4">{faq.answer}</p>
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="pb-24 section-padding">
        <div className="max-w-4xl mx-auto text-center luxury-card !p-12">
          <MessageCircle className="w-10 h-10 text-luxury-gold mx-auto mb-4" />
          <h2 className="text-2xl font-display text-white mb-4">Still Have Questions?</h2>
          <p className="text-white/60 mb-8">Our team is here to help. Get in touch for personalized answers.</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/contact" className="luxury-button">
              Contact Us <ArrowRight className="w-5 h-5" />
            </Link>
            <Link href="/consultation" className="luxury-button-outline">
              Book a Call
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

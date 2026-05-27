'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

const faqs = [
  {
    question: 'What is a modular home and how is it different from traditional construction?',
    answer: 'A modular home is built in sections (modules) in a controlled factory environment, then transported and assembled on your site. Unlike traditional brick-and-mortar construction, modular homes offer superior quality control, faster build times (8-12 weeks vs 12-18 months), less waste, and consistent premium finishes.',
  },
  {
    question: 'How long does the entire process take from consultation to move-in?',
    answer: 'Our standard timeline is 12 weeks from design approval to key handover. This includes 2-3 weeks for design, 4-5 weeks for manufacturing, and 2-3 weeks for site preparation and assembly. Custom or larger homes may take 14-16 weeks.',
  },
  {
    question: 'What warranty do you provide?',
    answer: 'We provide a comprehensive 25-year structural warranty covering the frame, walls, roof, and all structural components. Additionally, we offer a 10-year warranty on electrical and plumbing systems, and a 5-year warranty on fixtures and finishes.',
  },
  {
    question: 'Can I customize the design of my modular home?',
    answer: 'Absolutely. Every Javea Home is customizable. You can modify layouts, choose from our curated material palette, add or remove rooms, and personalize finishes. Our architects work closely with you to ensure your home reflects your unique style and needs.',
  },
  {
    question: 'What are the financing options available?',
    answer: 'We partner with leading banks to offer home loans at competitive rates. EMI options start from ₹23,500/month depending on the model. We also offer a flexible payment schedule tied to project milestones — 30% booking, 40% at manufacturing, 30% at handover.',
  },
  {
    question: 'Do modular homes hold their value and are they durable?',
    answer: 'Yes. Javea Homes are built to exceed IS standards for structural integrity. Our homes use galvanized steel frames rated for 100+ years, and the modular construction method actually results in stronger joints than traditional building. Property values appreciate at the same or better rates as conventional homes.',
  },
];

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <main className="bg-midnight min-h-screen">
      <Navbar />

      <section className="pt-40 pb-20 px-6">
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h1 className="text-5xl md:text-6xl font-serif font-light">
              Frequently <span className="text-gold">Asked</span>
            </h1>
            <p className="mt-4 text-white/60">
              Everything you need to know about Javea Home and modular construction.
            </p>
          </motion.div>

          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.08 }}
                className="bg-surface border border-surface-border rounded-2xl overflow-hidden"
              >
                <button
                  onClick={() => setOpenIndex(openIndex === i ? null : i)}
                  className="w-full flex items-center justify-between p-6 text-left"
                >
                  <span className="text-white font-medium pr-4">{faq.question}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-gold flex-shrink-0 transition-transform duration-300 ${
                      openIndex === i ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    openIndex === i ? 'max-h-96 pb-6' : 'max-h-0'
                  }`}
                >
                  <p className="px-6 text-sm text-white/60 leading-relaxed">{faq.answer}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

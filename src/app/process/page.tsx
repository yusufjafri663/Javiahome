'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { processSteps } from '@/data/models';
import { ArrowRight, Clock, CheckCircle } from 'lucide-react';

const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } };

export default function ProcessPage() {
  return (
    <main className="bg-dark-900 min-h-screen">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-20 section-padding">
        <div className="max-w-7xl mx-auto">
          <motion.div initial="hidden" animate="visible" variants={fadeUp} transition={{ duration: 0.8 }}>
            <span className="text-luxury-gold text-sm uppercase tracking-widest">Our Process</span>
            <h1 className="heading-lg text-white mt-4">
              From Vision to <span className="text-gradient">Reality</span>
            </h1>
            <p className="text-xl text-white/60 mt-6 max-w-2xl">
              Our streamlined 8-step process ensures your dream home is delivered with precision, on time, and on budget.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 section-padding">
        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Vertical Line */}
            <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-luxury-gold/50 via-luxury-gold/20 to-transparent hidden md:block" />

            <div className="space-y-12">
              {processSteps.map((step, index) => (
                <motion.div
                  key={step.step}
                  className="relative flex gap-8"
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={fadeUp}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  {/* Step Number */}
                  <div className="hidden md:flex flex-shrink-0 w-16 h-16 rounded-full bg-dark-800 border-2 border-luxury-gold/30 items-center justify-center z-10">
                    <span className="text-luxury-gold font-display text-lg">{step.step}</span>
                  </div>

                  {/* Content */}
                  <div className="luxury-card flex-1">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <span className="md:hidden text-luxury-gold font-mono text-sm">Step {step.step}</span>
                        <h3 className="text-xl font-display text-white">{step.title}</h3>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-white/50 bg-white/5 px-3 py-1 rounded-full">
                        <Clock className="w-3.5 h-3.5" />
                        {step.duration}
                      </div>
                    </div>
                    <p className="text-white/70">{step.description}</p>

                    {/* Icon */}
                    <div className="mt-4 flex items-center gap-2">
                      <span className="text-2xl">{step.icon}</span>
                      <CheckCircle className="w-5 h-5 text-green-500/50" />
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Summary */}
      <section className="py-24 section-padding bg-dark-800/50">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            <div className="luxury-card text-center">
              <p className="text-3xl font-display text-luxury-gold">4-18</p>
              <p className="text-white/60 mt-2">Weeks Total Timeline</p>
            </div>
            <div className="luxury-card text-center">
              <p className="text-3xl font-display text-luxury-gold">200+</p>
              <p className="text-white/60 mt-2">Quality Checkpoints</p>
            </div>
            <div className="luxury-card text-center">
              <p className="text-3xl font-display text-luxury-gold">100%</p>
              <p className="text-white/60 mt-2">Transparent Tracking</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 section-padding">
        <div className="max-w-4xl mx-auto text-center luxury-card !p-12">
          <h2 className="text-2xl font-display text-white mb-4">Ready to Start Your Journey?</h2>
          <p className="text-white/60 mb-8">Begin with a free consultation. Your dream home is just 8 steps away.</p>
          <Link href="/consultation" className="luxury-button">
            Book Free Consultation <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  );
}

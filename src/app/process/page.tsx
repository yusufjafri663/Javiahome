'use client';

import { motion } from 'framer-motion';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { processSteps } from '@/data/models';

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
};

const stagger = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
};

export default function ProcessPage() {
  return (
    <main className="bg-luxury-midnight min-h-screen">
      <Navbar />

      <section className="pt-32 pb-20 section-padding">
        <div className="max-w-7xl mx-auto">
          <motion.div initial="hidden" animate="visible" variants={fadeUp} className="text-center mb-20">
            <span className="text-luxury-gold text-sm uppercase tracking-[0.3em]">Our Process</span>
            <h1 className="heading-xl text-white mt-4 mb-6">
              From Dream To
              <br />
              <span className="text-gradient">Doorstep</span>
            </h1>
            <p className="text-white/60 text-lg max-w-3xl mx-auto">
              Our streamlined 8-step process transforms your vision into a precision-engineered 
              home in as little as 4 weeks. Here&apos;s how we do it.
            </p>
          </motion.div>

          {/* Process Steps */}
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="relative">
            {/* Timeline Line */}
            <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-luxury-gold/50 via-luxury-gold/20 to-transparent" />
            
            <div className="space-y-12 lg:space-y-24">
              {processSteps.map((step, i) => (
                <motion.div key={step.step} variants={fadeUp} className={`flex flex-col lg:flex-row items-center gap-8 ${i % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
                  <div className={`flex-1 ${i % 2 === 1 ? 'lg:text-left' : 'lg:text-right'}`}>
                    <div className={`luxury-card inline-block max-w-lg ${i % 2 === 1 ? '' : 'lg:ml-auto'}`}>
                      <div className="text-4xl mb-4">{step.icon}</div>
                      <div className="text-luxury-gold/50 text-xs uppercase tracking-wider mb-2">
                        Step {step.step}
                      </div>
                      <h3 className="text-2xl font-display text-white mb-3">{step.title}</h3>
                      <p className="text-white/50 leading-relaxed">{step.description}</p>
                      <div className="mt-4 inline-flex items-center gap-2 px-3 py-1.5 bg-luxury-gold/10 border border-luxury-gold/20 rounded-full">
                        <span className="text-luxury-gold text-xs font-medium">{step.duration}</span>
                      </div>
                    </div>
                  </div>

                  {/* Center Circle */}
                  <div className="hidden lg:flex w-12 h-12 rounded-full bg-luxury-gold/20 border-2 border-luxury-gold items-center justify-center flex-shrink-0 z-10">
                    <span className="text-luxury-gold font-bold text-sm">{step.step}</span>
                  </div>

                  <div className="flex-1" />
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* CTA */}
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="text-center mt-20">
            <h2 className="text-3xl font-display text-white mb-4">Ready To Start Your Journey?</h2>
            <p className="text-white/50 mb-8">Book a free consultation and let&apos;s discuss your dream home.</p>
            <Link href="/consultation" className="luxury-button inline-flex items-center gap-2">
              Book Free Consultation <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

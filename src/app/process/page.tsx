'use client';

import { motion } from 'framer-motion';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

const steps = [
  { num: '01', emoji: '💬', title: 'Initial Consultation', desc: 'Meet with our design consultants to discuss your vision, preferences, budget, and timeline. We listen intently to understand your dream home.', duration: 'Day 1-3' },
  { num: '02', emoji: '📐', title: 'Custom Design', desc: 'Our architects create bespoke blueprints tailored to your lifestyle. Iterative revisions ensure every detail is perfect before manufacturing begins.', duration: 'Week 1-2' },
  { num: '03', emoji: '✅', title: 'Design Approval', desc: 'Review 3D renders, material selections, and final specifications. Once approved, your home enters our production queue.', duration: 'Week 2-3' },
  { num: '04', emoji: '🏗️', title: 'Site Preparation', desc: 'While your home is manufactured, our ground team prepares your site — foundation, utilities, and landscaping groundwork.', duration: 'Week 3-5' },
  { num: '05', emoji: '🏭', title: 'Factory Manufacturing', desc: 'Precision engineering in our state-of-the-art facility. Each module passes 47-point quality inspection before dispatch.', duration: 'Week 4-8' },
  { num: '06', emoji: '🚛', title: 'Module Transport', desc: 'Completed modules are carefully wrapped and transported to your site using specialized logistics designed for oversize loads.', duration: 'Week 8-9' },
  { num: '07', emoji: '🔧', title: 'On-Site Assembly', desc: 'Our expert installation team assembles and connects all modules, integrating plumbing, electrical, and HVAC systems seamlessly.', duration: 'Week 9-11' },
  { num: '08', emoji: '🎉', title: 'Handover & Warranty', desc: 'Final walkthrough, quality sign-off, and key handover. Your 25-year warranty begins. Welcome to your new Javea Home.', duration: 'Week 12' },
];

export default function ProcessPage() {
  return (
    <main className="bg-midnight min-h-screen">
      <Navbar />

      <section className="pt-40 pb-20 px-6">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-20"
          >
            <h1 className="text-5xl md:text-6xl font-serif font-light">
              Our <span className="text-gold">Process</span>
            </h1>
            <p className="mt-4 text-white/60 max-w-xl mx-auto">
              From initial consultation to key handover, your journey with Javea Home is seamless, transparent, and exciting.
            </p>
          </motion.div>

          {/* Timeline */}
          <div className="relative">
            {/* Center Line */}
            <div className="absolute left-1/2 top-0 bottom-0 w-px bg-surface-border hidden md:block" />

            <div className="space-y-16">
              {steps.map((step, i) => (
                <motion.div
                  key={step.num}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  className={`relative flex flex-col md:flex-row items-center gap-8 ${
                    i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  {/* Content */}
                  <div className={`flex-1 ${i % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                    <div className="bg-surface border border-surface-border rounded-2xl p-8">
                      <div className="text-3xl mb-3">{step.emoji}</div>
                      <span className="text-gold font-serif text-lg">{step.num}</span>
                      <h3 className="text-xl font-serif text-white mt-2 mb-3">{step.title}</h3>
                      <p className="text-sm text-white/60 leading-relaxed">{step.desc}</p>
                      <span className="inline-block mt-4 px-3 py-1 text-xs bg-gold/10 text-gold rounded-full border border-gold/20">
                        {step.duration}
                      </span>
                    </div>
                  </div>

                  {/* Center dot */}
                  <div className="hidden md:flex w-4 h-4 rounded-full bg-gold border-4 border-midnight z-10 flex-shrink-0" />

                  {/* Spacer */}
                  <div className="flex-1 hidden md:block" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

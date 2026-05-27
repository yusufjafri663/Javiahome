'use client';

import { motion } from 'framer-motion';
import { Recycle, Sun, Droplets, Wind, TreePine, Leaf } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

const impactNumbers = [
  { value: '90%', label: 'Less Construction Waste' },
  { value: '60%', label: 'Carbon Reduction' },
  { value: '40%', label: 'Energy Savings' },
  { value: '100%', label: 'Recyclable Materials' },
];

const features = [
  { icon: Recycle, title: 'Eco Materials', desc: 'All materials sourced from certified sustainable suppliers. Steel is recycled, wood is FSC-certified, and insulation is made from natural fibers.' },
  { icon: Sun, title: 'Solar Integration', desc: 'Every home comes solar-ready with optional integrated photovoltaic panels generating up to 8kW of clean energy.' },
  { icon: Droplets, title: 'Water Systems', desc: 'Advanced rainwater harvesting and greywater recycling systems reduce water consumption by up to 60%.' },
  { icon: Wind, title: 'Smart Ventilation', desc: 'Passive cooling design with cross-ventilation reduces the need for air conditioning by up to 45%.' },
  { icon: TreePine, title: 'Zero Waste Factory', desc: 'Our manufacturing facility operates on a zero-waste principle. 99.7% of all materials are used or recycled.' },
  { icon: Leaf, title: 'Net Zero Ready', desc: 'Our premium models achieve net-zero energy certification, producing as much energy as they consume annually.' },
];

export default function SustainabilityPage() {
  return (
    <main className="bg-midnight min-h-screen">
      <Navbar />

      <section className="pt-40 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-20"
          >
            <h1 className="text-5xl md:text-6xl font-serif font-light">
              Building <span className="text-gold">Sustainably</span>
            </h1>
            <p className="mt-4 text-white/60 max-w-xl mx-auto">
              Luxury without compromise. Our commitment to the environment is woven into every module we produce.
            </p>
          </motion.div>

          {/* Impact Numbers */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-24">
            {impactNumbers.map((item, i) => (
              <motion.div
                key={item.label}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="text-center p-8 bg-surface border border-surface-border rounded-2xl"
              >
                <div className="text-3xl md:text-4xl font-serif text-gold">{item.value}</div>
                <div className="mt-2 text-sm text-white/50">{item.label}</div>
              </motion.div>
            ))}
          </div>

          {/* Features Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((item, i) => (
              <motion.div
                key={item.title}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="bg-surface border border-surface-border rounded-2xl p-8 hover:border-gold/30 transition-all duration-500"
              >
                <div className="w-14 h-14 rounded-full bg-gold/10 border border-gold/20 flex items-center justify-center mb-6">
                  <item.icon className="w-6 h-6 text-gold" />
                </div>
                <h3 className="text-lg font-serif text-white mb-3">{item.title}</h3>
                <p className="text-sm text-white/60 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

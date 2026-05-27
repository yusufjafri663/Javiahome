'use client';
import { motion } from 'framer-motion';
import { Recycle, Sun, Droplets, Wind, Leaf, Zap } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const impactStats = [
  { val: '90%', label: 'Less Construction Waste' },
  { val: '60%', label: 'Lower Carbon Footprint' },
  { val: '45%', label: 'Energy Savings' },
  { val: '100%', label: 'Recyclable Materials' },
];

const features = [
  { icon: Recycle, title: 'Sustainable Materials', desc: 'We use recycled steel, FSC-certified timber, and low-VOC finishes throughout every build.' },
  { icon: Sun, title: 'Solar Integration', desc: 'Every model is solar-ready with optional rooftop panels generating up to 10kW of clean energy.' },
  { icon: Droplets, title: 'Water Conservation', desc: 'Rainwater harvesting systems and greywater recycling reduce water consumption by 40%.' },
  { icon: Wind, title: 'Natural Ventilation', desc: 'Passive cooling designs reduce air conditioning needs through strategic airflow engineering.' },
  { icon: Leaf, title: 'Zero Waste Factory', desc: 'Our manufacturing facility diverts 98% of waste from landfills through recycling and upcycling.' },
  { icon: Zap, title: 'Net Zero Ready', desc: 'All models can be configured for net-zero energy consumption with our premium green package.' },
];

export default function SustainabilityPage() {
  return (
    <div className="min-h-screen bg-[#080810] text-white">
      <Navbar />
      <section className="pt-32 pb-24">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
            <p className="text-[#C9A96E] text-sm uppercase tracking-[0.3em] mb-4">Sustainability</p>
            <h1 className="font-serif text-4xl md:text-5xl mb-4">Building Green, Living Clean</h1>
            <p className="text-white/50 max-w-2xl mx-auto">Every Javea Home is designed to minimize environmental impact while maximizing comfort and efficiency.</p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-24">
            {impactStats.map(s => (
              <motion.div key={s.label} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="glass rounded-2xl p-6 text-center">
                <p className="text-3xl font-serif text-[#C9A96E]">{s.val}</p>
                <p className="text-white/40 text-sm mt-2">{s.label}</p>
              </motion.div>
            ))}
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map(f => (
              <motion.div key={f.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="glass rounded-2xl p-6">
                <div className="w-12 h-12 rounded-xl bg-[#C9A96E]/10 flex items-center justify-center mb-4">
                  <f.icon className="w-5 h-5 text-[#C9A96E]" />
                </div>
                <h3 className="font-serif text-lg mb-2">{f.title}</h3>
                <p className="text-white/50 text-sm leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}

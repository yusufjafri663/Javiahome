'use client';

import { motion } from 'framer-motion';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { Leaf, Droplets, Sun, Wind, Recycle, TreePine } from 'lucide-react';

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
};

const stagger = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
};

export default function SustainabilityPage() {
  return (
    <main className="bg-luxury-midnight min-h-screen">
      <Navbar />

      <section className="pt-32 pb-20 section-padding">
        <div className="max-w-7xl mx-auto">
          <motion.div initial="hidden" animate="visible" variants={fadeUp} className="text-center mb-20">
            <span className="text-luxury-gold text-sm uppercase tracking-[0.3em]">Sustainability</span>
            <h1 className="heading-xl text-white mt-4 mb-6">
              Building Green,
              <br />
              <span className="text-gradient">Living Clean</span>
            </h1>
            <p className="text-white/60 text-lg max-w-3xl mx-auto">
              At Javea Home, sustainability isn&apos;t an afterthought — it&apos;s our foundation. 
              Every home we build reduces environmental impact while maximizing comfort.
            </p>
          </motion.div>

          {/* Impact Numbers */}
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20">
            {[
              { number: '90%', label: 'Less Construction Waste' },
              { number: '60%', label: 'Lower Carbon Footprint' },
              { number: '40%', label: 'Energy Savings' },
              { number: '100%', label: 'Recyclable Materials' },
            ].map((stat) => (
              <motion.div key={stat.label} variants={fadeUp} className="luxury-card text-center">
                <div className="text-3xl font-display text-luxury-gold mb-2">{stat.number}</div>
                <p className="text-white/50 text-sm">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>

          {/* Sustainability Features */}
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: Leaf, title: 'Eco-Friendly Materials', desc: 'Cross-laminated timber, recycled steel, and sustainable insulation sourced from certified green suppliers.' },
              { icon: Sun, title: 'Solar Integration', desc: 'Every home is solar-ready with options for full solar panels, reducing dependency on the grid.' },
              { icon: Droplets, title: 'Water Harvesting', desc: 'Built-in rainwater collection and greywater recycling systems for water self-sufficiency.' },
              { icon: Wind, title: 'Natural Ventilation', desc: 'Designed for optimal airflow with cross-ventilation, reducing AC dependency by 40%.' },
              { icon: Recycle, title: 'Zero-Waste Factory', desc: 'Our manufacturing facility targets zero waste with comprehensive recycling and upcycling programs.' },
              { icon: TreePine, title: 'Net-Zero Ready', desc: 'All homes are designed to achieve net-zero energy with proper solar and battery configuration.' },
            ].map((item) => (
              <motion.div key={item.title} variants={fadeUp} className="luxury-card">
                <item.icon className="w-8 h-8 text-luxury-gold mb-4" />
                <h3 className="text-white text-lg font-semibold mb-2">{item.title}</h3>
                <p className="text-white/50 text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { Leaf, Recycle, Droplets, Sun, Wind, TreePine, Zap, ArrowRight } from 'lucide-react';

const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } };

const ecoMetrics = [
  { value: '90%', label: 'Less Construction Waste', icon: Recycle },
  { value: '60%', label: 'Energy Savings', icon: Zap },
  { value: '40%', label: 'Water Conservation', icon: Droplets },
  { value: '70%', label: 'Faster Construction', icon: Wind },
];

const sustainabilityFeatures = [
  {
    icon: Sun,
    title: 'Solar Integration',
    description: 'Every home designed for optimal solar panel placement with built-in inverter space and battery storage.',
  },
  {
    icon: Droplets,
    title: 'Rainwater Harvesting',
    description: 'Integrated rainwater collection systems with filtration for garden and non-potable use.',
  },
  {
    icon: Recycle,
    title: 'Recycled Materials',
    description: '30% of building materials sourced from recycled steel, reclaimed wood, and eco-friendly composites.',
  },
  {
    icon: Wind,
    title: 'Natural Ventilation',
    description: 'Computational fluid dynamics ensures optimal air flow, reducing HVAC dependency by 40%.',
  },
  {
    icon: TreePine,
    title: 'Green Walls & Roofs',
    description: 'Living walls and green roof options that improve insulation and local biodiversity.',
  },
  {
    icon: Leaf,
    title: 'Zero Waste Factory',
    description: 'Our manufacturing facility recycles 99% of production waste. Target: zero waste to landfill by 2025.',
  },
];

export default function SustainabilityPage() {
  return (
    <main className="bg-dark-900 min-h-screen">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-20 section-padding">
        <div className="max-w-7xl mx-auto">
          <motion.div initial="hidden" animate="visible" variants={fadeUp} transition={{ duration: 0.8 }}>
            <span className="text-luxury-gold text-sm uppercase tracking-widest">Sustainability</span>
            <h1 className="heading-lg text-white mt-4">
              Building a <span className="text-gradient">Greener</span> Future
            </h1>
            <p className="text-xl text-white/60 mt-6 max-w-2xl">
              Luxury and sustainability aren&apos;t opposites — they&apos;re our promise. Every Javea home is designed to minimize environmental impact while maximizing comfort.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Eco Metrics */}
      <section className="py-24 section-padding bg-dark-800/50">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {ecoMetrics.map((metric, index) => (
              <motion.div
                key={metric.label}
                className="text-center"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <metric.icon className="w-10 h-10 text-luxury-gold mx-auto mb-4" />
                <p className="text-4xl font-display text-white">{metric.value}</p>
                <p className="text-sm text-white/50 mt-2">{metric.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24 section-padding">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            <h2 className="heading-md text-white">Eco Features in Every Home</h2>
            <p className="text-white/60 mt-4 max-w-xl mx-auto">
              Sustainability is built into our DNA, not bolted on as an afterthought.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {sustainabilityFeatures.map((feature, index) => (
              <motion.div
                key={feature.title}
                className="luxury-card"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="w-12 h-12 bg-luxury-gold/10 rounded-xl flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-luxury-gold" />
                </div>
                <h3 className="text-lg font-display text-white mb-2">{feature.title}</h3>
                <p className="text-white/60 text-sm">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Commitment */}
      <section className="py-24 section-padding bg-dark-800/50">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
            <TreePine className="w-12 h-12 text-luxury-gold mx-auto mb-6" />
            <h2 className="heading-md text-white mb-6">Our 2030 Commitment</h2>
            <div className="space-y-4 text-white/70 text-lg">
              <p>Zero waste to landfill from all manufacturing operations.</p>
              <p>100% renewable energy in our factories.</p>
              <p>Plant 10,000 trees for every 1,000 homes delivered.</p>
              <p>Carbon-negative operations by 2028.</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 section-padding">
        <div className="max-w-4xl mx-auto text-center luxury-card !p-12">
          <h2 className="text-2xl font-display text-white mb-4">Build Green, Live Luxuriously</h2>
          <p className="text-white/60 mb-8">Explore our eco-friendly homes that don&apos;t compromise on luxury.</p>
          <Link href="/models" className="luxury-button">
            Explore Eco Models <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  );
}

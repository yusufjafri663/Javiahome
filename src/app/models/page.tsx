'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Bed, Maximize, ArrowUpRight } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

const categories = ['All', 'Luxury', 'Family', 'Compact', 'Premium', 'Eco'];

const allModels = [
  { name: 'Aurora', slug: 'aurora', category: 'Luxury', tagline: 'Luxury Redefined', area: '2,400 sq ft', beds: 4, price: '₹85L', emoji: '🏛️' },
  { name: 'Zenith', slug: 'zenith', category: 'Premium', tagline: 'Peak Living', area: '3,200 sq ft', beds: 5, price: '₹1.2Cr', emoji: '✨' },
  { name: 'Nomad', slug: 'nomad', category: 'Compact', tagline: 'Compact Elegance', area: '800 sq ft', beds: 2, price: '₹32L', emoji: '🌿' },
  { name: 'Horizon', slug: 'horizon', category: 'Family', tagline: 'Family First', area: '1,800 sq ft', beds: 3, price: '₹62L', emoji: '🏠' },
  { name: 'Vertex', slug: 'vertex', category: 'Premium', tagline: 'Architectural Marvel', area: '2,800 sq ft', beds: 4, price: '₹95L', emoji: '💎' },
  { name: 'Terra', slug: 'terra', category: 'Eco', tagline: 'Earth Inspired', area: '1,200 sq ft', beds: 3, price: '₹48L', emoji: '🌍' },
];

export default function ModelsPage() {
  const [active, setActive] = useState('All');

  const filtered = active === 'All' ? allModels : allModels.filter(m => m.category === active);

  return (
    <main className="bg-midnight min-h-screen">
      <Navbar />

      <section className="pt-40 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h1 className="text-5xl md:text-6xl font-serif font-light">
              Our <span className="text-gold">Collection</span>
            </h1>
            <p className="mt-4 text-white/60 max-w-xl mx-auto">
              Discover the perfect home for your lifestyle. Each model is customizable to your vision.
            </p>
          </motion.div>

          {/* Filters */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-wrap justify-center gap-3 mb-16"
          >
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={`px-6 py-2.5 rounded-full text-sm transition-all duration-300 ${
                  active === cat
                    ? 'bg-gold text-midnight font-medium'
                    : 'bg-surface border border-surface-border text-white/60 hover:border-gold/30 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </motion.div>

          {/* Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((model, i) => (
              <motion.div
                key={model.slug}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="group bg-surface border border-surface-border rounded-2xl p-8 hover:border-gold/30 transition-all duration-500 hover:scale-[1.02]"
              >
                <div className="text-5xl mb-6">{model.emoji}</div>
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-2xl font-serif text-white">{model.name}</h3>
                    <p className="text-gold/80 text-sm mt-1">{model.tagline}</p>
                  </div>
                  <span className="px-3 py-1 text-xs bg-gold/10 text-gold rounded-full border border-gold/20">{model.category}</span>
                </div>
                <div className="mt-6 flex items-center gap-4 text-sm text-white/50">
                  <span className="flex items-center gap-1"><Maximize className="w-3.5 h-3.5" /> {model.area}</span>
                  <span className="flex items-center gap-1"><Bed className="w-3.5 h-3.5" /> {model.beds} Beds</span>
                </div>
                <div className="mt-6 flex items-center justify-between">
                  <span className="text-2xl font-serif text-gold">{model.price}</span>
                  <Link
                    href={`/models/${model.category.toLowerCase()}/${model.slug}`}
                    className="px-4 py-2 bg-gold/10 text-gold text-sm rounded-full border border-gold/20 hover:bg-gold hover:text-midnight transition-all duration-300 flex items-center gap-1"
                  >
                    View <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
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

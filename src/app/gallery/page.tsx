'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Image } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

const filters = ['All', 'Exteriors', 'Interiors', 'Process'];

const galleryItems = [
  { category: 'Exteriors', label: 'Aurora - Front View', height: 'h-72' },
  { category: 'Interiors', label: 'Modern Kitchen', height: 'h-56' },
  { category: 'Process', label: 'Factory Floor', height: 'h-64' },
  { category: 'Exteriors', label: 'Zenith - Garden', height: 'h-80' },
  { category: 'Interiors', label: 'Master Suite', height: 'h-56' },
  { category: 'Process', label: 'Module Assembly', height: 'h-72' },
  { category: 'Interiors', label: 'Living Room', height: 'h-64' },
  { category: 'Exteriors', label: 'Terra - Eco Design', height: 'h-56' },
  { category: 'Process', label: 'Site Installation', height: 'h-80' },
  { category: 'Interiors', label: 'Spa Bathroom', height: 'h-72' },
  { category: 'Exteriors', label: 'Horizon - Family', height: 'h-64' },
  { category: 'Process', label: 'Quality Check', height: 'h-56' },
];

export default function GalleryPage() {
  const [active, setActive] = useState('All');

  const filtered = active === 'All' ? galleryItems : galleryItems.filter(item => item.category === active);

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
              Our <span className="text-gold">Gallery</span>
            </h1>
            <p className="mt-4 text-white/60 max-w-xl mx-auto">
              Explore our portfolio of completed homes, interiors, and behind-the-scenes manufacturing.
            </p>
          </motion.div>

          {/* Filters */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setActive(f)}
                className={`px-6 py-2.5 rounded-full text-sm transition-all duration-300 ${
                  active === f
                    ? 'bg-gold text-midnight font-medium'
                    : 'bg-surface border border-surface-border text-white/60 hover:border-gold/30'
                }`}
              >
                {f}
              </button>
            ))}
          </div>

          {/* Masonry Grid */}
          <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
            {filtered.map((item, i) => (
              <motion.div
                key={`${item.label}-${i}`}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.05 }}
                className={`break-inside-avoid ${item.height} bg-surface border border-surface-border rounded-2xl flex flex-col items-center justify-center hover:border-gold/30 transition-all duration-500 group`}
              >
                <Image className="w-10 h-10 text-white/20 group-hover:text-gold/40 transition-colors" />
                <p className="mt-3 text-sm text-white/40 group-hover:text-white/70 transition-colors">{item.label}</p>
                <span className="mt-1 text-xs text-gold/50">{item.category}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

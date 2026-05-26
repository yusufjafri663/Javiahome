'use client';

import { motion } from 'framer-motion';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { useState } from 'react';

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
};

const stagger = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.08 } },
};

const galleryCategories = ['All', 'Exteriors', 'Interiors', 'Process', 'Aerials', 'Details'];

const galleryItems = Array.from({ length: 12 }, (_, i) => ({
  id: i + 1,
  category: galleryCategories[Math.floor(Math.random() * 5) + 1],
  title: `Project ${i + 1}`,
  aspect: i % 3 === 0 ? 'tall' : i % 4 === 0 ? 'wide' : 'square',
}));

export default function GalleryPage() {
  const [activeFilter, setActiveFilter] = useState('All');

  const filtered = activeFilter === 'All' 
    ? galleryItems 
    : galleryItems.filter(item => item.category === activeFilter);

  return (
    <main className="bg-luxury-midnight min-h-screen">
      <Navbar />

      <section className="pt-32 pb-20 section-padding">
        <div className="max-w-7xl mx-auto">
          <motion.div initial="hidden" animate="visible" variants={fadeUp} className="text-center mb-12">
            <span className="text-luxury-gold text-sm uppercase tracking-[0.3em]">Gallery</span>
            <h1 className="heading-lg text-white mt-4 mb-4">Our Work Speaks</h1>
            <p className="text-white/60">A visual showcase of craftsmanship and design excellence.</p>
          </motion.div>

          {/* Filters */}
          <motion.div initial="hidden" animate="visible" variants={fadeUp} className="flex flex-wrap justify-center gap-3 mb-12">
            {galleryCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`px-5 py-2 rounded-full text-sm transition-all ${
                  activeFilter === cat
                    ? 'bg-luxury-gold text-white'
                    : 'bg-white/5 text-white/60 hover:bg-white/10'
                }`}
              >
                {cat}
              </button>
            ))}
          </motion.div>

          {/* Gallery Grid */}
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="columns-1 md:columns-2 lg:columns-3 gap-4 space-y-4">
            {filtered.map((item) => (
              <motion.div
                key={item.id}
                variants={fadeUp}
                className="break-inside-avoid group cursor-pointer"
              >
                <div className={`relative rounded-2xl overflow-hidden bg-gradient-to-br from-dark-600 to-dark-800 border border-white/5 group-hover:border-luxury-gold/30 transition-all ${
                  item.aspect === 'tall' ? 'h-96' : item.aspect === 'wide' ? 'h-48' : 'h-64'
                }`}>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-white/10 text-6xl">📸</span>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-900/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                    <p className="text-white text-sm font-medium">{item.title}</p>
                    <p className="text-luxury-gold text-xs">{item.category}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

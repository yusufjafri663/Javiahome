'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { Filter, Image, X } from 'lucide-react';

const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } };

const categories = ['All', 'Exteriors', 'Interiors', 'Smart Tech', 'Factory', 'Process', 'Landscapes'];

const galleryItems = [
  { id: 1, title: 'Aurora Villa - Exterior', category: 'Exteriors', aspect: 'tall' },
  { id: 2, title: 'Zenith Smart Home - Living Room', category: 'Interiors', aspect: 'wide' },
  { id: 3, title: 'AI Climate Control Panel', category: 'Smart Tech', aspect: 'square' },
  { id: 4, title: 'Factory Assembly Line', category: 'Factory', aspect: 'wide' },
  { id: 5, title: 'Nomad Tiny Home - Kitchen', category: 'Interiors', aspect: 'tall' },
  { id: 6, title: 'Module Transportation', category: 'Process', aspect: 'wide' },
  { id: 7, title: 'Horizon Cabin - Terrace View', category: 'Landscapes', aspect: 'tall' },
  { id: 8, title: 'Terra Farmhouse - Veranda', category: 'Exteriors', aspect: 'square' },
  { id: 9, title: 'Smart Lighting System', category: 'Smart Tech', aspect: 'wide' },
  { id: 10, title: 'Quality Check Process', category: 'Factory', aspect: 'square' },
  { id: 11, title: 'Vertex Pod - Interior', category: 'Interiors', aspect: 'tall' },
  { id: 12, title: 'Site Installation', category: 'Process', aspect: 'wide' },
  { id: 13, title: 'Aurora Pool Area', category: 'Landscapes', aspect: 'wide' },
  { id: 14, title: 'CNC Cutting Station', category: 'Factory', aspect: 'square' },
  { id: 15, title: 'Zenith - Master Bedroom', category: 'Interiors', aspect: 'tall' },
  { id: 16, title: 'Solar Panel Array', category: 'Smart Tech', aspect: 'wide' },
];

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  const filtered = activeCategory === 'All'
    ? galleryItems
    : galleryItems.filter((item) => item.category === activeCategory);

  return (
    <main className="bg-dark-900 min-h-screen">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-12 section-padding">
        <div className="max-w-7xl mx-auto">
          <motion.div initial="hidden" animate="visible" variants={fadeUp} transition={{ duration: 0.8 }}>
            <span className="text-luxury-gold text-sm uppercase tracking-widest">Gallery</span>
            <h1 className="heading-lg text-white mt-4">
              Visual <span className="text-gradient">Portfolio</span>
            </h1>
            <p className="text-xl text-white/60 mt-4 max-w-2xl">
              Explore our homes, factory, and construction process through our curated gallery.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filters */}
      <section className="pb-8 section-padding">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-3 flex-wrap">
            <Filter className="w-5 h-5 text-white/40" />
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-sm transition-all ${
                  activeCategory === cat
                    ? 'bg-luxury-gold text-white'
                    : 'bg-white/5 border border-white/10 text-white/60 hover:border-luxury-gold/30'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Masonry Grid */}
      <section className="pb-24 section-padding">
        <div className="max-w-7xl mx-auto">
          <div className="columns-1 md:columns-2 lg:columns-3 gap-4 space-y-4">
            {filtered.map((item, index) => (
              <motion.div
                key={item.id}
                className="break-inside-avoid cursor-pointer group"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                onClick={() => setSelectedImage(item.id)}
              >
                <div
                  className={`relative bg-gradient-to-br from-dark-600 to-dark-700 rounded-xl border border-white/10 overflow-hidden group-hover:border-luxury-gold/30 transition-all ${
                    item.aspect === 'tall' ? 'h-80' : item.aspect === 'wide' ? 'h-52' : 'h-64'
                  }`}
                >
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Image className="w-12 h-12 text-white/10" />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform">
                    <p className="text-white text-sm font-medium">{item.title}</p>
                    <p className="text-white/50 text-xs">{item.category}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {selectedImage && (
        <div className="fixed inset-0 z-50 bg-dark-900/95 backdrop-blur-xl flex items-center justify-center p-8">
          <button
            onClick={() => setSelectedImage(null)}
            className="absolute top-6 right-6 p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
          >
            <X className="w-6 h-6 text-white" />
          </button>
          <div className="max-w-4xl w-full aspect-[16/10] bg-gradient-to-br from-dark-600 to-dark-700 rounded-2xl border border-white/10 flex items-center justify-center">
            <div className="text-center">
              <Image className="w-16 h-16 text-white/20 mx-auto mb-4" />
              <p className="text-white/60">
                {galleryItems.find((i) => i.id === selectedImage)?.title}
              </p>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </main>
  );
}

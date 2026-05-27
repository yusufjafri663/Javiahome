'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const categories = ['All', 'Villas', 'Interiors', 'Factory', 'Process', 'Landscapes'];

const images = [
  { id: 1, cat: 'Villas', h: 'h-64', label: 'Villa Moderna – Exterior' },
  { id: 2, cat: 'Interiors', h: 'h-80', label: 'Open Plan Living Room' },
  { id: 3, cat: 'Factory', h: 'h-56', label: 'CNC Precision Cutting' },
  { id: 4, cat: 'Process', h: 'h-72', label: 'Module Assembly Line' },
  { id: 5, cat: 'Villas', h: 'h-80', label: 'Grand Estate – Night View' },
  { id: 6, cat: 'Landscapes', h: 'h-64', label: 'Forest Cabin Setting' },
  { id: 7, cat: 'Interiors', h: 'h-56', label: 'Minimalist Kitchen' },
  { id: 8, cat: 'Factory', h: 'h-72', label: 'Quality Control Check' },
  { id: 9, cat: 'Villas', h: 'h-64', label: 'Smart Compact – Garden' },
  { id: 10, cat: 'Process', h: 'h-80', label: 'Crane Lifting Module' },
  { id: 11, cat: 'Landscapes', h: 'h-56', label: 'Hilltop Retreat' },
  { id: 12, cat: 'Interiors', h: 'h-72', label: 'Luxury Master Bedroom' },
];

export default function GalleryPage() {
  const [active, setActive] = useState('All');
  const filtered = active === 'All' ? images : images.filter(i => i.cat === active);

  return (
    <div className="min-h-screen bg-[#080810] text-white">
      <Navbar />
      <section className="pt-32 pb-24">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
            <p className="text-[#C9A96E] text-sm uppercase tracking-[0.3em] mb-4">Gallery</p>
            <h1 className="font-serif text-4xl md:text-5xl">Our Work Speaks</h1>
          </motion.div>

          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map(cat => (
              <button key={cat} onClick={() => setActive(cat)} className={`px-5 py-2.5 rounded-full text-sm transition-all ${active === cat ? 'bg-[#C9A96E] text-black font-medium' : 'bg-white/5 text-white/60 hover:bg-white/10'}`}>
                {cat}
              </button>
            ))}
          </div>

          <div className="columns-2 md:columns-3 gap-4 space-y-4">
            {filtered.map(img => (
              <motion.div key={img.id} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className={`${img.h} glass rounded-2xl break-inside-avoid flex items-end p-4 relative overflow-hidden group`}>
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <div className="relative z-10">
                  <p className="text-white text-sm font-medium">{img.label}</p>
                  <p className="text-white/40 text-xs">{img.cat}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}

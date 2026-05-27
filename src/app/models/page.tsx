'use client';
import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Bed, Maximize } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const categories = ['All', 'Villas', 'Smart', 'Tiny', 'Cabins', 'Pods'];

const models = [
  { emoji: '🏡', name: 'Villa Moderna', tagline: 'Contemporary luxury redefined', area: '3200 sq ft', beds: '4 BHK', price: '₹85L', category: 'Villas', slug: 'villa-moderna', catSlug: 'villas' },
  { emoji: '🏠', name: 'Smart Compact', tagline: 'Intelligent small living', area: '1200 sq ft', beds: '2 BHK', price: '₹38L', category: 'Smart', slug: 'smart-compact', catSlug: 'smart' },
  { emoji: '🛖', name: 'Tiny Zen', tagline: 'Minimalist perfection', area: '600 sq ft', beds: '1 BHK', price: '₹22L', category: 'Tiny', slug: 'tiny-zen', catSlug: 'tiny' },
  { emoji: '🌲', name: 'Forest Cabin', tagline: 'Wilderness retreat', area: '900 sq ft', beds: '2 BHK', price: '₹32L', category: 'Cabins', slug: 'forest-cabin', catSlug: 'cabins' },
  { emoji: '⚡', name: 'Urban Pod', tagline: 'Future of city living', area: '450 sq ft', beds: 'Studio', price: '₹18L', category: 'Pods', slug: 'urban-pod', catSlug: 'pods' },
  { emoji: '🏛️', name: 'Grand Estate', tagline: 'Palatial modular living', area: '5000 sq ft', beds: '5 BHK', price: '₹1.8Cr', category: 'Villas', slug: 'grand-estate', catSlug: 'villas' },
];

export default function ModelsPage() {
  const [active, setActive] = useState('All');
  const filtered = active === 'All' ? models : models.filter(m => m.category === active);

  return (
    <div className="min-h-screen bg-[#080810] text-white">
      <Navbar />
      <section className="pt-32 pb-24">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
            <p className="text-[#C9A96E] text-sm uppercase tracking-[0.3em] mb-4">Our Models</p>
            <h1 className="font-serif text-4xl md:text-5xl">Find Your Perfect Home</h1>
          </motion.div>

          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map(cat => (
              <button key={cat} onClick={() => setActive(cat)} className={`px-5 py-2.5 rounded-full text-sm transition-all ${active === cat ? 'bg-[#C9A96E] text-black font-medium' : 'bg-white/5 text-white/60 hover:bg-white/10'}`}>
                {cat}
              </button>
            ))}
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map(m => (
              <Link key={m.slug} href={`/models/${m.catSlug}/${m.slug}`}>
                <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="glass glass-hover rounded-2xl p-6 border border-transparent hover:border-[#C9A96E]/30 transition-all">
                  <div className="text-4xl mb-4">{m.emoji}</div>
                  <h3 className="font-serif text-xl text-white mb-1">{m.name}</h3>
                  <p className="text-white/40 text-sm mb-4">{m.tagline}</p>
                  <div className="flex items-center gap-4 text-xs text-white/50 mb-4">
                    <span className="flex items-center gap-1"><Maximize className="w-3 h-3" />{m.area}</span>
                    <span className="flex items-center gap-1"><Bed className="w-3 h-3" />{m.beds}</span>
                  </div>
                  <p className="text-[#C9A96E] font-serif text-lg">{m.price}</p>
                </motion.div>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}

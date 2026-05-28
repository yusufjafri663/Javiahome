'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Bed, Bath, Maximize } from 'lucide-react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const categories = ['All', 'Villas', 'Smart', 'Tiny', 'Cabins', 'Pods'];

const allModels = [
  { name: 'VILLA SERENA', category: 'Villas', area: '180m²', beds: 3, baths: 2, price: '€285,000', slug: 'villa-serena' },
  { name: 'CASA NOVA', category: 'Villas', area: '240m²', beds: 4, baths: 3, price: '€380,000', slug: 'casa-nova' },
  { name: 'SMART LOFT', category: 'Smart', area: '120m²', beds: 2, baths: 2, price: '€210,000', slug: 'smart-loft' },
  { name: 'MICRO POD', category: 'Pods', area: '45m²', beds: 1, baths: 1, price: '€89,000', slug: 'micro-pod' },
  { name: 'FOREST CABIN', category: 'Cabins', area: '75m²', beds: 2, baths: 1, price: '€145,000', slug: 'forest-cabin' },
  { name: 'TINY ESCAPE', category: 'Tiny', area: '32m²', beds: 1, baths: 1, price: '€68,000', slug: 'tiny-escape' },
];

export default function ModelsPage() {
  const [active, setActive] = useState('All');
  const filtered = active === 'All' ? allModels : allModels.filter(m => m.category === active);

  return (
    <>
      <Navbar />
      <main className="pt-[72px]">
        <section className="py-24 bg-canvas">
          <div className="max-w-7xl mx-auto px-6">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
              <p className="mono-label mb-4">Collection</p>
              <h1 className="display-text text-[48px] md:text-[80px] text-ink">MODEL CATALOG</h1>
            </motion.div>

            <div className="flex flex-wrap gap-3 mt-12">
              {categories.map((cat) => (
                <button key={cat} onClick={() => setActive(cat)} className={active === cat ? 'btn-primary' : 'btn-ghost'}>
                  {cat}
                </button>
              ))}
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
              {filtered.map((m, i) => (
                <motion.div key={m.slug} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.05 }}>
                  <Link href={`/models/${m.category.toLowerCase()}/${m.slug}`} className="card-light p-8 block hover:scale-[1.01] transition-transform">
                    <p className="mono-label mb-2">{m.category}</p>
                    <h3 className="display-text text-[28px] text-ink mb-4">{m.name}</h3>
                    <div className="flex items-center gap-4 text-ash text-[13px] mb-6">
                      <span className="flex items-center gap-1"><Maximize size={14} /> {m.area}</span>
                      <span className="flex items-center gap-1"><Bed size={14} /> {m.beds}</span>
                      <span className="flex items-center gap-1"><Bath size={14} /> {m.baths}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-ink text-[18px] font-medium">{m.price}</span>
                      <ArrowRight size={18} className="text-ink" />
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

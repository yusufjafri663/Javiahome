'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const tabs = ['All', 'Exterior', 'Interior', 'Factory', 'Process'];

const items = [
  { id: 1, category: 'Exterior', aspect: 'aspect-[4/3]' },
  { id: 2, category: 'Interior', aspect: 'aspect-square' },
  { id: 3, category: 'Factory', aspect: 'aspect-[4/3]' },
  { id: 4, category: 'Exterior', aspect: 'aspect-[3/4]' },
  { id: 5, category: 'Interior', aspect: 'aspect-[4/3]' },
  { id: 6, category: 'Process', aspect: 'aspect-square' },
  { id: 7, category: 'Factory', aspect: 'aspect-[4/3]' },
  { id: 8, category: 'Exterior', aspect: 'aspect-square' },
  { id: 9, category: 'Process', aspect: 'aspect-[3/4]' },
];

export default function GalleryPage() {
  const [active, setActive] = useState('All');
  const filtered = active === 'All' ? items : items.filter(it => it.category === active);

  return (
    <>
      <Navbar />
      <main className="pt-[72px]">
        <section className="py-24 bg-canvas">
          <div className="max-w-7xl mx-auto px-6">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
              <p className="mono-label mb-4">Visual Portfolio</p>
              <h1 className="display-text text-[48px] md:text-[80px] text-ink">GALLERY</h1>
            </motion.div>

            <div className="flex flex-wrap gap-3 mt-12">
              {tabs.map((tab) => (
                <button key={tab} onClick={() => setActive(tab)} className={active === tab ? 'btn-primary' : 'btn-ghost'}>
                  {tab}
                </button>
              ))}
            </div>

            <div className="columns-1 md:columns-2 lg:columns-3 gap-6 mt-12">
              {filtered.map((item, i) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.05 }}
                  className={`bg-smoke rounded-card mb-6 ${item.aspect} flex items-center justify-center break-inside-avoid`}
                >
                  <span className="mono-label text-fog">{item.category}</span>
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

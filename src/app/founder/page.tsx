'use client';
import { motion } from 'framer-motion';
import { Target, Globe, Users } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const visionStats = [
  { value: '1000+', label: 'Homes by 2030' },
  { value: '15', label: 'Countries Target' },
  { value: '€500M', label: 'Revenue Goal' },
  { value: '0', label: 'Carbon Footprint Goal' },
];

export default function FounderPage() {
  return (
    <>
      <Navbar />
      <main className="pt-[72px]">
        <section className="py-24 bg-canvas">
          <div className="max-w-7xl mx-auto px-6">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
              <p className="mono-label mb-4">Leadership</p>
              <h1 className="display-text text-[48px] md:text-[80px] text-ink">THE FOUNDER</h1>
            </motion.div>
          </div>
        </section>

        <section className="py-24 bg-paper">
          <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-start gap-16">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="shrink-0">
              <div className="w-[180px] h-[180px] rounded-full bg-ink flex items-center justify-center">
                <span className="display-text text-[72px] text-paper">Y</span>
              </div>
              <h2 className="display-text text-[36px] text-ink mt-6">YUSUF</h2>
              <p className="mono-label mt-1">Founder & CEO</p>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.1 }} className="flex-1">
              <p className="text-ash text-[16px] leading-[1.6] mb-6">
                With a background spanning architecture, technology, and sustainable development, Yusuf founded Javea Home with a singular vision: to make precision-engineered housing accessible to everyone.
              </p>
              <p className="text-ash text-[16px] leading-[1.6] mb-6">
                After witnessing the inefficiencies of traditional construction across three continents, he assembled a world-class team of engineers, architects, and manufacturing experts to reimagine how homes are built.
              </p>
              <p className="text-ash text-[16px] leading-[1.6]">
                His approach combines automotive manufacturing principles with biophilic design philosophy — creating homes that are both technically perfect and deeply human in their livability.
              </p>
            </motion.div>
          </div>
        </section>

        <section className="py-24 bg-canvas">
          <div className="max-w-7xl mx-auto px-6">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="bg-accent rounded-card p-10 md:p-16">
              <p className="mono-label mb-4 text-ink">Founder&apos;s Note</p>
              <p className="text-ink text-[20px] md:text-[24px] leading-[1.4] font-medium max-w-[700px]">
                &ldquo;We are not disrupting construction — we are replacing it with something fundamentally better. A home should be as precisely engineered as an aircraft, yet feel as warm as a grandmother&apos;s kitchen.&rdquo;
              </p>
            </motion.div>
          </div>
        </section>

        <section className="py-24 bg-paper">
          <div className="max-w-7xl mx-auto px-6">
            <p className="mono-label mb-4">Vision 2030</p>
            <h2 className="display-text text-[48px] md:text-[64px] text-ink mb-16">WHERE WE ARE HEADING</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {visionStats.map((s, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.1 }} className="text-center">
                  <p className="display-text text-[48px] text-ink">{s.value}</p>
                  <p className="mono-label mt-2">{s.label}</p>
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

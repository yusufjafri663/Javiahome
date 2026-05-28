'use client';
import { motion } from 'framer-motion';
import { Recycle, Droplets, Sun, Wind, Leaf, Zap } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const impactStats = [
  { value: '60%', label: 'Less Waste vs Traditional' },
  { value: '45%', label: 'Energy Savings' },
  { value: '90%', label: 'Materials Recyclable' },
  { value: '0', label: 'Net Carbon Target' },
];

const features = [
  { icon: Recycle, title: 'Zero Waste Manufacturing', desc: 'Our factory processes recycle 95% of production waste back into usable materials.' },
  { icon: Droplets, title: 'Water Conservation', desc: 'Integrated rainwater harvesting and greywater recycling systems in every home.' },
  { icon: Sun, title: 'Solar Integration', desc: 'Every model comes solar-ready with optional full solar panel installation included.' },
  { icon: Wind, title: 'Passive Design', desc: 'Cross-ventilation and thermal mass principles reduce mechanical cooling needs by 70%.' },
  { icon: Leaf, title: 'Sustainable Materials', desc: 'FSC-certified timber, recycled steel, and low-VOC finishes throughout.' },
  { icon: Zap, title: 'Energy Performance', desc: 'All homes achieve A+ energy ratings with triple glazing and superior insulation.' },
];

export default function SustainabilityPage() {
  return (
    <>
      <Navbar />
      <main className="pt-[72px]">
        <section className="py-24 bg-canvas">
          <div className="max-w-7xl mx-auto px-6">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
              <p className="mono-label mb-4">Environmental Impact</p>
              <h1 className="display-text text-[48px] md:text-[80px] text-ink">SUSTAINABILITY</h1>
            </motion.div>
          </div>
        </section>

        <section className="py-24 bg-canvas">
          <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-6">
            {impactStats.map((s, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.1 }} className="bg-accent rounded-card p-8 text-center">
                <p className="display-text text-[48px] text-ink">{s.value}</p>
                <p className="mono-label mt-2 text-ink">{s.label}</p>
              </motion.div>
            ))}
          </div>
        </section>

        <section className="py-24 bg-paper">
          <div className="max-w-7xl mx-auto px-6">
            <h2 className="display-text text-[36px] md:text-[56px] text-ink mb-12">HOW WE BUILD RESPONSIBLY</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {features.map((f, i) => {
                const Icon = f.icon;
                return (
                  <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.05 }} className="card-light p-8">
                    <Icon size={28} className="text-ink mb-4" />
                    <h3 className="text-ink text-[18px] font-medium mb-2">{f.title}</h3>
                    <p className="text-ash text-[14px] leading-[1.5]">{f.desc}</p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

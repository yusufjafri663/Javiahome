'use client';
import { motion } from 'framer-motion';
import { Shield, Award, Leaf } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const values = [
  { icon: Shield, title: 'Mission', desc: 'To democratize high-quality housing through advanced modular manufacturing, making precision-engineered homes accessible to all.' },
  { icon: Award, title: 'Vision', desc: 'A world where every home is sustainably built, technologically advanced, and delivered with radical transparency.' },
  { icon: Leaf, title: 'Values', desc: 'Sustainability first. Client obsession. Engineering excellence. Radical transparency in every interaction.' },
];

const stats = [
  { value: '2019', label: 'Founded' },
  { value: '85+', label: 'Team Members' },
  { value: '6', label: 'Countries' },
  { value: '200+', label: 'Homes Built' },
];

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="pt-[72px]">
        <section className="py-24 bg-canvas">
          <div className="max-w-7xl mx-auto px-6">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
              <p className="mono-label mb-4">Our Story</p>
              <h1 className="display-text text-[48px] md:text-[80px] text-ink">ABOUT JAVEA HOME</h1>
            </motion.div>
          </div>
        </section>

        <section className="py-24 bg-paper">
          <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
              <p className="text-ash text-[16px] leading-[1.6]">
                Javea Home was born from a simple observation: traditional construction is broken. It is slow, wasteful, unpredictable, and excludes millions from quality housing. We set out to fix that with technology.
              </p>
              <p className="text-ash text-[16px] leading-[1.6] mt-6">
                Our factory-first approach brings automotive-grade precision to home building. Every joint is measured to the millimeter. Every material is sustainably sourced. Every home is delivered on time.
              </p>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.1 }}>
              <p className="text-ash text-[16px] leading-[1.6]">
                Founded in 2019 in Jávea, Spain, we have grown from a two-person startup to an 85-member team spanning six countries. Our vertical integration — from design to delivery — ensures quality at every stage.
              </p>
              <p className="text-ash text-[16px] leading-[1.6] mt-6">
                We are not just building homes. We are building the future of living. Intelligent, sustainable, and accessible to everyone who deserves a quality dwelling.
              </p>
            </motion.div>
          </div>
        </section>

        <section className="py-24 bg-canvas">
          <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-6">
            {values.map((v, i) => {
              const Icon = v.icon;
              return (
                <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.1 }} className="card-light p-8">
                  <Icon size={28} className="text-ink mb-4" />
                  <h3 className="text-ink text-[18px] font-medium mb-3">{v.title}</h3>
                  <p className="text-ash text-[14px] leading-[1.5]">{v.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </section>

        <section className="py-24 bg-paper">
          <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((s, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.1 }} className="text-center">
                <p className="display-text text-[56px] text-ink">{s.value}</p>
                <p className="mono-label mt-2">{s.label}</p>
              </motion.div>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

'use client';
import { motion } from 'framer-motion';
import { Target, Heart, Layers } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const cards = [
  { icon: Target, title: 'Mission', text: 'To democratize luxury living through innovative modular construction that is sustainable, affordable, and delivered with uncompromising quality.' },
  { icon: Heart, title: 'Vision', text: 'A world where every family lives in a home that enhances their wellbeing, respects the planet, and stands as a testament to human ingenuity.' },
  { icon: Layers, title: 'Values', text: 'Precision engineering, environmental stewardship, client-centric design, and relentless innovation drive every decision we make.' },
];

const stats = [
  { val: '200+', label: 'Homes Delivered' },
  { val: '8', label: 'States Covered' },
  { val: '25yr', label: 'Warranty' },
  { val: '350+', label: 'Happy Families' },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#080810] text-white">
      <Navbar />
      <section className="pt-32 pb-24">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="max-w-3xl">
            <p className="text-[#C9A96E] text-sm uppercase tracking-[0.3em] mb-4">About Us</p>
            <h1 className="font-serif text-4xl md:text-6xl mb-8">Building Tomorrow&apos;s Homes Today</h1>
            <p className="text-white/60 text-lg leading-relaxed mb-6">
              Javea Home was born from a simple conviction: families deserve luxury homes that don&apos;t take years to build or cost the earth—literally. We combine cutting-edge factory precision with timeless design philosophy to deliver homes that are faster, greener, and built to outlast conventional construction.
            </p>
            <p className="text-white/60 text-lg leading-relaxed">
              Founded by Yusuf, a visionary who saw the inefficiency of traditional construction and dared to reimagine it from scratch, Javea Home has grown into India&apos;s premier modular home brand, trusted by families across 8 states.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-24 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-6">
            {cards.map(c => (
              <motion.div key={c.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="glass rounded-2xl p-6">
                <div className="w-12 h-12 rounded-xl bg-[#C9A96E]/10 flex items-center justify-center mb-4">
                  <c.icon className="w-5 h-5 text-[#C9A96E]" />
                </div>
                <h3 className="font-serif text-xl mb-3">{c.title}</h3>
                <p className="text-white/50 text-sm leading-relaxed">{c.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map(s => (
              <motion.div key={s.label} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center">
                <p className="text-4xl font-serif text-[#C9A96E]">{s.val}</p>
                <p className="text-white/40 text-sm mt-2">{s.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}

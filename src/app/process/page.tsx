'use client';
import { motion } from 'framer-motion';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const steps = [
  { num: '01', emoji: '📞', title: 'Discovery Call', desc: 'A 30-minute consultation to understand your vision, lifestyle, budget, and timeline.', duration: '1 Day' },
  { num: '02', emoji: '📐', title: 'Design & Planning', desc: 'Our architects create custom 3D designs with unlimited revisions until you are thrilled.', duration: '2-3 Weeks' },
  { num: '03', emoji: '📋', title: 'Approvals & Permits', desc: 'We handle all regulatory paperwork, soil testing, and local authority approvals.', duration: '2-4 Weeks' },
  { num: '04', emoji: '🏗️', title: 'Site Preparation', desc: 'Foundation work and utility connections are prepared at your plot location.', duration: '1-2 Weeks' },
  { num: '05', emoji: '🏭', title: 'Factory Manufacturing', desc: 'Precision-controlled factory production of all modular components with QC checks.', duration: '4-6 Weeks' },
  { num: '06', emoji: '🚛', title: 'Transportation', desc: 'Careful logistics planning to transport modules safely to your site.', duration: '2-3 Days' },
  { num: '07', emoji: '🔧', title: 'On-Site Assembly', desc: 'Expert crane and assembly team installs modules and completes connections.', duration: '1-2 Weeks' },
  { num: '08', emoji: '🎉', title: 'Handover & Warranty', desc: 'Final inspection, deep cleaning, and handover with a 25-year structural warranty.', duration: '1 Day' },
];

export default function ProcessPage() {
  return (
    <div className="min-h-screen bg-[#080810] text-white">
      <Navbar />
      <section className="pt-32 pb-24">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
            <p className="text-[#C9A96E] text-sm uppercase tracking-[0.3em] mb-4">Our Process</p>
            <h1 className="font-serif text-4xl md:text-5xl mb-4">8 Steps to Your Dream Home</h1>
            <p className="text-white/50 max-w-2xl mx-auto">From initial consultation to handing you the keys, our streamlined process delivers certainty at every stage.</p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6">
            {steps.map(s => (
              <motion.div key={s.num} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="glass rounded-2xl p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <span className="text-3xl">{s.emoji}</span>
                    <span className="text-[#C9A96E] font-serif text-sm">Step {s.num}</span>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-[#C9A96E]/10 text-[#C9A96E] text-xs">{s.duration}</span>
                </div>
                <h3 className="font-serif text-xl mb-2">{s.title}</h3>
                <p className="text-white/50 text-sm leading-relaxed">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}

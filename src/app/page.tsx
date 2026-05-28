'use client';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowDown } from 'lucide-react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const models = [
  { name: 'VILLA SERENA', specs: '3 Bed • 2 Bath • 180m²', price: '€285,000', timeline: '12 Weeks' },
  { name: 'CASA NOVA', specs: '4 Bed • 3 Bath • 240m²', price: '€380,000', timeline: '14 Weeks' },
  { name: 'MICRO POD', specs: '1 Bed • 1 Bath • 45m²', price: '€89,000', timeline: '6 Weeks' },
];

const stats = [
  { value: '200+', label: 'Homes Delivered' },
  { value: '12', label: 'Week Average Build' },
  { value: '25', label: 'Year Warranty' },
  { value: '98%', label: 'Client Satisfaction' },
];

const steps = [
  { num: '01', title: 'Design Consultation', desc: 'Personalized session to define your vision, needs, and budget.' },
  { num: '02', title: 'Architecture & Planning', desc: 'Custom blueprints with full regulatory compliance handled.' },
  { num: '03', title: 'Factory Production', desc: 'Precision manufacturing in controlled environment for quality.' },
  { num: '04', title: 'Site Assembly', desc: 'Rapid on-site assembly with minimal environmental disruption.' },
];

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        {/* HERO */}
        <section className="min-h-screen flex flex-col justify-center bg-canvas pt-[72px]">
          <div className="max-w-7xl mx-auto px-6 py-20">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
              <p className="mono-label mb-6">Modular Architecture Studio</p>
              <h1 className="display-text text-[56px] md:text-[96px] lg:text-[130px] text-ink max-w-[900px]">
                PRECISION ENGINEERED MODULAR HOMES
              </h1>
              <p className="text-ash text-[16px] leading-[1.25] tracking-[-0.42px] mt-8 max-w-[520px]">
                Enterprise-grade construction meets sustainable design. Factory-built, site-assembled, delivered in weeks not months.
              </p>
              <div className="flex gap-4 mt-10">
                <Link href="/consultation" className="btn-primary">Book Consultation <ArrowRight size={14} /></Link>
                <Link href="/models" className="btn-ghost">Explore Models <ArrowDown size={14} /></Link>
              </div>
            </motion.div>
          </div>
        </section>

        {/* MODELS */}
        <section className="py-24 bg-canvas">
          <div className="max-w-7xl mx-auto px-6">
            <p className="mono-label mb-4">Our Collection</p>
            <h2 className="display-text text-[48px] md:text-[80px] text-ink mb-16">BUILT FOR MODERN LIVING</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {models.map((m, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.1 }} className="card-dark p-8 flex flex-col justify-between min-h-[320px]">
                  <div>
                    <p className="mono-label text-fog mb-2">{m.timeline}</p>
                    <h3 className="display-text text-[32px] text-paper mb-3">{m.name}</h3>
                    <p className="text-fog text-[14px]">{m.specs}</p>
                  </div>
                  <div className="flex items-center justify-between mt-8">
                    <span className="text-paper text-[20px] font-medium">{m.price}</span>
                    <ArrowRight size={18} className="text-paper" />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* NUMBERS */}
        <section className="py-24 bg-paper">
          <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((s, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.1 }} className="text-center">
                <p className="display-text text-[56px] md:text-[72px] text-ink">{s.value}</p>
                <p className="mono-label mt-2">{s.label}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* PROCESS */}
        <section className="py-24 bg-canvas">
          <div className="max-w-7xl mx-auto px-6">
            <p className="mono-label mb-4">How It Works</p>
            <h2 className="display-text text-[48px] md:text-[80px] text-ink mb-16">FROM VISION TO HOME</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {steps.map((step, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.1 }} className="card-light p-8">
                  <span className="display-text text-[48px] text-ink/10">{step.num}</span>
                  <h3 className="text-ink text-[18px] font-medium mt-4 mb-2">{step.title}</h3>
                  <p className="text-ash text-[14px] leading-[1.5]">{step.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-ink py-24">
          <div className="max-w-7xl mx-auto px-6 text-center">
            <h2 className="display-text text-[48px] md:text-[80px] text-paper mb-8">SCHEDULE A CONSULTATION</h2>
            <p className="text-fog text-[16px] mb-10 max-w-[480px] mx-auto">Begin your journey to a precision-engineered home. Book a free consultation with our team.</p>
            <Link href="/consultation" className="btn-primary bg-paper text-ink hover:opacity-85">
              Get Started <ArrowRight size={14} />
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

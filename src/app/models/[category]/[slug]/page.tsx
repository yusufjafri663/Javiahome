'use client';
import { useParams } from 'next/navigation';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Bed, Bath, Maximize, Clock, Shield } from 'lucide-react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const allModels = [
  { slug: 'villa-serena', name: 'VILLA SERENA', category: 'Villas', area: '180m²', beds: 3, baths: 2, price: 285000, timeline: '12 Weeks', warranty: '25 Years', desc: 'A spacious villa designed for Mediterranean living. Open floor plan with indoor-outdoor flow, premium finishes, and smart home integration throughout.', features: ['Solar panels included', 'Smart home system', 'Triple-glazed windows', 'Underfloor heating', 'EV charging point', 'Rainwater harvesting'] },
  { slug: 'casa-nova', name: 'CASA NOVA', category: 'Villas', area: '240m²', beds: 4, baths: 3, price: 380000, timeline: '14 Weeks', warranty: '25 Years', desc: 'Our flagship model. Expansive living areas, premium materials, and a full suite of smart home technologies for the discerning homeowner.', features: ['Premium oak flooring', 'Designer kitchen', 'Home cinema room', 'Infinity pool ready', 'Full automation', 'Guest suite'] },
  { slug: 'smart-loft', name: 'SMART LOFT', category: 'Smart', area: '120m²', beds: 2, baths: 2, price: 210000, timeline: '10 Weeks', warranty: '25 Years', desc: 'Urban-inspired design with maximum technology integration. Perfect for the modern professional who values space efficiency and connectivity.', features: ['Voice control system', 'Automated blinds', 'Air quality monitor', 'Energy dashboard', 'Wireless charging surfaces', 'Modular furniture included'] },
  { slug: 'micro-pod', name: 'MICRO POD', category: 'Pods', area: '45m²', beds: 1, baths: 1, price: 89000, timeline: '6 Weeks', warranty: '25 Years', desc: 'Compact luxury for minimalists. Every square meter optimized for comfort and function without compromise on quality.', features: ['Murphy bed system', 'Compact kitchen', 'Skylights', 'Storage walls', 'Solar ready', 'Off-grid option'] },
  { slug: 'forest-cabin', name: 'FOREST CABIN', category: 'Cabins', area: '75m²', beds: 2, baths: 1, price: 145000, timeline: '8 Weeks', warranty: '25 Years', desc: 'A retreat that blends into natural surroundings. Cedar-clad exterior with panoramic windows connecting you to nature.', features: ['Cedar cladding', 'Wood-burning stove', 'Floor-to-ceiling glass', 'Timber deck', 'Wildlife-friendly design', 'Off-grid capable'] },
  { slug: 'tiny-escape', name: 'TINY ESCAPE', category: 'Tiny', area: '32m²', beds: 1, baths: 1, price: 68000, timeline: '4 Weeks', warranty: '25 Years', desc: 'Maximum living in minimum space. Transportable, self-sufficient, and beautifully crafted for those who choose freedom over footprint.', features: ['Towable design', 'Composting toilet', 'Solar powered', 'Loft bedroom', 'Fold-out deck', 'Water tank'] },
];

export default function ModelDetailPage() {
  const params = useParams();
  const model = allModels.find(m => m.slug === params.slug) || allModels[0];
  const [emi, setEmi] = useState(20);
  const monthlyPayment = Math.round(model.price * (1 + 0.04 * (emi / 12)) / emi);

  const specs = [
    { icon: Maximize, label: 'Area', value: model.area },
    { icon: Bed, label: 'Bedrooms', value: String(model.beds) },
    { icon: Bath, label: 'Bathrooms', value: String(model.baths) },
    { icon: Clock, label: 'Timeline', value: model.timeline },
    { icon: Shield, label: 'Warranty', value: model.warranty },
  ];

  return (
    <>
      <Navbar />
      <main className="pt-[72px]">
        <section className="py-24 bg-canvas">
          <div className="max-w-7xl mx-auto px-6">
            <Link href="/models" className="inline-flex items-center gap-2 text-ash text-[14px] mb-8 hover:text-ink transition-colors">
              <ArrowLeft size={16} /> Back to Models
            </Link>
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
              <p className="mono-label mb-2">{model.category}</p>
              <h1 className="display-text text-[48px] md:text-[80px] text-ink">{model.name}</h1>
            </motion.div>

            <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mt-12">
              {specs.map((s, i) => {
                const Icon = s.icon;
                return (
                  <div key={i} className="bg-paper rounded-btn p-4 text-center">
                    <Icon size={20} className="mx-auto text-ash mb-2" />
                    <p className="mono-label text-[11px]">{s.label}</p>
                    <p className="text-ink text-[16px] font-medium mt-1">{s.value}</p>
                  </div>
                );
              })}
            </div>

            <div className="grid md:grid-cols-2 gap-12 mt-16">
              <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
                <h2 className="text-ink text-[20px] font-medium mb-4">Description</h2>
                <p className="text-ash text-[16px] leading-[1.6]">{model.desc}</p>
                <h3 className="text-ink text-[18px] font-medium mt-8 mb-4">Features</h3>
                <ul className="space-y-2">
                  {model.features.map((f, i) => (
                    <li key={i} className="text-ash text-[14px] flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-accent" /> {f}
                    </li>
                  ))}
                </ul>
              </motion.div>

              <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.1 }}>
                <div className="card-light p-8">
                  <p className="mono-label mb-2">Starting From</p>
                  <p className="display-text text-[40px] text-ink">€{model.price.toLocaleString()}</p>
                  <div className="mt-8">
                    <label className="mono-label block mb-3">EMI Calculator — {emi} months</label>
                    <input type="range" min={12} max={120} value={emi} onChange={(e) => setEmi(Number(e.target.value))} className="w-full" />
                    <p className="text-ink text-[24px] font-medium mt-4">€{monthlyPayment.toLocaleString()}<span className="text-ash text-[14px]">/month</span></p>
                  </div>
                  <Link href="/consultation" className="btn-primary w-full justify-center mt-8">
                    Book Consultation
                  </Link>
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

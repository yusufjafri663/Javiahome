'use client';
import { useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowLeft, Bed, Bath, Maximize, Zap, CheckCircle } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const allModels = [
  { slug: 'villa-moderna', category: 'villas', emoji: '🏡', name: 'Villa Moderna', tagline: 'Contemporary luxury redefined', area: '3200', beds: 4, baths: 4, price: 8500000, desc: 'The Villa Moderna is our flagship luxury model, combining open-plan living with modular precision. Soaring ceilings, floor-to-ceiling glass, and smart home integration create a living experience that rivals any bespoke build.', features: ['Smart Home Automation', 'Solar Panel Ready', 'Double-height Living Room', 'Italian Kitchen Fittings', 'Heated Flooring', 'EV Charging Point'] },
  { slug: 'smart-compact', category: 'smart', emoji: '🏠', name: 'Smart Compact', tagline: 'Intelligent small living', area: '1200', beds: 2, baths: 2, price: 3800000, desc: 'The Smart Compact proves that intelligent design can deliver luxury in a smaller footprint. Every square foot is optimized with multi-functional furniture zones and full smart home integration.', features: ['Voice-Controlled Lighting', 'Space-Saving Furniture Zones', 'Smart Climate Control', 'Modular Storage Systems', 'Rainwater Harvesting', 'Energy Monitoring'] },
  { slug: 'tiny-zen', category: 'tiny', emoji: '🛖', name: 'Tiny Zen', tagline: 'Minimalist perfection', area: '600', beds: 1, baths: 1, price: 2200000, desc: 'The Tiny Zen is for those who believe less is more. A beautifully crafted micro-home that maximizes light, air, and livability in a compact footprint.', features: ['Japanese-Inspired Design', 'Natural Ventilation', 'Bamboo Flooring', 'Composting Toilet Option', 'Off-Grid Capable', 'Loft Bedroom'] },
  { slug: 'forest-cabin', category: 'cabins', emoji: '🌲', name: 'Forest Cabin', tagline: 'Wilderness retreat', area: '900', beds: 2, baths: 1, price: 3200000, desc: 'Designed for nature lovers, the Forest Cabin blends seamlessly into wooded settings with its natural timber cladding and panoramic windows.', features: ['Timber Frame Construction', 'Wraparound Deck', 'Wood Stove Ready', 'Panoramic Windows', 'Wildlife-Friendly Design', 'Natural Insulation'] },
  { slug: 'urban-pod', category: 'pods', emoji: '⚡', name: 'Urban Pod', tagline: 'Future of city living', area: '450', beds: 1, baths: 1, price: 1800000, desc: 'The Urban Pod is a revolutionary micro-living concept designed for city dwellers who want premium quality in a compact, efficient space.', features: ['Modular Expandability', 'Rooftop Garden Ready', 'Fast Assembly (5 days)', 'Stackable Design', 'Solar Powered', 'Smart Lock System'] },
  { slug: 'grand-estate', category: 'villas', emoji: '🏛️', name: 'Grand Estate', tagline: 'Palatial modular living', area: '5000', beds: 5, baths: 6, price: 18000000, desc: 'The Grand Estate is our ultimate expression of modular luxury. A sprawling residence with separate wings, entertainment areas, and premium finishes throughout.', features: ['Private Pool Integration', 'Home Theater Room', 'Wine Cellar', 'Staff Quarters', 'Landscaped Courtyard', 'Premium Stone Finishes'] },
];

export default function ModelDetailPage() {
  const params = useParams();
  const [months, setMonths] = useState(120);
  const model = allModels.find(m => m.slug === params.slug && m.category === params.category);

  if (!model) {
    return (
      <div className="min-h-screen bg-[#080810] text-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="font-serif text-3xl mb-4">Model Not Found</h1>
          <Link href="/models" className="text-[#C9A96E] hover:underline">← Back to Models</Link>
        </div>
      </div>
    );
  }

  const emi = Math.round(model.price / months);

  return (
    <div className="min-h-screen bg-[#080810] text-white">
      <Navbar />
      <section className="pt-32 pb-24">
        <div className="max-w-7xl mx-auto px-6">
          <Link href="/models" className="inline-flex items-center gap-2 text-white/50 hover:text-white text-sm mb-8 transition-colors">
            <ArrowLeft className="w-4 h-4" /> Back to Models
          </Link>

          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <div className="text-6xl mb-4">{model.emoji}</div>
            <h1 className="font-serif text-4xl md:text-5xl mb-2">{model.name}</h1>
            <p className="text-white/50 text-lg">{model.tagline}</p>
          </motion.div>

          <div className="grid sm:grid-cols-4 gap-4 mt-10">
            {[
              { icon: Maximize, label: 'Area', val: `${model.area} sq ft` },
              { icon: Bed, label: 'Bedrooms', val: `${model.beds}` },
              { icon: Bath, label: 'Bathrooms', val: `${model.baths}` },
              { icon: Zap, label: 'Build Time', val: '12-16 weeks' },
            ].map(s => (
              <div key={s.label} className="glass rounded-xl p-4 text-center">
                <s.icon className="w-5 h-5 text-[#C9A96E] mx-auto mb-2" />
                <p className="text-white/40 text-xs">{s.label}</p>
                <p className="text-white font-medium">{s.val}</p>
              </div>
            ))}
          </div>

          <div className="grid lg:grid-cols-2 gap-12 mt-16">
            <div>
              <h2 className="font-serif text-2xl mb-4">About This Model</h2>
              <p className="text-white/60 leading-relaxed mb-8">{model.desc}</p>
              <h3 className="font-serif text-xl mb-4">Key Features</h3>
              <div className="space-y-3">
                {model.features.map(f => (
                  <div key={f} className="flex items-center gap-3">
                    <CheckCircle className="w-4 h-4 text-[#C9A96E] shrink-0" />
                    <span className="text-white/70 text-sm">{f}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div className="glass rounded-2xl p-8">
                <h3 className="font-serif text-2xl mb-2">Pricing</h3>
                <p className="text-[#C9A96E] font-serif text-4xl mb-6">₹{(model.price / 100000).toFixed(0)}L</p>
                <div className="border-t border-white/5 pt-6">
                  <p className="text-white/40 text-sm mb-3">EMI Calculator</p>
                  <label className="text-white/60 text-sm">Tenure: {months} months</label>
                  <input type="range" min={60} max={240} step={12} value={months} onChange={e => setMonths(Number(e.target.value))} className="w-full mt-2 accent-[#C9A96E]" />
                  <div className="flex justify-between text-xs text-white/40 mt-1">
                    <span>5 yrs</span><span>20 yrs</span>
                  </div>
                  <div className="mt-4 glass rounded-xl p-4 text-center">
                    <p className="text-white/40 text-xs">Estimated EMI</p>
                    <p className="text-[#C9A96E] font-serif text-2xl">₹{emi.toLocaleString('en-IN')}/mo</p>
                  </div>
                </div>
                <div className="flex gap-3 mt-6">
                  <Link href="/consultation" className="btn-gold flex-1 justify-center">Book Consultation</Link>
                  <Link href="/contact" className="btn-outline flex-1 justify-center">Contact Us</Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}

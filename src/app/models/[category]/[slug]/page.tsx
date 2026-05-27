'use client';

import { useParams } from 'next/navigation';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Bed, Bath, Maximize, Zap, Shield, Leaf, CheckCircle, ArrowRight, ArrowLeft } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

const modelsData: Record<string, {
  name: string; tagline: string; category: string; area: string; beds: number; baths: number;
  price: string; emi: string; description: string; features: string[];
}> = {
  aurora: {
    name: 'Aurora', tagline: 'Luxury Redefined', category: 'Luxury', area: '2,400 sq ft', beds: 4, baths: 3,
    price: '₹85,00,000', emi: '₹62,500/mo',
    description: 'The Aurora represents the pinnacle of modular luxury. Expansive living spaces flow seamlessly into private retreats, all wrapped in premium finishes and smart home technology. Every detail is considered, from the Italian marble countertops to the automated climate control.',
    features: ['Smart Home Integration', 'Italian Marble Flooring', 'Solar Panel Ready', 'EV Charging Point', 'Rainwater Harvesting', 'Home Theater Room', 'Walk-in Closets', 'Designer Kitchen'],
  },
  zenith: {
    name: 'Zenith', tagline: 'Peak Living', category: 'Premium', area: '3,200 sq ft', beds: 5, baths: 4,
    price: '₹1,20,00,000', emi: '₹88,000/mo',
    description: 'The Zenith is our flagship residence, designed for those who accept nothing but the absolute best. With sprawling interiors, a private office suite, and resort-style amenities, this is not just a home — it is a lifestyle statement.',
    features: ['Private Office Suite', 'Infinity Pool Ready', 'Smart Glass Windows', 'Biometric Security', 'Wine Cellar', 'Rooftop Garden', 'Guest Suite', 'Gym Space'],
  },
  nomad: {
    name: 'Nomad', tagline: 'Compact Elegance', category: 'Compact', area: '800 sq ft', beds: 2, baths: 1,
    price: '₹32,00,000', emi: '₹23,500/mo',
    description: 'The Nomad proves that luxury has no size constraint. Perfect for young professionals or weekend retreats, this compact masterpiece maximizes every square foot with clever design and premium materials.',
    features: ['Space-Saving Design', 'Murphy Bed System', 'Compact Kitchen', 'Solar Ready', 'Fast Assembly', 'Relocatable', 'Eco Materials', 'Minimalist Design'],
  },
  horizon: {
    name: 'Horizon', tagline: 'Family First', category: 'Family', area: '1,800 sq ft', beds: 3, baths: 2,
    price: '₹62,00,000', emi: '₹45,500/mo',
    description: 'Designed with families at its heart, the Horizon balances open social spaces with private retreats for every family member. Safe, smart, and sustainably built for growing families.',
    features: ['Child-Safe Design', 'Open Plan Living', 'Study Nook', 'Garden Access', 'Smart Storage', 'Energy Efficient', 'Modular Expansion', 'Safety Sensors'],
  },
  vertex: {
    name: 'Vertex', tagline: 'Architectural Marvel', category: 'Premium', area: '2,800 sq ft', beds: 4, baths: 3,
    price: '₹95,00,000', emi: '₹69,800/mo',
    description: 'The Vertex is where architecture meets art. Bold geometric lines, double-height ceilings, and floor-to-ceiling glass create a living sculpture that is as functional as it is beautiful.',
    features: ['Double-Height Ceiling', 'Floor-to-Ceiling Glass', 'Geometric Design', 'Heated Flooring', 'Automated Blinds', 'Sound System', 'Spa Bathroom', 'Chef Kitchen'],
  },
  terra: {
    name: 'Terra', tagline: 'Earth Inspired', category: 'Eco', area: '1,200 sq ft', beds: 3, baths: 2,
    price: '₹48,00,000', emi: '₹35,200/mo',
    description: 'The Terra is our most sustainable model, built entirely from recycled and renewable materials. Living walls, passive cooling, and solar integration make this home as gentle on the earth as it is beautiful.',
    features: ['100% Recycled Materials', 'Living Green Wall', 'Passive Cooling', 'Solar Powered', 'Composting System', 'Natural Ventilation', 'Bamboo Flooring', 'Net Zero Ready'],
  },
};

export default function ModelDetailPage() {
  const params = useParams();
  const slug = params?.slug as string;
  const model = modelsData[slug];

  if (!model) {
    return (
      <main className="bg-midnight min-h-screen">
        <Navbar />
        <div className="pt-40 text-center">
          <h1 className="text-3xl font-serif text-white">Model not found</h1>
          <Link href="/models" className="mt-4 text-gold inline-block">Back to Models</Link>
        </div>
        <Footer />
      </main>
    );
  }

  return (
    <main className="bg-midnight min-h-screen">
      <Navbar />

      {/* Hero */}
      <section className="pt-40 pb-20 px-6">
        <div className="max-w-5xl mx-auto">
          <Link href="/models" className="inline-flex items-center gap-2 text-white/50 hover:text-gold transition-colors mb-8">
            <ArrowLeft className="w-4 h-4" /> Back to Models
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="px-3 py-1 text-xs bg-gold/10 text-gold rounded-full border border-gold/20">{model.category}</span>
            <h1 className="mt-4 text-5xl md:text-7xl font-serif font-light text-white">{model.name}</h1>
            <p className="mt-2 text-xl text-gold">{model.tagline}</p>
          </motion.div>

          {/* Specs Bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-10 flex flex-wrap gap-6 p-6 bg-surface border border-surface-border rounded-2xl"
          >
            <div className="flex items-center gap-2 text-white/70">
              <Maximize className="w-5 h-5 text-gold" />
              <span>{model.area}</span>
            </div>
            <div className="flex items-center gap-2 text-white/70">
              <Bed className="w-5 h-5 text-gold" />
              <span>{model.beds} Bedrooms</span>
            </div>
            <div className="flex items-center gap-2 text-white/70">
              <Bath className="w-5 h-5 text-gold" />
              <span>{model.baths} Bathrooms</span>
            </div>
            <div className="flex items-center gap-2 text-white/70">
              <Zap className="w-5 h-5 text-gold" />
              <span>Smart Home Ready</span>
            </div>
            <div className="flex items-center gap-2 text-white/70">
              <Shield className="w-5 h-5 text-gold" />
              <span>25yr Warranty</span>
            </div>
            <div className="flex items-center gap-2 text-white/70">
              <Leaf className="w-5 h-5 text-gold" />
              <span>Eco Certified</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Description + Features */}
      <section className="py-20 px-6">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl font-serif text-white mb-6">About This Model</h2>
            <p className="text-white/70 leading-relaxed">{model.description}</p>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h2 className="text-3xl font-serif text-white mb-6">Features</h2>
            <ul className="space-y-3">
              {model.features.map((f) => (
                <li key={f} className="flex items-center gap-3 text-white/70">
                  <CheckCircle className="w-4 h-4 text-gold flex-shrink-0" />
                  {f}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </section>

      {/* Pricing Card */}
      <section className="py-20 px-6 bg-midnight-light">
        <div className="max-w-lg mx-auto">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="bg-surface border border-gold/20 rounded-3xl p-10 text-center"
          >
            <h3 className="text-2xl font-serif text-white mb-2">Pricing</h3>
            <div className="text-4xl font-serif text-gold mt-4">{model.price}</div>
            <p className="text-white/50 mt-2">Starting from</p>
            <div className="mt-4 p-4 bg-gold/5 rounded-xl border border-gold/10">
              <p className="text-sm text-white/60">EMI starting at</p>
              <p className="text-xl font-serif text-gold">{model.emi}</p>
            </div>
            <div className="mt-8 space-y-3">
              <Link
                href="/consultation"
                className="w-full block px-8 py-4 bg-gold text-midnight font-medium rounded-full hover:bg-gold-light transition-all duration-300"
              >
                Book Consultation
              </Link>
              <Link
                href="/contact"
                className="w-full block px-8 py-4 border border-surface-border text-white rounded-full hover:border-gold/50 transition-all duration-300"
              >
                Request Details
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

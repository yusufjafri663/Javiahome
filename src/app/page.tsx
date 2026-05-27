'use client';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Clock, Shield, Leaf, Award, Star } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const models = [
  { emoji: '🏡', name: 'Villa Moderna', tagline: 'Contemporary luxury redefined', area: '3200 sq ft', beds: '4 BHK', price: '₹85L', category: 'villas', slug: 'villa-moderna' },
  { emoji: '🏠', name: 'Smart Compact', tagline: 'Intelligent small living', area: '1200 sq ft', beds: '2 BHK', price: '₹38L', category: 'smart', slug: 'smart-compact' },
  { emoji: '🛖', name: 'Tiny Zen', tagline: 'Minimalist perfection', area: '600 sq ft', beds: '1 BHK', price: '₹22L', category: 'tiny', slug: 'tiny-zen' },
  { emoji: '🌲', name: 'Forest Cabin', tagline: 'Wilderness retreat', area: '900 sq ft', beds: '2 BHK', price: '₹32L', category: 'cabins', slug: 'forest-cabin' },
  { emoji: '⚡', name: 'Urban Pod', tagline: 'Future of city living', area: '450 sq ft', beds: 'Studio', price: '₹18L', category: 'pods', slug: 'urban-pod' },
  { emoji: '🏛️', name: 'Grand Estate', tagline: 'Palatial modular living', area: '5000 sq ft', beds: '5 BHK', price: '₹1.8Cr', category: 'villas', slug: 'grand-estate' },
];

const benefits = [
  { icon: Clock, title: '60% Faster', desc: 'Factory precision means faster delivery than traditional construction' },
  { icon: Shield, title: '25yr Warranty', desc: 'Industry-leading structural warranty for complete peace of mind' },
  { icon: Leaf, title: '90% Less Waste', desc: 'Sustainable manufacturing with minimal environmental impact' },
  { icon: Award, title: 'Premium Quality', desc: 'ISO-certified processes ensure consistent excellence' },
];

const steps = [
  { num: '01', title: 'Discovery Call', desc: 'We understand your vision, lifestyle needs, and budget' },
  { num: '02', title: 'Design Phase', desc: 'Custom 3D designs with unlimited revisions' },
  { num: '03', title: 'Factory Build', desc: 'Precision manufacturing in our state-of-the-art facility' },
  { num: '04', title: 'Installation', desc: 'On-site assembly and finishing in record time' },
];

const testimonials = [
  { name: 'Rahul Mehta', location: 'Mumbai', quote: 'Javea Home delivered our dream villa in just 14 weeks. The quality is outstanding and the process was seamless.', stars: 5 },
  { name: 'Priya Sharma', location: 'Bangalore', quote: 'The smart home integration and sustainable materials exceeded our expectations. Truly a next-gen living experience.', stars: 5 },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#080810] text-white">
      <Navbar />

      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(201,169,110,0.08)_0%,_transparent_70%)]" />
        <div className="relative text-center max-w-5xl mx-auto px-6 pt-24">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <p className="text-[#C9A96E] text-sm uppercase tracking-[0.3em] mb-6">Precision-Engineered Modular Homes</p>
            <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl mb-6">
              <span className="block">Redefining</span>
              <span className="gradient-text">Modern Living</span>
            </h1>
            <p className="text-white/60 text-lg md:text-xl max-w-2xl mx-auto mb-10">Luxury homes delivered in weeks, not years. Sustainable, smart, and built to last generations.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/consultation" className="btn-gold">Book Consultation <ArrowRight className="w-4 h-4" /></Link>
              <Link href="/models" className="btn-outline">Explore Models</Link>
            </div>
          </motion.div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-24">
            {[{ val: '200+', label: 'Homes Delivered' }, { val: '14', label: 'Week Avg Build' }, { val: '25yr', label: 'Warranty' }, { val: '98%', label: 'Client Satisfaction' }].map(s => (
              <div key={s.label} className="text-center">
                <p className="text-3xl md:text-4xl font-serif text-[#C9A96E]">{s.val}</p>
                <p className="text-white/40 text-sm mt-1">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Models */}
      <section className="py-32">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
            <p className="text-[#C9A96E] text-sm uppercase tracking-[0.3em] mb-4">Our Collection</p>
            <h2 className="font-serif text-4xl md:text-5xl">Crafted for Every Lifestyle</h2>
          </motion.div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {models.map(m => (
              <Link key={m.slug} href={`/models/${m.category}/${m.slug}`}>
                <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="glass glass-hover rounded-2xl p-6 border border-transparent hover:border-[#C9A96E]/30 transition-all group">
                  <div className="text-4xl mb-4">{m.emoji}</div>
                  <h3 className="font-serif text-xl text-white mb-1">{m.name}</h3>
                  <p className="text-white/40 text-sm mb-4">{m.tagline}</p>
                  <div className="flex items-center gap-4 text-xs text-white/50 mb-4">
                    <span>{m.area}</span><span>•</span><span>{m.beds}</span>
                  </div>
                  <p className="text-[#C9A96E] font-serif text-lg">{m.price}</p>
                </motion.div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-32 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
            <h2 className="font-serif text-4xl md:text-5xl">The Javea Advantage</h2>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map(b => (
              <motion.div key={b.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="glass rounded-2xl p-6 text-center">
                <div className="w-14 h-14 rounded-xl bg-[#C9A96E]/10 flex items-center justify-center mx-auto mb-4">
                  <b.icon className="w-6 h-6 text-[#C9A96E]" />
                </div>
                <h3 className="font-serif text-lg mb-2">{b.title}</h3>
                <p className="text-white/40 text-sm">{b.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-32 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
            <p className="text-[#C9A96E] text-sm uppercase tracking-[0.3em] mb-4">Our Process</p>
            <h2 className="font-serif text-4xl md:text-5xl">From Vision to Reality</h2>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map(s => (
              <motion.div key={s.num} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="glass rounded-2xl p-6">
                <span className="text-[#C9A96E] font-serif text-2xl">{s.num}</span>
                <h3 className="font-serif text-lg mt-3 mb-2">{s.title}</h3>
                <p className="text-white/40 text-sm">{s.desc}</p>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link href="/process" className="text-[#C9A96E] text-sm hover:underline inline-flex items-center gap-2">See Full Process <ArrowRight className="w-4 h-4" /></Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-32 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
            <h2 className="font-serif text-4xl md:text-5xl">Client Stories</h2>
          </motion.div>
          <div className="grid md:grid-cols-2 gap-6">
            {testimonials.map(t => (
              <motion.div key={t.name} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="glass rounded-2xl p-8">
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: t.stars }).map((_, i) => <Star key={i} className="w-4 h-4 fill-[#C9A96E] text-[#C9A96E]" />)}
                </div>
                <p className="text-white/70 text-lg mb-6 italic">&ldquo;{t.quote}&rdquo;</p>
                <p className="text-white font-medium">{t.name}</p>
                <p className="text-white/40 text-sm">{t.location}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-32 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="font-serif text-4xl md:text-5xl mb-6">Ready to Build?</h2>
            <p className="text-white/60 max-w-xl mx-auto mb-10">Start your journey toward a precision-engineered luxury home today.</p>
            <Link href="/consultation" className="btn-gold">Book Free Consultation <ArrowRight className="w-4 h-4" /></Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, Clock, Shield, Leaf, Award, Star, Bed, Maximize, ArrowUpRight } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

const stats = [
  { value: '200+', label: 'Homes Delivered' },
  { value: '12', label: 'Weeks Build Time' },
  { value: '25yr', label: 'Structural Warranty' },
  { value: '98%', label: 'Client Satisfaction' },
];

const models = [
  { name: 'Aurora', tagline: 'Luxury Redefined', area: '2,400 sq ft', beds: 4, price: '₹85L', emoji: '🏛️' },
  { name: 'Zenith', tagline: 'Peak Living', area: '3,200 sq ft', beds: 5, price: '₹1.2Cr', emoji: '✨' },
  { name: 'Nomad', tagline: 'Compact Elegance', area: '800 sq ft', beds: 2, price: '₹32L', emoji: '🌿' },
];

const benefits = [
  { icon: Clock, title: '60% Faster', desc: 'Factory precision means your home is ready in weeks, not months.' },
  { icon: Shield, title: '25yr Warranty', desc: 'Industry-leading structural warranty for complete peace of mind.' },
  { icon: Leaf, title: '90% Less Waste', desc: 'Sustainable manufacturing with minimal environmental impact.' },
  { icon: Award, title: 'Premium Quality', desc: 'Every module passes 47-point quality inspection before delivery.' },
];

const steps = [
  { num: '01', title: 'Consultation', desc: 'Discuss your vision with our architects' },
  { num: '02', title: 'Design', desc: 'Custom blueprints tailored to your lifestyle' },
  { num: '03', title: 'Manufacturing', desc: 'Precision engineering in our smart factory' },
  { num: '04', title: 'Installation', desc: 'Seamless assembly on your prepared site' },
];

const testimonials = [
  { stars: 5, text: 'Javea Home transformed our dream into reality. The quality exceeded every expectation we had. Truly a masterpiece.', name: 'Arjun & Priya Sharma', location: 'Bangalore' },
  { stars: 5, text: 'From consultation to move-in, the process was seamless. Our home was ready in just 10 weeks with impeccable finish.', name: 'Rajesh Menon', location: 'Kerala' },
];

export default function HomePage() {
  return (
    <main className="bg-midnight min-h-screen">
      <Navbar />

      {/* HERO */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(201,169,110,0.05)_0%,_transparent_70%)]" />
        
        <div className="relative z-10 text-center px-6 max-w-5xl mx-auto pt-20">
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="text-5xl md:text-7xl lg:text-8xl font-serif font-light leading-tight"
          >
            <span className="text-white/90">Redefining</span>
            <br />
            <span className="bg-gradient-to-r from-gold via-gold-light to-gold bg-clip-text text-transparent">
              Modern Living
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-8 text-lg md:text-xl text-white/60 max-w-2xl mx-auto font-light leading-relaxed"
          >
            Precision-engineered modular homes that blend architectural excellence
            with sustainable innovation. Built for those who demand extraordinary.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link
              href="/models"
              className="px-8 py-4 bg-gold text-midnight font-medium rounded-full hover:bg-gold-light transition-all duration-300 flex items-center gap-2"
            >
              Explore Collection
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/process"
              className="px-8 py-4 border border-white/20 text-white rounded-full hover:border-gold/50 hover:text-gold transition-all duration-300"
            >
              Our Process
            </Link>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-16"
          >
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl md:text-4xl font-serif text-gold">{stat.value}</div>
                <div className="mt-2 text-sm text-white/50">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* FEATURED MODELS */}
      <section className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-serif font-light">
              Featured <span className="text-gold">Models</span>
            </h2>
            <p className="mt-4 text-white/60 max-w-xl mx-auto">
              Each home is a masterpiece of engineering and design, crafted for modern living.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {models.map((model, i) => (
              <motion.div
                key={model.name}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                className="group bg-surface border border-surface-border rounded-2xl p-8 hover:border-gold/30 transition-all duration-500 hover:scale-[1.02]"
              >
                <div className="text-6xl mb-6">{model.emoji}</div>
                <h3 className="text-2xl font-serif text-white">{model.name}</h3>
                <p className="text-gold/80 text-sm mt-1">{model.tagline}</p>
                <div className="mt-6 flex items-center gap-4 text-sm text-white/50">
                  <span className="flex items-center gap-1"><Maximize className="w-3.5 h-3.5" /> {model.area}</span>
                  <span className="flex items-center gap-1"><Bed className="w-3.5 h-3.5" /> {model.beds} Beds</span>
                </div>
                <div className="mt-6 flex items-center justify-between">
                  <span className="text-2xl font-serif text-gold">{model.price}</span>
                  <span className="text-white/40 group-hover:text-gold transition-colors">
                    <ArrowUpRight className="w-5 h-5" />
                  </span>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Link href="/models" className="text-gold hover:text-gold-light transition-colors inline-flex items-center gap-2">
              View All Models <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* WHY JAVEA */}
      <section className="py-32 px-6 bg-midnight-light">
        <div className="max-w-7xl mx-auto">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-serif font-light">
              Why <span className="text-gold">Javea Home</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((item, i) => (
              <motion.div
                key={item.title}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="text-center p-8"
              >
                <div className="w-16 h-16 mx-auto rounded-full bg-gold/10 border border-gold/20 flex items-center justify-center mb-6">
                  <item.icon className="w-7 h-7 text-gold" />
                </div>
                <h3 className="text-lg font-serif text-white mb-3">{item.title}</h3>
                <p className="text-sm text-white/50 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS PREVIEW */}
      <section className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-serif font-light">
              Our <span className="text-gold">Process</span>
            </h2>
            <p className="mt-4 text-white/60">From dream to reality in four seamless stages.</p>
          </motion.div>

          <div className="grid md:grid-cols-4 gap-8">
            {steps.map((step, i) => (
              <motion.div
                key={step.num}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                className="relative p-8 bg-surface border border-surface-border rounded-2xl"
              >
                <span className="text-4xl font-serif text-gold/30">{step.num}</span>
                <h3 className="mt-4 text-lg font-serif text-white">{step.title}</h3>
                <p className="mt-2 text-sm text-white/50">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-32 px-6 bg-midnight-light">
        <div className="max-w-7xl mx-auto">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-serif font-light">
              Client <span className="text-gold">Stories</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {testimonials.map((t, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                className="bg-surface border border-surface-border rounded-2xl p-8"
              >
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: t.stars }).map((_, j) => (
                    <Star key={j} className="w-4 h-4 text-gold fill-gold" />
                  ))}
                </div>
                <p className="text-white/80 leading-relaxed italic">&ldquo;{t.text}&rdquo;</p>
                <div className="mt-6 pt-6 border-t border-surface-border">
                  <p className="text-white font-medium">{t.name}</p>
                  <p className="text-sm text-white/50">{t.location}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-32 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-serif font-light leading-tight">
              Ready to Build Your
              <br />
              <span className="text-gold">Dream Home?</span>
            </h2>
            <p className="mt-6 text-white/60 max-w-xl mx-auto">
              Schedule a free consultation with our design team and take the first step towards extraordinary living.
            </p>
            <Link
              href="/consultation"
              className="mt-10 inline-flex items-center gap-2 px-10 py-4 bg-gold text-midnight font-medium rounded-full hover:bg-gold-light transition-all duration-300"
            >
              Book Free Consultation
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

'use client';

import { motion } from 'framer-motion';
import { Target, Heart, Layers, Award, Building2, Globe, Users } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

const values = [
  { icon: Target, title: 'Mission', desc: 'To make premium, sustainable living accessible through innovative modular construction that respects both people and planet.' },
  { icon: Heart, title: 'Vision', desc: 'A world where every family lives in a home that inspires them daily — built with precision, powered by purpose.' },
  { icon: Layers, title: 'Values', desc: 'Craftsmanship, sustainability, transparency, and relentless innovation guide every decision we make.' },
];

const stats = [
  { value: '200+', label: 'Homes Delivered', icon: Building2 },
  { value: '50+', label: 'Cities Reached', icon: Globe },
  { value: '12', label: 'Week Avg. Build', icon: Award },
  { value: '500+', label: 'Happy Families', icon: Users },
];

export default function AboutPage() {
  return (
    <main className="bg-midnight min-h-screen">
      <Navbar />

      {/* Hero */}
      <section className="pt-40 pb-20 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-7xl font-serif font-light"
          >
            Building The <span className="text-gold">Future</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-6 text-lg text-white/60 max-w-2xl mx-auto"
          >
            At Javea Home, we believe everyone deserves a home that is beautiful, sustainable, and built to last. We are pioneering the future of housing.
          </motion.p>
        </div>
      </section>

      {/* Story */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-surface border border-surface-border rounded-3xl p-10 md:p-16"
          >
            <h2 className="text-3xl font-serif text-gold mb-6">Our Story</h2>
            <div className="space-y-4 text-white/70 leading-relaxed">
              <p>
                Founded by Yusuf with a bold vision to revolutionize the housing industry, Javea Home emerged from a simple observation: traditional construction is slow, wasteful, and inconsistent.
              </p>
              <p>
                We set out to prove that homes could be built better — with factory precision, sustainable materials, and a design-first philosophy that puts the homeowner at the center of every decision.
              </p>
              <p>
                Today, Javea Home stands as a testament to what&apos;s possible when you combine architectural artistry with manufacturing excellence. Every home we deliver is a promise fulfilled — on time, on budget, and beyond expectations.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Mission/Vision/Values */}
      <section className="py-20 px-6 bg-midnight-light">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            {values.map((item, i) => (
              <motion.div
                key={item.title}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                className="bg-surface border border-surface-border rounded-2xl p-8 text-center"
              >
                <div className="w-14 h-14 mx-auto rounded-full bg-gold/10 border border-gold/20 flex items-center justify-center mb-6">
                  <item.icon className="w-6 h-6 text-gold" />
                </div>
                <h3 className="text-xl font-serif text-white mb-4">{item.title}</h3>
                <p className="text-sm text-white/60 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="text-center p-8 bg-surface border border-surface-border rounded-2xl"
              >
                <stat.icon className="w-8 h-8 text-gold mx-auto mb-4" />
                <div className="text-3xl font-serif text-white">{stat.value}</div>
                <div className="mt-2 text-sm text-white/50">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

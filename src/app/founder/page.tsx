'use client';

import { motion } from 'framer-motion';
import { Quote, Target, Globe, Users, TrendingUp } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

const visionStats = [
  { icon: Globe, value: '100+', label: 'Cities by 2030' },
  { icon: Users, value: '10,000+', label: 'Families Housed' },
  { icon: TrendingUp, value: '₹500Cr', label: 'Revenue Target' },
  { icon: Target, value: '#1', label: 'Modular Home Brand' },
];

export default function FounderPage() {
  return (
    <main className="bg-midnight min-h-screen">
      <Navbar />

      {/* Hero */}
      <section className="pt-40 pb-20 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="w-32 h-32 mx-auto rounded-full bg-gradient-to-br from-gold to-gold-dark flex items-center justify-center mb-8"
          >
            <span className="text-5xl font-serif text-midnight font-bold">Y</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl md:text-6xl font-serif font-light"
          >
            Yusuf
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-3 text-gold text-lg"
          >
            Founder &amp; CEO, Javea Home
          </motion.p>
        </div>
      </section>

      {/* Bio */}
      <section className="py-20 px-6">
        <div className="max-w-3xl mx-auto">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6 text-white/70 leading-relaxed text-lg"
          >
            <p>
              Yusuf&apos;s journey began with a profound dissatisfaction with the status quo in construction. Watching families wait years for homes riddled with quality issues, he envisioned a radically different approach.
            </p>
            <p>
              With a background spanning architecture, engineering, and sustainable design, Yusuf founded Javea Home to prove that luxury and sustainability are not mutually exclusive — they are inseparable.
            </p>
            <p>
              Under his leadership, Javea Home has grown from a bold idea into India&apos;s most innovative modular home company, delivering over 200 homes across 50+ cities with an unwavering commitment to excellence.
            </p>
          </motion.div>

          {/* Quote */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mt-16 border-l-4 border-gold p-8 bg-surface/50 rounded-r-2xl"
          >
            <Quote className="w-8 h-8 text-gold/50 mb-4" />
            <p className="text-xl font-serif text-white/90 italic leading-relaxed">
              &ldquo;A home should not just shelter you — it should inspire you. Every Javea Home is built with that conviction at its core.&rdquo;
            </p>
            <p className="mt-4 text-gold">— Yusuf, Founder</p>
          </motion.div>
        </div>
      </section>

      {/* Vision 2030 */}
      <section className="py-20 px-6 bg-midnight-light">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-serif text-center mb-16"
          >
            Vision <span className="text-gold">2030</span>
          </motion.h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {visionStats.map((stat, i) => (
              <motion.div
                key={stat.label}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="text-center p-6 bg-surface border border-surface-border rounded-2xl"
              >
                <stat.icon className="w-8 h-8 text-gold mx-auto mb-4" />
                <div className="text-2xl font-serif text-white">{stat.value}</div>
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

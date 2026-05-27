'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { ArrowRight, Award, Globe, Users, Zap, Shield, Leaf, Building2 } from 'lucide-react';

const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } };

export default function AboutPage() {
  return (
    <main className="bg-dark-900 min-h-screen">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-20 section-padding">
        <div className="max-w-7xl mx-auto">
          <motion.div initial="hidden" animate="visible" variants={fadeUp} transition={{ duration: 0.8 }}>
            <span className="text-luxury-gold text-sm uppercase tracking-widest">About Javea Home</span>
            <h1 className="heading-lg text-white mt-4">
              Redefining How <span className="text-gradient">India Lives</span>
            </h1>
            <p className="text-xl text-white/60 mt-6 max-w-2xl">
              Founded by Yusuf with a vision to transform India&apos;s housing landscape through precision engineering, sustainable practices, and luxury design.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story */}
      <section className="py-24 section-padding bg-dark-800/50">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} transition={{ duration: 0.6 }}>
              <h2 className="heading-md text-white mb-6">Our Story</h2>
              <div className="space-y-4 text-white/70">
                <p>
                  Javea Home was born from a simple observation: traditional construction in India is slow, wasteful, and unpredictable. Yusuf envisioned a future where luxury homes could be engineered in factories with automotive precision and delivered in weeks.
                </p>
                <p>
                  Starting with a single prototype in 2020, Javea Home has grown to deliver over 500 homes across India. Our state-of-the-art factory combines cross-laminated timber, structural steel, and smart technology to create homes that are stronger, greener, and more beautiful than anything built on-site.
                </p>
                <p>
                  Today, we serve everyone from professionals seeking minimalist office pods to families building their dream luxury villas — all with the same commitment to quality, sustainability, and innovation.
                </p>
              </div>
              <Link href="/founder" className="luxury-button-outline mt-8">
                Meet Our Founder <ArrowRight className="w-5 h-5" />
              </Link>
            </motion.div>

            <motion.div
              className="relative"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="aspect-[4/3] bg-gradient-to-br from-dark-600 to-dark-700 rounded-2xl border border-white/10 flex items-center justify-center">
                <Building2 className="w-24 h-24 text-luxury-gold/20" />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-dark-800 border border-white/10 rounded-xl p-4">
                <p className="text-luxury-gold font-display text-2xl">500+</p>
                <p className="text-white/60 text-sm">Homes Delivered</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission, Vision, Values */}
      <section className="py-24 section-padding">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'Our Mission',
                icon: Zap,
                content: 'To make luxury modular homes accessible to every ambitious Indian family through innovation, efficiency, and uncompromising quality.',
              },
              {
                title: 'Our Vision',
                icon: Globe,
                content: 'By 2030, to be India\'s most trusted luxury modular home brand, delivering 10,000 homes annually with zero waste to landfill.',
              },
              {
                title: 'Our Values',
                icon: Shield,
                content: 'Precision in every detail. Sustainability in every choice. Transparency in every interaction. Innovation in every design.',
              },
            ].map((item, index) => (
              <motion.div
                key={item.title}
                className="luxury-card text-center"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="w-14 h-14 mx-auto bg-luxury-gold/10 rounded-2xl flex items-center justify-center mb-6">
                  <item.icon className="w-7 h-7 text-luxury-gold" />
                </div>
                <h3 className="text-xl font-display text-white mb-4">{item.title}</h3>
                <p className="text-white/60">{item.content}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-24 section-padding bg-dark-800/50">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: '500+', label: 'Homes Delivered', icon: Building2 },
              { value: '98.5%', label: 'Client Satisfaction', icon: Award },
              { value: '200+', label: 'Team Members', icon: Users },
              { value: '90%', label: 'Less Waste', icon: Leaf },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                className="text-center"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <stat.icon className="w-8 h-8 text-luxury-gold mx-auto mb-3" />
                <p className="text-3xl font-display text-white">{stat.value}</p>
                <p className="text-sm text-white/50 mt-2">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

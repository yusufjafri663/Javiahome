'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { ArrowRight, Target, Eye, Heart, Users, Building, Globe } from 'lucide-react';

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
};

const stagger = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
};

export default function AboutPage() {
  return (
    <main className="bg-luxury-midnight min-h-screen">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-20 section-padding">
        <div className="max-w-7xl mx-auto">
          <motion.div initial="hidden" animate="visible" variants={fadeUp} className="max-w-4xl">
            <span className="text-luxury-gold text-sm uppercase tracking-[0.3em]">About Us</span>
            <h1 className="heading-xl text-white mt-4 mb-6">
              Building The Future,
              <br />
              <span className="text-gradient">One Home At A Time</span>
            </h1>
            <p className="text-white/60 text-lg leading-relaxed max-w-3xl">
              Javea Home was born from a simple belief: everyone deserves a home that&apos;s beautiful, 
              sustainable, and built to last — without waiting years for it. We&apos;re reimagining 
              how homes are created, combining cutting-edge manufacturing with architectural artistry.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 section-padding bg-dark-800/50">
        <div className="max-w-7xl mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div variants={fadeUp}>
              <h2 className="heading-md text-white mb-6">Our Story</h2>
              <div className="space-y-4 text-white/60 leading-relaxed">
                <p>
                  Founded by Yusuf, Javea Home emerged from a vision to disrupt India&apos;s 
                  traditional construction industry. After witnessing countless families wait 
                  2-3 years for homes that often fell short of expectations, Yusuf set out 
                  to build something revolutionary.
                </p>
                <p>
                  Today, Javea Home delivers precision-engineered modular homes in 4-18 weeks — 
                  homes that don&apos;t just meet standards, they redefine them. Our factory-controlled 
                  manufacturing process eliminates the uncertainties of traditional construction 
                  while reducing waste by 90%.
                </p>
                <p>
                  From tiny homes to luxury villas, from office pods to prefab resorts — every 
                  Javea Home is a testament to what&apos;s possible when engineering excellence 
                  meets design vision.
                </p>
              </div>
            </motion.div>
            <motion.div variants={fadeUp} className="relative">
              <div className="aspect-[4/3] rounded-2xl bg-gradient-to-br from-dark-600 to-dark-800 flex items-center justify-center border border-white/5">
                <div className="text-center">
                  <div className="text-8xl mb-4">🏗️</div>
                  <p className="text-white/30 text-sm">Our Manufacturing Facility</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Mission, Vision, Values */}
      <section className="py-20 section-padding">
        <div className="max-w-7xl mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="grid md:grid-cols-3 gap-8">
            <motion.div variants={fadeUp} className="luxury-card text-center">
              <div className="w-16 h-16 rounded-2xl bg-luxury-gold/10 flex items-center justify-center mx-auto mb-6">
                <Target className="w-8 h-8 text-luxury-gold" />
              </div>
              <h3 className="text-xl font-display text-white mb-4">Our Mission</h3>
              <p className="text-white/50 text-sm leading-relaxed">
                To make world-class modular homes accessible to every Indian family, 
                delivering in weeks what traditional construction takes years to build.
              </p>
            </motion.div>
            <motion.div variants={fadeUp} className="luxury-card text-center">
              <div className="w-16 h-16 rounded-2xl bg-luxury-gold/10 flex items-center justify-center mx-auto mb-6">
                <Eye className="w-8 h-8 text-luxury-gold" />
              </div>
              <h3 className="text-xl font-display text-white mb-4">Our Vision</h3>
              <p className="text-white/50 text-sm leading-relaxed">
                To become Asia&apos;s most trusted modular home brand by 2030, 
                building 10,000 sustainable homes annually across the continent.
              </p>
            </motion.div>
            <motion.div variants={fadeUp} className="luxury-card text-center">
              <div className="w-16 h-16 rounded-2xl bg-luxury-gold/10 flex items-center justify-center mx-auto mb-6">
                <Heart className="w-8 h-8 text-luxury-gold" />
              </div>
              <h3 className="text-xl font-display text-white mb-4">Our Values</h3>
              <p className="text-white/50 text-sm leading-relaxed">
                Uncompromising quality, radical transparency, environmental stewardship, 
                and an obsession with customer delight drive everything we do.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Numbers */}
      <section className="py-20 section-padding bg-dark-800/50">
        <div className="max-w-7xl mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { number: '200+', label: 'Homes Delivered', icon: Building },
              { number: '50+', label: 'Cities Served', icon: Globe },
              { number: '150+', label: 'Team Members', icon: Users },
              { number: '98%', label: 'Satisfaction Rate', icon: Heart },
            ].map((stat) => (
              <motion.div key={stat.label} variants={fadeUp} className="text-center">
                <stat.icon className="w-8 h-8 text-luxury-gold mx-auto mb-3" />
                <div className="text-4xl font-display text-white mb-2">{stat.number}</div>
                <div className="text-white/40 text-sm">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 section-padding">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
            <h2 className="heading-md text-white mb-6">Join The Modular Revolution</h2>
            <p className="text-white/50 mb-8">
              Whether you&apos;re looking for your dream home or want to partner with us, 
              we&apos;d love to hear from you.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/consultation" className="luxury-button inline-flex items-center gap-2">
                Book Consultation <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href="/founder" className="luxury-button-outline inline-flex items-center gap-2">
                Meet Our Founder
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

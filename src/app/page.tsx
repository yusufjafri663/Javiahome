'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { featuredModels, homeCategories, processSteps, testimonials } from '@/data/models';
import { ArrowRight, ArrowDown, Play, Star, Shield, Clock, Leaf, Award, Bed, Bath, Maximize, Zap, ChevronRight, Quote } from 'lucide-react';

const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } };

export default function HomePage() {
  return (
    <main className="bg-dark-900 min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-dark-900 via-dark-800 to-dark-900" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-luxury-gold/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-luxury-gold/3 rounded-full blur-3xl" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial="hidden" animate="visible" variants={fadeUp} transition={{ duration: 0.8 }}>
            <span className="inline-block px-4 py-2 bg-luxury-gold/10 border border-luxury-gold/20 rounded-full text-luxury-gold text-sm font-medium mb-8">
              Precision-Engineered Luxury Living
            </span>
          </motion.div>

          <motion.h1
            className="heading-xl text-white mb-6"
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Homes Built For
            <br />
            <span className="text-gradient">Tomorrow</span>
          </motion.h1>

          <motion.p
            className="text-xl text-white/60 max-w-2xl mx-auto mb-10"
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Modular luxury homes delivered in weeks, not months. Designed by architects, built in factories, assembled on your land.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <Link href="/models" className="luxury-button">
              Explore Models <ArrowRight className="w-5 h-5" />
            </Link>
            <Link href="/consultation" className="luxury-button-outline">
              <Play className="w-5 h-5" /> Watch Our Story
            </Link>
          </motion.div>

          <motion.div
            className="flex items-center justify-center"
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <ArrowDown className="w-6 h-6 text-luxury-gold animate-bounce" />
          </motion.div>
        </div>

        {/* Stats Bar */}
        <motion.div
          className="absolute bottom-0 left-0 right-0 bg-dark-800/80 backdrop-blur-xl border-t border-white/5"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { label: 'Homes Delivered', value: '500+' },
              { label: 'Delivery Time', value: '4-16 Weeks' },
              { label: 'Client Satisfaction', value: '98.5%' },
              { label: 'Waste Reduction', value: '90%' },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-2xl font-display text-luxury-gold">{stat.value}</div>
                <div className="text-sm text-white/50 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Featured Models */}
      <section className="py-24 section-padding">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            transition={{ duration: 0.6 }}
          >
            <span className="text-luxury-gold text-sm uppercase tracking-widest">Our Collection</span>
            <h2 className="heading-md text-white mt-4">Featured Models</h2>
            <p className="text-white/60 mt-4 max-w-xl mx-auto">
              Each model is a masterpiece of engineering and design, crafted for discerning homeowners.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredModels.map((model, index) => (
              <motion.div
                key={model.id}
                className="luxury-card group cursor-pointer"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                {/* Image Placeholder */}
                <div className="relative h-48 bg-gradient-to-br from-dark-600 to-dark-700 rounded-xl mb-6 overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center text-white/20 text-4xl">
                    {model.name.charAt(0)}
                  </div>
                  {model.isNew && (
                    <span className="absolute top-3 right-3 px-2 py-1 bg-luxury-gold text-white text-xs rounded-full">New</span>
                  )}
                </div>

                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xs text-luxury-gold uppercase tracking-wider">{model.category.replace('-', ' ')}</span>
                </div>
                <h3 className="text-xl font-display text-white group-hover:text-luxury-gold transition-colors">{model.name}</h3>
                <p className="text-sm text-white/40 mt-1 italic">{model.tagline}</p>
                <p className="text-sm text-white/60 mt-3 line-clamp-2">{model.description}</p>

                <div className="flex items-center gap-4 mt-4 pt-4 border-t border-white/5">
                  <div className="flex items-center gap-1 text-white/50 text-xs">
                    <Bed className="w-3 h-3" /> {model.specifications.bedrooms} Bed
                  </div>
                  <div className="flex items-center gap-1 text-white/50 text-xs">
                    <Bath className="w-3 h-3" /> {model.specifications.bathrooms} Bath
                  </div>
                  <div className="flex items-center gap-1 text-white/50 text-xs">
                    <Maximize className="w-3 h-3" /> {model.specifications.area}
                  </div>
                </div>

                <div className="flex items-center justify-between mt-4">
                  <span className="text-luxury-gold font-display text-lg">
                    ₹{(model.pricing.startingPrice / 100000).toFixed(1)}L
                  </span>
                  <Link href={`/models/${model.category}/${model.slug}`} className="text-white/60 hover:text-luxury-gold transition-colors flex items-center gap-1 text-sm">
                    View Details <ChevronRight className="w-4 h-4" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-24 section-padding bg-dark-800/50">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            <span className="text-luxury-gold text-sm uppercase tracking-widest">Explore</span>
            <h2 className="heading-md text-white mt-4">Home Categories</h2>
          </motion.div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {homeCategories.map((cat, index) => (
              <motion.div
                key={cat.id}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                transition={{ duration: 0.4, delay: index * 0.05 }}
              >
                <Link
                  href={`/models?category=${cat.id}`}
                  className="luxury-card !p-6 text-center group block"
                >
                  <span className="text-3xl mb-3 block">{cat.icon}</span>
                  <h3 className="text-sm font-medium text-white group-hover:text-luxury-gold transition-colors">{cat.name}</h3>
                  <p className="text-xs text-white/40 mt-1">{cat.count} models</p>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Javea */}
      <section className="py-24 section-padding">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            <span className="text-luxury-gold text-sm uppercase tracking-widest">Why Choose Us</span>
            <h2 className="heading-md text-white mt-4">The Javea Difference</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Shield, title: '25-Year Warranty', desc: 'Structural integrity guaranteed with our industry-leading warranty program.' },
              { icon: Clock, title: '4-16 Week Delivery', desc: 'Factory precision means predictable timelines. No weather delays, no surprises.' },
              { icon: Leaf, title: '90% Less Waste', desc: 'Sustainable manufacturing reduces waste compared to traditional construction.' },
              { icon: Award, title: 'Premium Quality', desc: '200+ quality checkpoints ensure every home meets luxury standards.' },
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
                <div className="w-14 h-14 mx-auto bg-luxury-gold/10 rounded-2xl flex items-center justify-center mb-4">
                  <item.icon className="w-7 h-7 text-luxury-gold" />
                </div>
                <h3 className="text-lg font-display text-white mb-2">{item.title}</h3>
                <p className="text-sm text-white/60">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Overview */}
      <section className="py-24 section-padding bg-dark-800/50">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            <span className="text-luxury-gold text-sm uppercase tracking-widest">Our Process</span>
            <h2 className="heading-md text-white mt-4">8 Steps to Your Dream Home</h2>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {processSteps.map((step, index) => (
              <motion.div
                key={step.step}
                className="luxury-card !p-6 text-center relative"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                transition={{ duration: 0.4, delay: index * 0.08 }}
              >
                <span className="absolute top-3 left-3 text-xs text-luxury-gold/50 font-mono">0{step.step}</span>
                <span className="text-2xl mb-3 block">{step.icon}</span>
                <h3 className="text-sm font-medium text-white">{step.title}</h3>
                <p className="text-xs text-white/50 mt-2">{step.duration}</p>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/process" className="luxury-button-outline">
              View Full Process <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 section-padding">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            <span className="text-luxury-gold text-sm uppercase tracking-widest">Testimonials</span>
            <h2 className="heading-md text-white mt-4">What Our Clients Say</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {testimonials.map((t, index) => (
              <motion.div
                key={t.id}
                className="luxury-card relative"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Quote className="absolute top-6 right-6 w-8 h-8 text-luxury-gold/20" />
                <div className="flex items-center gap-1 mb-4">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-luxury-gold fill-luxury-gold" />
                  ))}
                </div>
                <p className="text-white/80 italic mb-6">&quot;{t.review}&quot;</p>
                <div>
                  <p className="text-white font-medium">{t.clientName}</p>
                  <p className="text-sm text-white/50">{t.clientLocation} • {t.modelPurchased}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 section-padding">
        <motion.div
          className="max-w-4xl mx-auto text-center luxury-card !p-16 relative overflow-hidden"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
        >
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-luxury-gold to-transparent" />
          <h2 className="heading-md text-white mb-4">Ready to Build Your Future?</h2>
          <p className="text-white/60 mb-8 max-w-xl mx-auto">
            Book a free consultation with our design experts and get a personalized proposal within 48 hours.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/consultation" className="luxury-button">
              Book Free Consultation <ArrowRight className="w-5 h-5" />
            </Link>
            <Link href="/models" className="luxury-button-outline">
              Browse Models
            </Link>
          </div>
        </motion.div>
      </section>

      <Footer />
    </main>
  );
}

'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { ArrowRight, ArrowDown, Play, Star, Shield, Clock, Leaf, Award, ChevronRight } from 'lucide-react';
import { featuredModels, homeCategories, processSteps, testimonials } from '@/data/models';

// Animation variants
const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.25, 0.4, 0.25, 1] } },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

export default function HomePage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <main className="bg-luxury-midnight min-h-screen">
      <Navbar />

      {/* ==================== HERO SECTION ==================== */}
      <section ref={heroRef} className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background */}
        <motion.div style={{ y: heroY }} className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-b from-luxury-midnight/60 via-luxury-midnight/40 to-luxury-midnight z-10" />
          <div className="absolute inset-0 bg-[url('/images/hero-bg.jpg')] bg-cover bg-center" />
          {/* Animated gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-luxury-midnight via-transparent to-luxury-midnight/80 z-10" />
        </motion.div>

        {/* Content */}
        <motion.div style={{ opacity: heroOpacity }} className="relative z-20 text-center max-w-6xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="mb-6"
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 bg-luxury-gold/10 border border-luxury-gold/20 rounded-full text-luxury-gold text-sm">
              <span className="w-2 h-2 bg-luxury-gold rounded-full animate-pulse" />
              Now Delivering Across India
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="heading-xl text-white mb-6"
          >
            Homes Built For
            <br />
            <span className="text-gradient">Tomorrow</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="text-lg md:text-xl text-white/60 max-w-2xl mx-auto mb-10 font-light"
          >
            Precision-engineered modular homes that combine architectural excellence 
            with sustainable innovation. Delivered in weeks, not years.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 0.8 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link href="/models" className="luxury-button flex items-center gap-2">
              Explore Models
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link href="/consultation" className="luxury-button-outline flex items-center gap-2">
              <Play className="w-4 h-4" />
              Watch Story
            </Link>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5, duration: 1 }}
            className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8"
          >
            {[
              { number: '200+', label: 'Homes Delivered' },
              { number: '12', label: 'Weeks Avg. Delivery' },
              { number: '25yr', label: 'Structural Warranty' },
              { number: '98%', label: 'Client Satisfaction' },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl md:text-4xl font-display text-luxury-gold mb-1">{stat.number}</div>
                <div className="text-xs text-white/40 uppercase tracking-wider">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="flex flex-col items-center gap-2"
          >
            <span className="text-xs text-white/40 uppercase tracking-widest">Scroll</span>
            <ArrowDown className="w-4 h-4 text-luxury-gold" />
          </motion.div>
        </motion.div>
      </section>

      {/* ==================== FEATURED MODELS ==================== */}
      <section className="py-32 section-padding">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={fadeUp}
            className="text-center mb-16"
          >
            <span className="text-luxury-gold text-sm uppercase tracking-[0.3em]">Our Collection</span>
            <h2 className="heading-lg text-white mt-4">Featured Models</h2>
            <p className="text-white/50 mt-4 max-w-2xl mx-auto">
              Each model is a masterpiece of engineering and design, crafted to exceed expectations.
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
            variants={staggerContainer}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {featuredModels.slice(0, 6).map((model) => (
              <motion.div key={model.id} variants={fadeUp}>
                <Link href={`/models/${model.category}/${model.slug}`}>
                  <div className="group luxury-card overflow-hidden cursor-pointer">
                    {/* Image Placeholder */}
                    <div className="relative h-64 -mx-8 -mt-8 mb-6 overflow-hidden bg-gradient-to-br from-dark-600 to-dark-800">
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="text-6xl opacity-30">{homeCategories.find(c => c.id === model.category)?.icon || '🏠'}</div>
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-t from-dark-900/80 to-transparent" />
                      {model.isNew && (
                        <span className="absolute top-4 right-4 px-3 py-1 bg-luxury-gold text-white text-xs rounded-full">
                          New
                        </span>
                      )}
                      <div className="absolute bottom-4 left-4">
                        <span className="text-xs text-luxury-gold uppercase tracking-wider">
                          {homeCategories.find(c => c.id === model.category)?.name}
                        </span>
                      </div>
                    </div>

                    <h3 className="text-2xl font-display text-white mb-1 group-hover:text-luxury-gold transition-colors">
                      {model.name}
                    </h3>
                    <p className="text-luxury-gold/80 text-sm mb-3">{model.tagline}</p>
                    <p className="text-white/50 text-sm line-clamp-2 mb-4">{model.description}</p>

                    {/* Specs */}
                    <div className="flex items-center gap-4 text-xs text-white/40 mb-4">
                      <span>{model.specifications.area}</span>
                      <span className="w-1 h-1 bg-white/20 rounded-full" />
                      <span>{model.specifications.bedrooms} Bed</span>
                      <span className="w-1 h-1 bg-white/20 rounded-full" />
                      <span>{model.specifications.deliveryTimeline}</span>
                    </div>

                    {/* Price */}
                    <div className="flex items-center justify-between pt-4 border-t border-white/5">
                      <div>
                        <span className="text-white/40 text-xs">Starting at</span>
                        <div className="text-luxury-gold font-semibold">
                          ₹{(model.pricing.startingPrice / 100000).toFixed(1)}L
                        </div>
                      </div>
                      <div className="w-10 h-10 rounded-full bg-luxury-gold/10 flex items-center justify-center group-hover:bg-luxury-gold/20 transition-colors">
                        <ArrowRight className="w-4 h-4 text-luxury-gold" />
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="text-center mt-12"
          >
            <Link href="/models" className="luxury-button-outline inline-flex items-center gap-2">
              View All Models
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ==================== CATEGORIES ==================== */}
      <section className="py-32 section-padding bg-dark-800/50">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={fadeUp}
            className="text-center mb-16"
          >
            <span className="text-luxury-gold text-sm uppercase tracking-[0.3em]">Categories</span>
            <h2 className="heading-lg text-white mt-4">A Home For Every Dream</h2>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4"
          >
            {homeCategories.map((category) => (
              <motion.div key={category.id} variants={fadeUp}>
                <Link href={`/models/${category.id}`}>
                  <div className="group p-6 rounded-2xl bg-white/5 border border-white/5 hover:border-luxury-gold/30 hover:bg-luxury-gold/5 transition-all duration-300 text-center cursor-pointer">
                    <div className="text-4xl mb-3">{category.icon}</div>
                    <h3 className="text-white text-sm font-medium mb-1 group-hover:text-luxury-gold transition-colors">
                      {category.name}
                    </h3>
                    <p className="text-white/30 text-xs">{category.count} models</p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ==================== WHY JAVEA HOME ==================== */}
      <section className="py-32 section-padding">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={fadeUp}
            className="text-center mb-16"
          >
            <span className="text-luxury-gold text-sm uppercase tracking-[0.3em]">Why Choose Us</span>
            <h2 className="heading-lg text-white mt-4">The Javea Advantage</h2>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {[
              { icon: Clock, title: '60% Faster', desc: 'Factory-built precision means your home is ready in weeks, not years.' },
              { icon: Shield, title: '25yr Warranty', desc: 'Industry-leading structural warranty backed by engineering excellence.' },
              { icon: Leaf, title: '90% Less Waste', desc: 'Sustainable manufacturing with minimal environmental impact.' },
              { icon: Award, title: 'Premium Quality', desc: '200+ quality checkpoints ensure every detail exceeds standards.' },
            ].map((item) => (
              <motion.div key={item.title} variants={fadeUp} className="text-center">
                <div className="w-16 h-16 rounded-2xl bg-luxury-gold/10 flex items-center justify-center mx-auto mb-4">
                  <item.icon className="w-7 h-7 text-luxury-gold" />
                </div>
                <h3 className="text-white text-lg font-semibold mb-2">{item.title}</h3>
                <p className="text-white/50 text-sm">{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ==================== PROCESS SECTION ==================== */}
      <section className="py-32 section-padding bg-dark-800/50">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={fadeUp}
            className="text-center mb-16"
          >
            <span className="text-luxury-gold text-sm uppercase tracking-[0.3em]">Our Process</span>
            <h2 className="heading-lg text-white mt-4">From Vision To Reality</h2>
            <p className="text-white/50 mt-4 max-w-2xl mx-auto">
              A seamless journey from your first consultation to handing over the keys.
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {processSteps.slice(0, 8).map((step) => (
              <motion.div key={step.step} variants={fadeUp} className="relative">
                <div className="luxury-card h-full">
                  <div className="text-3xl mb-4">{step.icon}</div>
                  <div className="text-luxury-gold/50 text-xs uppercase tracking-wider mb-2">
                    Step {step.step}
                  </div>
                  <h3 className="text-white font-semibold mb-2">{step.title}</h3>
                  <p className="text-white/50 text-sm">{step.description}</p>
                  <div className="mt-4 text-xs text-luxury-gold">{step.duration}</div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="text-center mt-12"
          >
            <Link href="/process" className="luxury-button-outline inline-flex items-center gap-2">
              Learn More About Our Process
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ==================== TESTIMONIALS ==================== */}
      <section className="py-32 section-padding">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={fadeUp}
            className="text-center mb-16"
          >
            <span className="text-luxury-gold text-sm uppercase tracking-[0.3em]">Testimonials</span>
            <h2 className="heading-lg text-white mt-4">What Our Clients Say</h2>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid md:grid-cols-2 gap-8"
          >
            {testimonials.map((testimonial) => (
              <motion.div key={testimonial.id} variants={fadeUp} className="luxury-card">
                <div className="flex items-center gap-1 mb-4">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-luxury-gold text-luxury-gold" />
                  ))}
                </div>
                <p className="text-white/70 text-sm leading-relaxed mb-6 italic">
                  &ldquo;{testimonial.review}&rdquo;
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-luxury-gold/20 flex items-center justify-center">
                    <span className="text-luxury-gold font-semibold text-sm">
                      {testimonial.clientName.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <div className="text-white text-sm font-medium">{testimonial.clientName}</div>
                    <div className="text-white/40 text-xs">
                      {testimonial.modelPurchased} &bull; {testimonial.clientLocation}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ==================== CTA SECTION ==================== */}
      <section className="py-32 section-padding">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            <h2 className="heading-lg text-white mb-6">
              Ready To Build Your
              <br />
              <span className="text-gradient">Dream Home?</span>
            </h2>
            <p className="text-white/50 text-lg mb-10 max-w-2xl mx-auto">
              Book a free consultation with our design team. Share your vision, 
              and we&apos;ll show you how Javea Home can bring it to life.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/consultation" className="luxury-button flex items-center gap-2">
                Book Free Consultation
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link href="/models" className="luxury-button-outline flex items-center gap-2">
                Browse Models
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

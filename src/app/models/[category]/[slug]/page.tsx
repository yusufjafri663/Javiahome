'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { featuredModels } from '@/data/models';
import { ArrowRight, ArrowLeft, Bed, Bath, Maximize, Clock, Shield, Zap, Star, CheckCircle, DollarSign } from 'lucide-react';

const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } };

export default function ModelDetailPage({ params }: { params: any }) {
  const [activeTab, setActiveTab] = useState('overview');
  const [emiMonths, setEmiMonths] = useState(120);

  // Find the model based on slug
  const model = featuredModels.find((m) => m.slug === params.slug) || featuredModels[0];
  const emiAmount = Math.round(model.pricing.startingPrice / emiMonths);

  const tabs = ['overview', 'specs', 'features', 'pricing', 'customize'];

  return (
    <main className="bg-dark-900 min-h-screen">
      <Navbar />

      {/* Breadcrumb */}
      <section className="pt-28 pb-4 section-padding">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-2 text-sm text-white/50">
            <Link href="/models" className="hover:text-luxury-gold transition-colors flex items-center gap-1">
              <ArrowLeft className="w-4 h-4" /> Models
            </Link>
            <span>/</span>
            <span className="capitalize">{model.category.replace(/-/g, ' ')}</span>
            <span>/</span>
            <span className="text-luxury-gold">{model.name}</span>
          </div>
        </div>
      </section>

      {/* Hero */}
      <section className="pb-12 section-padding">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Image */}
            <motion.div
              className="aspect-[4/3] bg-gradient-to-br from-dark-600 to-dark-700 rounded-2xl border border-white/10 flex items-center justify-center"
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              transition={{ duration: 0.6 }}
            >
              <span className="text-8xl font-display text-white/10">{model.name.charAt(0)}</span>
            </motion.div>

            {/* Info */}
            <motion.div initial="hidden" animate="visible" variants={fadeUp} transition={{ duration: 0.6, delay: 0.2 }}>
              {model.isNew && (
                <span className="inline-block px-3 py-1 bg-luxury-gold/10 border border-luxury-gold/30 text-luxury-gold text-xs rounded-full mb-4">
                  New Launch
                </span>
              )}
              <span className="text-luxury-gold text-sm uppercase tracking-wider block mb-2">
                {model.category.replace(/-/g, ' ')}
              </span>
              <h1 className="text-4xl md:text-5xl font-display text-white">{model.name}</h1>
              <p className="text-xl text-white/50 italic mt-2">{model.tagline}</p>
              <p className="text-white/70 mt-6">{model.description}</p>

              {/* Quick Specs */}
              <div className="grid grid-cols-3 gap-4 mt-8">
                <div className="bg-white/5 border border-white/10 rounded-xl p-4 text-center">
                  <Bed className="w-5 h-5 text-luxury-gold mx-auto mb-2" />
                  <p className="text-white font-medium">{model.specifications.bedrooms}</p>
                  <p className="text-xs text-white/50">Bedrooms</p>
                </div>
                <div className="bg-white/5 border border-white/10 rounded-xl p-4 text-center">
                  <Bath className="w-5 h-5 text-luxury-gold mx-auto mb-2" />
                  <p className="text-white font-medium">{model.specifications.bathrooms}</p>
                  <p className="text-xs text-white/50">Bathrooms</p>
                </div>
                <div className="bg-white/5 border border-white/10 rounded-xl p-4 text-center">
                  <Maximize className="w-5 h-5 text-luxury-gold mx-auto mb-2" />
                  <p className="text-white font-medium">{model.specifications.area}</p>
                  <p className="text-xs text-white/50">Area</p>
                </div>
              </div>

              {/* Price */}
              <div className="mt-8 p-6 bg-luxury-gold/5 border border-luxury-gold/20 rounded-xl">
                <p className="text-sm text-white/60">Starting from</p>
                <p className="text-3xl font-display text-luxury-gold">
                  ₹{(model.pricing.startingPrice / 100000).toFixed(1)} Lakhs
                </p>
                <p className="text-sm text-white/50 mt-1">
                  EMI from ₹{model.pricing.emiStarting.toLocaleString()}/month
                </p>
              </div>

              <div className="flex gap-4 mt-8">
                <Link href="/consultation" className="luxury-button">
                  Book Consultation <ArrowRight className="w-5 h-5" />
                </Link>
                <Link href="/contact" className="luxury-button-outline">
                  Enquire Now
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Tabs */}
      <section className="py-12 section-padding">
        <div className="max-w-7xl mx-auto">
          {/* Tab Navigation */}
          <div className="flex gap-1 p-1 bg-white/5 border border-white/10 rounded-xl mb-8 overflow-x-auto">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-3 rounded-lg text-sm font-medium capitalize transition-all whitespace-nowrap ${
                  activeTab === tab
                    ? 'bg-luxury-gold text-white'
                    : 'text-white/60 hover:text-white hover:bg-white/5'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            {activeTab === 'overview' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="luxury-card">
                  <h3 className="text-lg font-display text-white mb-4">About {model.name}</h3>
                  <p className="text-white/70 leading-relaxed">{model.description}</p>
                  <div className="mt-6 space-y-3">
                    <div className="flex items-center gap-3">
                      <Clock className="w-5 h-5 text-luxury-gold" />
                      <span className="text-white/70">Delivery: {model.specifications.deliveryTimeline}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Shield className="w-5 h-5 text-luxury-gold" />
                      <span className="text-white/70">Warranty: {model.specifications.warranty}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Zap className="w-5 h-5 text-luxury-gold" />
                      <span className="text-white/70">Energy Rating: {model.specifications.energyRating}</span>
                    </div>
                  </div>
                </div>
                <div className="luxury-card">
                  <h3 className="text-lg font-display text-white mb-4">Smart Features</h3>
                  <div className="space-y-3">
                    {model.smartFeatures.map((f) => (
                      <div key={f} className="flex items-center gap-3">
                        <CheckCircle className="w-5 h-5 text-luxury-gold" />
                        <span className="text-white/70">{f}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'specs' && (
              <div className="luxury-card max-w-2xl">
                <h3 className="text-lg font-display text-white mb-6">Technical Specifications</h3>
                <div className="space-y-4">
                  {Object.entries(model.specifications).map(([key, value]) => (
                    <div key={key} className="flex items-center justify-between py-3 border-b border-white/5 last:border-0">
                      <span className="text-white/60 capitalize">{key.replace(/([A-Z])/g, ' $1')}</span>
                      <span className="text-white font-medium">{value}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'features' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="luxury-card">
                  <h3 className="text-lg font-display text-white mb-4">Standard Features</h3>
                  <div className="space-y-3">
                    {model.features.map((f) => (
                      <div key={f} className="flex items-center gap-3">
                        <Star className="w-4 h-4 text-luxury-gold" />
                        <span className="text-white/70">{f}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="luxury-card">
                  <h3 className="text-lg font-display text-white mb-4">Smart Technology</h3>
                  <div className="space-y-3">
                    {model.smartFeatures.map((f) => (
                      <div key={f} className="flex items-center gap-3">
                        <Zap className="w-4 h-4 text-luxury-gold" />
                        <span className="text-white/70">{f}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'pricing' && (
              <div className="luxury-card max-w-2xl">
                <h3 className="text-lg font-display text-white mb-6">Pricing & EMI Calculator</h3>
                <div className="p-6 bg-luxury-gold/5 border border-luxury-gold/20 rounded-xl mb-6">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-white/60">Base Price</span>
                    <span className="text-2xl font-display text-luxury-gold">
                      ₹{model.pricing.startingPrice.toLocaleString()}
                    </span>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="text-white font-medium flex items-center gap-2">
                    <DollarSign className="w-5 h-5 text-luxury-gold" /> EMI Calculator
                  </h4>
                  <div>
                    <label className="text-sm text-white/60 block mb-2">Tenure: {emiMonths} months</label>
                    <input
                      type="range"
                      min="12"
                      max="240"
                      value={emiMonths}
                      onChange={(e) => setEmiMonths(Number(e.target.value))}
                      className="w-full accent-luxury-gold"
                    />
                    <div className="flex justify-between text-xs text-white/40 mt-1">
                      <span>1 year</span>
                      <span>20 years</span>
                    </div>
                  </div>
                  <div className="p-4 bg-white/5 border border-white/10 rounded-xl">
                    <p className="text-sm text-white/60">Estimated EMI</p>
                    <p className="text-2xl font-display text-white">
                      ₹{emiAmount.toLocaleString()}<span className="text-sm text-white/50">/month</span>
                    </p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'customize' && (
              <div className="luxury-card max-w-2xl text-center py-12">
                <h3 className="text-xl font-display text-white mb-4">Customize Your {model.name}</h3>
                <p className="text-white/60 mb-8">
                  Work with our architects to personalize every aspect of your home — from floor plans to finishes.
                </p>
                <Link href="/consultation" className="luxury-button">
                  Start Customization <ArrowRight className="w-5 h-5" />
                </Link>
              </div>
            )}
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

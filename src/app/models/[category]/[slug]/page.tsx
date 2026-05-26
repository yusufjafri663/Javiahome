'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { ArrowRight, ArrowLeft, Bed, Bath, Maximize, Clock, Shield, Zap, Phone, MessageCircle, Download, Calculator } from 'lucide-react';
import { featuredModels, homeCategories } from '@/data/models';
import { useState } from 'react';

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
};

export default function ModelDetailPage() {
  const params = useParams();
  const [activeTab, setActiveTab] = useState('overview');
  const [emiMonths, setEmiMonths] = useState(60);

  const model = featuredModels.find(m => m.slug === params.slug);
  
  if (!model) {
    return (
      <main className="bg-luxury-midnight min-h-screen">
        <Navbar />
        <div className="pt-32 text-center">
          <h1 className="text-4xl font-display text-white">Model Not Found</h1>
          <Link href="/models" className="text-luxury-gold mt-4 inline-block">Back to Models</Link>
        </div>
        <Footer />
      </main>
    );
  }

  const emiAmount = Math.round(model.pricing.startingPrice / emiMonths);
  const category = homeCategories.find(c => c.id === model.category);

  return (
    <main className="bg-luxury-midnight min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-24 pb-0">
        <div className="relative h-[70vh] bg-gradient-to-br from-dark-600 to-dark-800 flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-[12rem] opacity-10">{category?.icon}</div>
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-luxury-midnight via-transparent to-transparent" />
          
          <motion.div initial="hidden" animate="visible" variants={fadeUp} className="relative z-10 text-center px-4">
            <span className="text-luxury-gold text-sm uppercase tracking-[0.3em]">{category?.name}</span>
            <h1 className="text-6xl md:text-8xl font-display text-white mt-4">{model.name}</h1>
            <p className="text-2xl text-white/60 font-light mt-4">{model.tagline}</p>
          </motion.div>

          {/* Back Button */}
          <Link href="/models" className="absolute top-8 left-8 z-20 flex items-center gap-2 text-white/60 hover:text-white transition-colors">
            <ArrowLeft className="w-4 h-4" />
            <span className="text-sm">All Models</span>
          </Link>
        </div>
      </section>

      {/* Quick Specs Bar */}
      <section className="section-padding py-8 border-b border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12">
            <div className="flex items-center gap-2">
              <Maximize className="w-5 h-5 text-luxury-gold" />
              <span className="text-white">{model.specifications.area}</span>
            </div>
            <div className="flex items-center gap-2">
              <Bed className="w-5 h-5 text-luxury-gold" />
              <span className="text-white">{model.specifications.bedrooms} Bedrooms</span>
            </div>
            <div className="flex items-center gap-2">
              <Bath className="w-5 h-5 text-luxury-gold" />
              <span className="text-white">{model.specifications.bathrooms} Bathrooms</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5 text-luxury-gold" />
              <span className="text-white">{model.specifications.deliveryTimeline}</span>
            </div>
            <div className="flex items-center gap-2">
              <Shield className="w-5 h-5 text-luxury-gold" />
              <span className="text-white">{model.specifications.warranty}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Tabs */}
      <section className="section-padding py-4 border-b border-white/5 sticky top-[72px] z-30 bg-luxury-midnight/95 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto">
          <div className="flex gap-1 overflow-x-auto">
            {['overview', 'specifications', 'features', 'pricing', 'customize'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-3 rounded-lg text-sm font-medium whitespace-nowrap transition-all ${
                  activeTab === tab
                    ? 'bg-luxury-gold text-white'
                    : 'text-white/60 hover:text-white hover:bg-white/5'
                }`}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="section-padding py-16">
        <div className="max-w-7xl mx-auto">
          {activeTab === 'overview' && (
            <motion.div initial="hidden" animate="visible" variants={fadeUp} className="grid lg:grid-cols-3 gap-12">
              <div className="lg:col-span-2 space-y-8">
                <div>
                  <h2 className="text-3xl font-display text-white mb-4">About {model.name}</h2>
                  <p className="text-white/60 leading-relaxed text-lg">{model.description}</p>
                </div>

                {/* Image Gallery Placeholder */}
                <div className="grid grid-cols-2 gap-4">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="aspect-[4/3] rounded-xl bg-dark-700 border border-white/5 flex items-center justify-center">
                      <span className="text-white/20 text-sm">Gallery Image {i}</span>
                    </div>
                  ))}
                </div>

                {/* Features Preview */}
                <div>
                  <h3 className="text-xl font-display text-white mb-4">Key Features</h3>
                  <div className="grid grid-cols-2 gap-3">
                    {model.features.map((feature) => (
                      <div key={feature} className="flex items-center gap-3 text-white/60">
                        <div className="w-2 h-2 rounded-full bg-luxury-gold" />
                        {feature}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Sidebar */}
              <div className="space-y-6">
                <div className="luxury-card">
                  <div className="text-center mb-6">
                    <span className="text-white/40 text-sm">Starting at</span>
                    <div className="text-4xl font-display text-luxury-gold mt-1">
                      ₹{(model.pricing.startingPrice / 100000).toFixed(1)}L
                    </div>
                    {model.pricing.emiAvailable && (
                      <p className="text-white/40 text-sm mt-2">
                        EMI from ₹{model.pricing.emiStarting?.toLocaleString()}/mo
                      </p>
                    )}
                  </div>

                  <div className="space-y-3">
                    <Link href="/consultation" className="luxury-button w-full text-center block">
                      Book Consultation
                    </Link>
                    <button className="luxury-button-outline w-full flex items-center justify-center gap-2">
                      <MessageCircle className="w-4 h-4" />
                      WhatsApp Inquiry
                    </button>
                    <button className="w-full py-3 bg-white/5 border border-white/10 rounded-full text-white/60 text-sm hover:bg-white/10 transition-colors flex items-center justify-center gap-2">
                      <Download className="w-4 h-4" />
                      Download Brochure
                    </button>
                    <button className="w-full py-3 bg-white/5 border border-white/10 rounded-full text-white/60 text-sm hover:bg-white/10 transition-colors flex items-center justify-center gap-2">
                      <Phone className="w-4 h-4" />
                      Call Us
                    </button>
                  </div>
                </div>

                {/* Interactive Features */}
                <div className="luxury-card">
                  <h4 className="text-white font-semibold mb-4">Interactive Views</h4>
                  <div className="space-y-3">
                    <button className="w-full py-3 bg-luxury-gold/10 border border-luxury-gold/20 rounded-xl text-luxury-gold text-sm hover:bg-luxury-gold/20 transition-colors">
                      🔄 360° Walkthrough
                    </button>
                    <button className="w-full py-3 bg-luxury-gold/10 border border-luxury-gold/20 rounded-xl text-luxury-gold text-sm hover:bg-luxury-gold/20 transition-colors">
                      📱 AR View
                    </button>
                    <button className="w-full py-3 bg-luxury-gold/10 border border-luxury-gold/20 rounded-xl text-luxury-gold text-sm hover:bg-luxury-gold/20 transition-colors">
                      📐 Floor Plan
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'specifications' && (
            <motion.div initial="hidden" animate="visible" variants={fadeUp} className="max-w-4xl">
              <h2 className="text-3xl font-display text-white mb-8">Technical Specifications</h2>
              <div className="grid md:grid-cols-2 gap-6">
                {Object.entries(model.specifications).map(([key, value]) => (
                  <div key={key} className="luxury-card">
                    <div className="text-white/40 text-xs uppercase tracking-wider mb-1">
                      {key.replace(/([A-Z])/g, ' $1').trim()}
                    </div>
                    <div className="text-white text-lg">
                      {Array.isArray(value) ? value.join(', ') : String(value)}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'features' && (
            <motion.div initial="hidden" animate="visible" variants={fadeUp} className="max-w-4xl">
              <h2 className="text-3xl font-display text-white mb-8">Features & Smart Technology</h2>
              
              <div className="mb-12">
                <h3 className="text-xl text-white mb-4 flex items-center gap-2">
                  <Zap className="w-5 h-5 text-luxury-gold" />
                  Standard Features
                </h3>
                <div className="grid md:grid-cols-2 gap-3">
                  {model.features.map((f) => (
                    <div key={f} className="flex items-center gap-3 p-4 bg-white/5 rounded-xl border border-white/5">
                      <div className="w-2 h-2 bg-luxury-gold rounded-full" />
                      <span className="text-white/70">{f}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-xl text-white mb-4 flex items-center gap-2">
                  <Zap className="w-5 h-5 text-luxury-gold" />
                  Smart Home Features
                </h3>
                <div className="grid md:grid-cols-2 gap-3">
                  {model.smartFeatures.map((f) => (
                    <div key={f} className="flex items-center gap-3 p-4 bg-luxury-gold/5 rounded-xl border border-luxury-gold/10">
                      <div className="w-2 h-2 bg-luxury-gold rounded-full" />
                      <span className="text-white/70">{f}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'pricing' && (
            <motion.div initial="hidden" animate="visible" variants={fadeUp} className="max-w-4xl">
              <h2 className="text-3xl font-display text-white mb-8">Pricing & EMI Calculator</h2>
              
              <div className="grid md:grid-cols-2 gap-8">
                <div className="luxury-card">
                  <h3 className="text-white font-semibold mb-4">Price Breakdown</h3>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center pb-3 border-b border-white/5">
                      <span className="text-white/60">Base Price</span>
                      <span className="text-white font-semibold">₹{(model.pricing.startingPrice / 100000).toFixed(1)}L</span>
                    </div>
                    <div className="flex justify-between items-center pb-3 border-b border-white/5">
                      <span className="text-white/60">Customization (est.)</span>
                      <span className="text-white font-semibold">₹{((model.pricing.customizationExtra || 500000) / 100000).toFixed(1)}L</span>
                    </div>
                    <div className="flex justify-between items-center pb-3 border-b border-white/5">
                      <span className="text-white/60">Site Preparation</span>
                      <span className="text-white/40 text-sm">Varies by location</span>
                    </div>
                    <div className="flex justify-between items-center pt-2">
                      <span className="text-white font-semibold">Total Estimate</span>
                      <span className="text-luxury-gold text-xl font-bold">
                        ₹{((model.pricing.startingPrice + (model.pricing.customizationExtra || 500000)) / 100000).toFixed(1)}L
                      </span>
                    </div>
                  </div>
                </div>

                <div className="luxury-card">
                  <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
                    <Calculator className="w-5 h-5 text-luxury-gold" />
                    EMI Calculator
                  </h3>
                  <div className="space-y-4">
                    <div>
                      <label className="text-white/40 text-xs uppercase tracking-wider">Tenure (Months)</label>
                      <input
                        type="range"
                        min={12}
                        max={240}
                        step={12}
                        value={emiMonths}
                        onChange={(e) => setEmiMonths(Number(e.target.value))}
                        className="w-full mt-2 accent-luxury-gold"
                      />
                      <div className="flex justify-between text-white/40 text-xs mt-1">
                        <span>12 mo</span>
                        <span className="text-luxury-gold font-semibold">{emiMonths} months</span>
                        <span>240 mo</span>
                      </div>
                    </div>
                    <div className="p-4 bg-luxury-gold/5 border border-luxury-gold/20 rounded-xl text-center">
                      <span className="text-white/40 text-xs">Estimated EMI</span>
                      <div className="text-3xl font-display text-luxury-gold mt-1">
                        ₹{emiAmount.toLocaleString()}/mo
                      </div>
                      <p className="text-white/30 text-xs mt-2">*At 8.5% interest rate</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'customize' && (
            <motion.div initial="hidden" animate="visible" variants={fadeUp} className="max-w-4xl text-center">
              <h2 className="text-3xl font-display text-white mb-4">Customize Your {model.name}</h2>
              <p className="text-white/50 mb-8">
                Make it truly yours. Choose from materials, colors, layouts, and smart features.
              </p>
              
              <div className="grid md:grid-cols-3 gap-6 mb-12">
                {['Exterior Materials', 'Interior Finishes', 'Smart Features', 'Layout Options', 'Color Palette', 'Add-ons'].map((item) => (
                  <div key={item} className="luxury-card text-center cursor-pointer hover:border-luxury-gold/50">
                    <div className="text-3xl mb-3">🎨</div>
                    <h4 className="text-white text-sm">{item}</h4>
                  </div>
                ))}
              </div>

              <Link href="/consultation" className="luxury-button inline-flex items-center gap-2">
                Start Customization With Our Team
                <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
          )}
        </div>
      </section>

      <Footer />
    </main>
  );
}

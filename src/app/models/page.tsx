'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { featuredModels, homeCategories } from '@/data/models';
import { Search, Filter, Bed, Bath, Maximize, ChevronRight, ArrowRight } from 'lucide-react';

const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } };

export default function ModelsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const filteredModels = featuredModels.filter((model) => {
    const matchesSearch = model.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      model.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || model.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <main className="bg-dark-900 min-h-screen">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-12 section-padding">
        <div className="max-w-7xl mx-auto">
          <motion.div initial="hidden" animate="visible" variants={fadeUp} transition={{ duration: 0.8 }}>
            <span className="text-luxury-gold text-sm uppercase tracking-widest">Our Collection</span>
            <h1 className="heading-lg text-white mt-4">
              Explore Our <span className="text-gradient">Models</span>
            </h1>
            <p className="text-xl text-white/60 mt-4 max-w-2xl">
              From compact office pods to grand luxury villas — find the perfect modular home for your lifestyle.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filters */}
      <section className="pb-8 section-padding">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="flex flex-col md:flex-row gap-4 items-start md:items-center"
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
              <input
                type="text"
                placeholder="Search models..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="luxury-input !pl-12"
              />
            </div>

            {/* Category Filter */}
            <div className="flex items-center gap-2 flex-wrap">
              <Filter className="w-5 h-5 text-white/40" />
              <button
                onClick={() => setSelectedCategory('all')}
                className={`px-4 py-2 rounded-full text-sm transition-all ${
                  selectedCategory === 'all'
                    ? 'bg-luxury-gold text-white'
                    : 'bg-white/5 border border-white/10 text-white/60 hover:border-luxury-gold/30'
                }`}
              >
                All
              </button>
              {homeCategories.slice(0, 6).map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-4 py-2 rounded-full text-sm transition-all ${
                    selectedCategory === cat.id
                      ? 'bg-luxury-gold text-white'
                      : 'bg-white/5 border border-white/10 text-white/60 hover:border-luxury-gold/30'
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Models Grid */}
      <section className="pb-24 section-padding">
        <div className="max-w-7xl mx-auto">
          {filteredModels.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-white/60 text-lg">No models found matching your criteria.</p>
              <button onClick={() => { setSearchQuery(''); setSelectedCategory('all'); }} className="luxury-button-outline mt-4">
                Clear Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredModels.map((model, index) => (
                <motion.div
                  key={model.id}
                  className="luxury-card group"
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={fadeUp}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <div className="relative h-48 bg-gradient-to-br from-dark-600 to-dark-700 rounded-xl mb-6 overflow-hidden">
                    <div className="absolute inset-0 flex items-center justify-center text-white/20 text-5xl font-display">
                      {model.name.charAt(0)}
                    </div>
                    {model.isNew && (
                      <span className="absolute top-3 right-3 px-2 py-1 bg-luxury-gold text-white text-xs rounded-full">New</span>
                    )}
                  </div>

                  <span className="text-xs text-luxury-gold uppercase tracking-wider">
                    {model.category.replace(/-/g, ' ')}
                  </span>
                  <h3 className="text-xl font-display text-white mt-2 group-hover:text-luxury-gold transition-colors">
                    {model.name}
                  </h3>
                  <p className="text-sm text-white/40 italic">{model.tagline}</p>
                  <p className="text-sm text-white/60 mt-3 line-clamp-2">{model.description}</p>

                  <div className="flex items-center gap-4 mt-4 pt-4 border-t border-white/5">
                    <div className="flex items-center gap-1 text-white/50 text-xs">
                      <Bed className="w-3.5 h-3.5" /> {model.specifications.bedrooms}
                    </div>
                    <div className="flex items-center gap-1 text-white/50 text-xs">
                      <Bath className="w-3.5 h-3.5" /> {model.specifications.bathrooms}
                    </div>
                    <div className="flex items-center gap-1 text-white/50 text-xs">
                      <Maximize className="w-3.5 h-3.5" /> {model.specifications.area}
                    </div>
                  </div>

                  <div className="flex items-center justify-between mt-4">
                    <span className="text-luxury-gold font-display text-lg">
                      ₹{(model.pricing.startingPrice / 100000).toFixed(1)}L
                    </span>
                    <Link
                      href={`/models/${model.category}/${model.slug}`}
                      className="flex items-center gap-1 text-sm text-white/60 hover:text-luxury-gold transition-colors"
                    >
                      Details <ChevronRight className="w-4 h-4" />
                    </Link>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="pb-24 section-padding">
        <div className="max-w-4xl mx-auto text-center luxury-card !p-12">
          <h2 className="text-2xl font-display text-white mb-4">Can&apos;t Find What You&apos;re Looking For?</h2>
          <p className="text-white/60 mb-6">We design custom homes tailored to your exact specifications.</p>
          <Link href="/consultation" className="luxury-button">
            Custom Design Consultation <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  );
}

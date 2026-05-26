'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { ArrowRight, Filter, Search } from 'lucide-react';
import { featuredModels, homeCategories } from '@/data/models';
import { useState } from 'react';

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
};

const stagger = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

export default function ModelsPage() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredModels = featuredModels.filter((model) => {
    const matchesCategory = activeCategory === 'all' || model.category === activeCategory;
    const matchesSearch = model.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      model.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <main className="bg-luxury-midnight min-h-screen">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-16 section-padding">
        <div className="max-w-7xl mx-auto">
          <motion.div initial="hidden" animate="visible" variants={fadeUp}>
            <span className="text-luxury-gold text-sm uppercase tracking-[0.3em]">Our Collection</span>
            <h1 className="heading-xl text-white mt-4 mb-6">
              Modular Home
              <br />
              <span className="text-gradient">Collection</span>
            </h1>
            <p className="text-white/60 text-lg max-w-2xl">
              Explore our complete range of precision-engineered homes. From compact studios 
              to grand villas, find the perfect match for your lifestyle.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filters */}
      <section className="section-padding pb-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row gap-6 items-start lg:items-center justify-between">
            {/* Search */}
            <div className="relative w-full lg:w-80">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
              <input
                type="text"
                placeholder="Search models..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-11 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder:text-white/30 focus:outline-none focus:border-luxury-gold/30"
              />
            </div>

            {/* Category Filter */}
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setActiveCategory('all')}
                className={`px-4 py-2 rounded-full text-sm transition-all ${
                  activeCategory === 'all'
                    ? 'bg-luxury-gold text-white'
                    : 'bg-white/5 text-white/60 hover:bg-white/10'
                }`}
              >
                All Models
              </button>
              {homeCategories.slice(0, 6).map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-4 py-2 rounded-full text-sm transition-all ${
                    activeCategory === cat.id
                      ? 'bg-luxury-gold text-white'
                      : 'bg-white/5 text-white/60 hover:bg-white/10'
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Models Grid */}
      <section className="section-padding pb-32">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={stagger}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {filteredModels.map((model) => (
              <motion.div key={model.id} variants={fadeUp}>
                <Link href={`/models/${model.category}/${model.slug}`}>
                  <div className="group luxury-card overflow-hidden cursor-pointer h-full">
                    <div className="relative h-56 -mx-8 -mt-8 mb-6 overflow-hidden bg-gradient-to-br from-dark-600 to-dark-800">
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="text-6xl opacity-30">
                          {homeCategories.find(c => c.id === model.category)?.icon || '🏠'}
                        </div>
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-t from-dark-900/80 to-transparent" />
                      {model.isNew && (
                        <span className="absolute top-4 right-4 px-3 py-1 bg-luxury-gold text-white text-xs rounded-full">
                          New
                        </span>
                      )}
                      <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
                        <span className="text-xs text-luxury-gold uppercase tracking-wider">
                          {homeCategories.find(c => c.id === model.category)?.name}
                        </span>
                        <span className="text-xs text-white/40">
                          {model.specifications.area}
                        </span>
                      </div>
                    </div>

                    <h3 className="text-2xl font-display text-white mb-1 group-hover:text-luxury-gold transition-colors">
                      {model.name}
                    </h3>
                    <p className="text-luxury-gold/80 text-sm mb-3">{model.tagline}</p>
                    <p className="text-white/50 text-sm line-clamp-2 mb-4">{model.description}</p>

                    <div className="flex flex-wrap gap-2 mb-4">
                      <span className="px-2 py-1 bg-white/5 rounded text-xs text-white/50">
                        {model.specifications.bedrooms} Bed
                      </span>
                      <span className="px-2 py-1 bg-white/5 rounded text-xs text-white/50">
                        {model.specifications.bathrooms} Bath
                      </span>
                      <span className="px-2 py-1 bg-white/5 rounded text-xs text-white/50">
                        {model.specifications.deliveryTimeline}
                      </span>
                      <span className="px-2 py-1 bg-white/5 rounded text-xs text-white/50">
                        {model.specifications.energyRating}
                      </span>
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t border-white/5">
                      <div>
                        <span className="text-white/40 text-xs">Starting at</span>
                        <div className="text-luxury-gold font-semibold">
                          ₹{(model.pricing.startingPrice / 100000).toFixed(1)}L
                        </div>
                      </div>
                      <div className="flex items-center gap-2 text-luxury-gold text-sm opacity-0 group-hover:opacity-100 transition-opacity">
                        View Details
                        <ArrowRight className="w-4 h-4" />
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>

          {filteredModels.length === 0 && (
            <div className="text-center py-20">
              <p className="text-white/40 text-lg">No models found matching your criteria.</p>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </main>
  );
}

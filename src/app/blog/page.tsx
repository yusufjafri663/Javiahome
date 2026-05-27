'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { Calendar, Clock, ArrowRight, BookOpen } from 'lucide-react';

const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } };

const blogPosts = [
  {
    id: '1',
    title: 'The Future of Modular Homes in India: 2025 Trends',
    excerpt: 'Explore how modular construction is transforming India\'s housing landscape with smart technology, sustainability, and speed.',
    category: 'Industry',
    date: '2024-12-15',
    readTime: '8 min',
    featured: true,
  },
  {
    id: '2',
    title: 'Why Smart Homes Are No Longer Optional',
    excerpt: 'AI-driven climate control, security systems, and energy management — the technology making homes intelligent.',
    category: 'Technology',
    date: '2024-12-10',
    readTime: '6 min',
    featured: false,
  },
  {
    id: '3',
    title: '5 Myths About Prefab Homes — Debunked',
    excerpt: 'From durability concerns to design limitations, we address the most common misconceptions about modular construction.',
    category: 'Education',
    date: '2024-12-05',
    readTime: '5 min',
    featured: false,
  },
  {
    id: '4',
    title: 'Inside Our Factory: How a Javea Home is Built',
    excerpt: 'A behind-the-scenes look at our state-of-the-art manufacturing facility and the 200+ quality checkpoints.',
    category: 'Behind the Scenes',
    date: '2024-11-28',
    readTime: '7 min',
    featured: false,
  },
  {
    id: '5',
    title: 'Sustainable Luxury: How We Reduce Waste by 90%',
    excerpt: 'Our commitment to sustainability goes beyond marketing. Here\'s the data behind our eco-friendly practices.',
    category: 'Sustainability',
    date: '2024-11-20',
    readTime: '6 min',
    featured: false,
  },
  {
    id: '6',
    title: 'Client Story: The Sharma Family\'s Aurora Villa',
    excerpt: 'From consultation to handover in 14 weeks — how the Sharma family built their dream luxury home.',
    category: 'Client Stories',
    date: '2024-11-15',
    readTime: '10 min',
    featured: false,
  },
];

export default function BlogPage() {
  const featuredPost = blogPosts.find((p) => p.featured);
  const regularPosts = blogPosts.filter((p) => !p.featured);

  return (
    <main className="bg-dark-900 min-h-screen">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-12 section-padding">
        <div className="max-w-7xl mx-auto">
          <motion.div initial="hidden" animate="visible" variants={fadeUp} transition={{ duration: 0.8 }}>
            <span className="text-luxury-gold text-sm uppercase tracking-widest">Blog & Insights</span>
            <h1 className="heading-lg text-white mt-4">
              Design <span className="text-gradient">Journal</span>
            </h1>
            <p className="text-xl text-white/60 mt-4 max-w-2xl">
              Insights on modular construction, smart home technology, sustainability, and luxury living.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Featured Post */}
      {featuredPost && (
        <section className="pb-16 section-padding">
          <div className="max-w-7xl mx-auto">
            <motion.div
              className="luxury-card !p-0 overflow-hidden grid grid-cols-1 lg:grid-cols-2"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
            >
              <div className="h-64 lg:h-auto bg-gradient-to-br from-dark-600 to-dark-700 flex items-center justify-center">
                <BookOpen className="w-16 h-16 text-white/10" />
              </div>
              <div className="p-8 lg:p-12">
                <span className="inline-block px-3 py-1 bg-luxury-gold/10 border border-luxury-gold/30 text-luxury-gold text-xs rounded-full mb-4">
                  Featured
                </span>
                <h2 className="text-2xl font-display text-white mb-4">{featuredPost.title}</h2>
                <p className="text-white/60 mb-6">{featuredPost.excerpt}</p>
                <div className="flex items-center gap-4 text-sm text-white/40 mb-6">
                  <span className="flex items-center gap-1"><Calendar className="w-4 h-4" /> {featuredPost.date}</span>
                  <span className="flex items-center gap-1"><Clock className="w-4 h-4" /> {featuredPost.readTime}</span>
                </div>
                <button className="luxury-button-outline text-sm !px-6 !py-3">
                  Read Article <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          </div>
        </section>
      )}

      {/* Blog Grid */}
      <section className="pb-24 section-padding">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {regularPosts.map((post, index) => (
              <motion.article
                key={post.id}
                className="luxury-card group cursor-pointer"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="h-40 bg-gradient-to-br from-dark-600 to-dark-700 rounded-xl mb-6 flex items-center justify-center">
                  <BookOpen className="w-10 h-10 text-white/10" />
                </div>
                <span className="text-xs text-luxury-gold uppercase tracking-wider">{post.category}</span>
                <h3 className="text-lg font-display text-white mt-2 group-hover:text-luxury-gold transition-colors">
                  {post.title}
                </h3>
                <p className="text-sm text-white/60 mt-3 line-clamp-2">{post.excerpt}</p>
                <div className="flex items-center gap-4 mt-4 pt-4 border-t border-white/5 text-xs text-white/40">
                  <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" /> {post.date}</span>
                  <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {post.readTime}</span>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

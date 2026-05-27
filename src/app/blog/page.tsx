'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Clock, ArrowRight } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

const featured = {
  category: 'Innovation',
  title: 'The Future of Housing: How Modular Construction is Changing Everything',
  excerpt: 'Discover how precision-engineered modular homes are disrupting traditional construction, delivering luxury faster, greener, and smarter than ever before.',
  date: 'Nov 15, 2024',
  readTime: '8 min read',
};

const posts = [
  { category: 'Design', title: '5 Interior Trends for Modern Modular Homes', excerpt: 'From biophilic design to smart minimalism, explore the trends shaping contemporary modular interiors.', date: 'Nov 10, 2024', readTime: '5 min' },
  { category: 'Sustainability', title: 'Net Zero Living: A Complete Guide', excerpt: 'Everything you need to know about achieving net-zero energy consumption in your new home.', date: 'Nov 5, 2024', readTime: '6 min' },
  { category: 'Process', title: 'Inside Our Smart Factory: A Virtual Tour', excerpt: 'Take a behind-the-scenes look at how Javea Homes are manufactured with precision engineering.', date: 'Oct 28, 2024', readTime: '4 min' },
  { category: 'Lifestyle', title: 'Why Families Are Choosing Modular', excerpt: 'From faster build times to superior quality control, families share why they chose Javea Home.', date: 'Oct 20, 2024', readTime: '7 min' },
];

export default function BlogPage() {
  return (
    <main className="bg-midnight min-h-screen">
      <Navbar />

      <section className="pt-40 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h1 className="text-5xl md:text-6xl font-serif font-light">
              Our <span className="text-gold">Journal</span>
            </h1>
            <p className="mt-4 text-white/60 max-w-xl mx-auto">
              Insights, innovations, and inspiration from the world of luxury modular living.
            </p>
          </motion.div>

          {/* Featured Post */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-16"
          >
            <div className="bg-surface border border-surface-border rounded-3xl p-10 md:p-14 hover:border-gold/30 transition-all duration-500">
              <span className="px-3 py-1 text-xs bg-gold/10 text-gold rounded-full border border-gold/20">{featured.category}</span>
              <h2 className="mt-6 text-3xl md:text-4xl font-serif text-white leading-tight">{featured.title}</h2>
              <p className="mt-4 text-white/60 max-w-2xl leading-relaxed">{featured.excerpt}</p>
              <div className="mt-6 flex items-center gap-4 text-sm text-white/40">
                <span>{featured.date}</span>
                <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {featured.readTime}</span>
              </div>
              <Link href="#" className="mt-6 inline-flex items-center gap-2 text-gold hover:text-gold-light transition-colors">
                Read Article <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>

          {/* Posts Grid */}
          <div className="grid md:grid-cols-2 gap-8">
            {posts.map((post, i) => (
              <motion.div
                key={post.title}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="bg-surface border border-surface-border rounded-2xl p-8 hover:border-gold/30 transition-all duration-500"
              >
                <span className="px-3 py-1 text-xs bg-gold/10 text-gold rounded-full border border-gold/20">{post.category}</span>
                <h3 className="mt-4 text-xl font-serif text-white">{post.title}</h3>
                <p className="mt-3 text-sm text-white/60 leading-relaxed">{post.excerpt}</p>
                <div className="mt-4 flex items-center gap-4 text-xs text-white/40">
                  <span>{post.date}</span>
                  <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {post.readTime}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

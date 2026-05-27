'use client';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Calendar, Clock } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const featured = { title: 'The Future of Modular Construction in India', excerpt: 'How factory-built homes are revolutionizing the Indian housing market with faster delivery, better quality, and sustainable practices that benefit both homeowners and the planet.', category: 'Industry', date: 'Dec 12, 2024', readTime: '8 min' };

const posts = [
  { title: '5 Reasons to Choose Modular Over Traditional', excerpt: 'Discover why more families are switching to precision-engineered modular homes for speed, quality, and value.', category: 'Education', date: 'Dec 8, 2024', readTime: '5 min' },
  { title: 'Smart Home Integration Guide', excerpt: 'Everything you need to know about integrating IoT and smart systems into your new modular home.', category: 'Technology', date: 'Dec 3, 2024', readTime: '6 min' },
  { title: 'Sustainability Report 2024', excerpt: 'Our annual breakdown of environmental impact metrics and the steps toward net-zero manufacturing.', category: 'Sustainability', date: 'Nov 28, 2024', readTime: '10 min' },
  { title: 'Client Story: The Mehta Family Villa', excerpt: 'How a Mumbai family got their dream 4BHK villa delivered and installed in just 14 weeks.', category: 'Stories', date: 'Nov 20, 2024', readTime: '4 min' },
];

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-[#080810] text-white">
      <Navbar />
      <section className="pt-32 pb-24">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
            <p className="text-[#C9A96E] text-sm uppercase tracking-[0.3em] mb-4">Blog</p>
            <h1 className="font-serif text-4xl md:text-5xl">Insights & Stories</h1>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="glass rounded-2xl p-8 md:p-12 mb-12">
            <span className="px-3 py-1 rounded-full bg-[#C9A96E]/10 text-[#C9A96E] text-xs">{featured.category}</span>
            <h2 className="font-serif text-2xl md:text-3xl mt-4 mb-3">{featured.title}</h2>
            <p className="text-white/50 mb-6 max-w-2xl">{featured.excerpt}</p>
            <div className="flex items-center gap-4 text-xs text-white/40">
              <span className="flex items-center gap-1"><Calendar className="w-3 h-3" />{featured.date}</span>
              <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{featured.readTime}</span>
            </div>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6">
            {posts.map(p => (
              <motion.div key={p.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="glass glass-hover rounded-2xl p-6">
                <span className="px-3 py-1 rounded-full bg-white/5 text-white/60 text-xs">{p.category}</span>
                <h3 className="font-serif text-xl mt-4 mb-2">{p.title}</h3>
                <p className="text-white/40 text-sm mb-4">{p.excerpt}</p>
                <div className="flex items-center gap-4 text-xs text-white/40">
                  <span className="flex items-center gap-1"><Calendar className="w-3 h-3" />{p.date}</span>
                  <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{p.readTime}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}

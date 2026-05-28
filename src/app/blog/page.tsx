'use client';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const featured = {
  title: 'THE FUTURE OF MODULAR CONSTRUCTION IN EUROPE',
  excerpt: 'How precision manufacturing is reshaping residential architecture across the Mediterranean and beyond.',
  date: 'Nov 2024',
  readTime: '8 min read',
};

const posts = [
  { title: 'Why Factory-Built Homes Outperform Traditional', date: 'Oct 2024', readTime: '5 min', category: 'Engineering' },
  { title: 'Sustainability Report: Our 2024 Impact Numbers', date: 'Sep 2024', readTime: '4 min', category: 'Sustainability' },
  { title: 'Smart Home Integration: What Comes Standard', date: 'Aug 2024', readTime: '6 min', category: 'Technology' },
  { title: 'Choosing the Right Model for Your Lifestyle', date: 'Jul 2024', readTime: '7 min', category: 'Guide' },
];

export default function BlogPage() {
  return (
    <>
      <Navbar />
      <main className="pt-[72px]">
        <section className="py-24 bg-canvas">
          <div className="max-w-7xl mx-auto px-6">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
              <p className="mono-label mb-4">Knowledge Base</p>
              <h1 className="display-text text-[48px] md:text-[80px] text-ink">INSIGHTS</h1>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="card-dark p-10 md:p-16 mt-12">
              <p className="mono-label text-fog mb-4">{featured.date} • {featured.readTime}</p>
              <h2 className="display-text text-[32px] md:text-[48px] text-paper mb-4">{featured.title}</h2>
              <p className="text-fog text-[16px] max-w-[600px] mb-8">{featured.excerpt}</p>
              <span className="inline-flex items-center gap-2 text-paper text-[14px] font-medium">
                Read Article <ArrowRight size={14} />
              </span>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-6 mt-8">
              {posts.map((post, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.05 }} className="card-light p-8">
                  <p className="mono-label mb-3">{post.category} • {post.date}</p>
                  <h3 className="text-ink text-[18px] font-medium mb-3">{post.title}</h3>
                  <div className="flex items-center justify-between">
                    <span className="text-ash text-[13px]">{post.readTime}</span>
                    <ArrowRight size={16} className="text-ink" />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

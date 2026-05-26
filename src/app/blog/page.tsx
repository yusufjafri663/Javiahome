'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { Clock, ArrowRight } from 'lucide-react';

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
};

const stagger = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const blogPosts = [
  {
    id: '1',
    title: 'The Future of Housing: Why Modular Is The Answer',
    excerpt: 'Explore how modular construction is revolutionizing the housing industry with faster delivery, better quality, and sustainable practices.',
    category: 'Industry',
    readTime: '8 min',
    date: 'Mar 15, 2024',
    featured: true,
  },
  {
    id: '2',
    title: 'Inside Our Factory: 200+ Quality Checkpoints Explained',
    excerpt: 'Take a behind-the-scenes look at how every Javea Home module passes through our rigorous quality assurance process.',
    category: 'Quality',
    readTime: '6 min',
    date: 'Mar 10, 2024',
    featured: false,
  },
  {
    id: '3',
    title: '5 Smart Home Features That Will Change Your Life',
    excerpt: 'From AI climate control to predictive maintenance, discover the smart features that come standard in our homes.',
    category: 'Technology',
    readTime: '5 min',
    date: 'Mar 05, 2024',
    featured: false,
  },
  {
    id: '4',
    title: 'Sustainable Living: How Our Homes Reduce Your Carbon Footprint by 60%',
    excerpt: 'Learn about the eco-friendly materials, energy systems, and design principles that make Javea Homes truly green.',
    category: 'Sustainability',
    readTime: '7 min',
    date: 'Feb 28, 2024',
    featured: false,
  },
  {
    id: '5',
    title: 'Client Story: How the Sharma Family Got Their Dream Villa in 14 Weeks',
    excerpt: 'A real client journey from first consultation to move-in day. See how the process unfolded.',
    category: 'Stories',
    readTime: '10 min',
    date: 'Feb 20, 2024',
    featured: false,
  },
  {
    id: '6',
    title: 'Modular vs Traditional: A Complete Cost Comparison',
    excerpt: 'Breaking down the real costs of modular construction versus traditional building methods in India.',
    category: 'Finance',
    readTime: '9 min',
    date: 'Feb 15, 2024',
    featured: false,
  },
];

export default function BlogPage() {
  return (
    <main className="bg-luxury-midnight min-h-screen">
      <Navbar />

      <section className="pt-32 pb-20 section-padding">
        <div className="max-w-7xl mx-auto">
          <motion.div initial="hidden" animate="visible" variants={fadeUp} className="mb-16">
            <span className="text-luxury-gold text-sm uppercase tracking-[0.3em]">Blog</span>
            <h1 className="heading-lg text-white mt-4 mb-4">Insights & Stories</h1>
            <p className="text-white/60 max-w-2xl">
              Expert insights on modular construction, sustainable living, design trends, and client stories.
            </p>
          </motion.div>

          {/* Featured Post */}
          {blogPosts.filter(p => p.featured).map((post) => (
            <motion.div key={post.id} initial="hidden" animate="visible" variants={fadeUp} className="mb-12">
              <div className="luxury-card lg:flex gap-8 items-center">
                <div className="lg:w-1/2 aspect-video rounded-xl bg-gradient-to-br from-dark-600 to-dark-800 flex items-center justify-center mb-6 lg:mb-0">
                  <span className="text-white/10 text-6xl">📰</span>
                </div>
                <div className="lg:w-1/2">
                  <span className="text-luxury-gold text-xs uppercase tracking-wider">{post.category}</span>
                  <h2 className="text-2xl font-display text-white mt-2 mb-3">{post.title}</h2>
                  <p className="text-white/50 mb-4">{post.excerpt}</p>
                  <div className="flex items-center gap-4 text-white/30 text-sm mb-4">
                    <span>{post.date}</span>
                    <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{post.readTime}</span>
                  </div>
                  <Link href={`/blog/${post.id}`} className="text-luxury-gold flex items-center gap-2 hover:gap-3 transition-all text-sm font-medium">
                    Read Article <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}

          {/* All Posts Grid */}
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.filter(p => !p.featured).map((post) => (
              <motion.div key={post.id} variants={fadeUp}>
                <div className="luxury-card h-full flex flex-col">
                  <div className="h-48 -mx-8 -mt-8 mb-6 rounded-t-2xl bg-gradient-to-br from-dark-600 to-dark-800 flex items-center justify-center">
                    <span className="text-white/10 text-4xl">📰</span>
                  </div>
                  <span className="text-luxury-gold text-xs uppercase tracking-wider">{post.category}</span>
                  <h3 className="text-lg font-display text-white mt-2 mb-2">{post.title}</h3>
                  <p className="text-white/50 text-sm flex-1">{post.excerpt}</p>
                  <div className="flex items-center justify-between mt-4 pt-4 border-t border-white/5">
                    <span className="text-white/30 text-xs">{post.date}</span>
                    <span className="text-white/30 text-xs flex items-center gap-1">
                      <Clock className="w-3 h-3" />{post.readTime}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

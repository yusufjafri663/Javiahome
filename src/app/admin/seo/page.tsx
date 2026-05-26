'use client';

import { motion } from 'framer-motion';
import AdminLayout from '@/components/layout/AdminLayout';
import { Search, TrendingUp, AlertTriangle, CheckCircle, Globe, FileText, Zap } from 'lucide-react';

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const stagger = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const seoScores = [
  { page: 'Home Page', score: 94, issues: 1, status: 'good' },
  { page: 'Models - Aurora', score: 88, issues: 3, status: 'good' },
  { page: 'About Page', score: 92, issues: 2, status: 'good' },
  { page: 'Blog - Future of Housing', score: 78, issues: 5, status: 'warning' },
  { page: 'Contact Page', score: 96, issues: 0, status: 'excellent' },
  { page: 'Process Page', score: 72, issues: 6, status: 'warning' },
];

const keywords = [
  { keyword: 'modular homes india', position: 3, change: '+2', volume: '12,100' },
  { keyword: 'prefab luxury villa', position: 5, change: '+1', volume: '8,400' },
  { keyword: 'smart modular homes', position: 2, change: '0', volume: '6,200' },
  { keyword: 'tiny homes bangalore', position: 1, change: '+3', volume: '4,800' },
  { keyword: 'office pods india', position: 4, change: '-1', volume: '3,600' },
  { keyword: 'farm house modular', position: 7, change: '+4', volume: '2,900' },
];

export default function SEOPage() {
  return (
    <AdminLayout>
      <motion.div initial="hidden" animate="visible" variants={stagger}>
        <motion.div variants={fadeUp} className="mb-8">
          <h1 className="text-3xl font-display text-white mb-2">SEO Management</h1>
          <p className="text-white/50">Optimize search visibility and organic traffic.</p>
        </motion.div>

        {/* SEO Score Overview */}
        <motion.div variants={fadeUp} className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {[
            { label: 'Overall SEO Score', value: '87/100', icon: Search, color: 'text-emerald-400' },
            { label: 'Indexed Pages', value: '24/24', icon: Globe, color: 'text-blue-400' },
            { label: 'Page Speed', value: '92', icon: Zap, color: 'text-luxury-gold' },
            { label: 'Total Keywords', value: '142', icon: TrendingUp, color: 'text-purple-400' },
          ].map((stat) => (
            <div key={stat.label} className="luxury-card">
              <stat.icon className={`w-5 h-5 ${stat.color} mb-3`} />
              <div className="text-2xl font-bold text-white">{stat.value}</div>
              <div className="text-white/40 text-sm">{stat.label}</div>
            </div>
          ))}
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Page SEO Scores */}
          <motion.div variants={fadeUp}>
            <div className="luxury-card">
              <h3 className="text-lg font-semibold text-white mb-6">Page SEO Health</h3>
              <div className="space-y-3">
                {seoScores.map((page) => (
                  <div key={page.page} className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                    <div className="flex items-center gap-3">
                      {page.status === 'excellent' ? (
                        <CheckCircle className="w-4 h-4 text-emerald-400" />
                      ) : page.status === 'good' ? (
                        <CheckCircle className="w-4 h-4 text-blue-400" />
                      ) : (
                        <AlertTriangle className="w-4 h-4 text-orange-400" />
                      )}
                      <div>
                        <p className="text-white text-sm">{page.page}</p>
                        <p className="text-white/30 text-xs">{page.issues} issues</p>
                      </div>
                    </div>
                    <div className={`text-lg font-bold ${
                      page.score >= 90 ? 'text-emerald-400' : page.score >= 80 ? 'text-blue-400' : 'text-orange-400'
                    }`}>
                      {page.score}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Keyword Rankings */}
          <motion.div variants={fadeUp}>
            <div className="luxury-card">
              <h3 className="text-lg font-semibold text-white mb-6">Keyword Rankings</h3>
              <div className="space-y-3">
                {keywords.map((kw) => (
                  <div key={kw.keyword} className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                    <div>
                      <p className="text-white text-sm">{kw.keyword}</p>
                      <p className="text-white/30 text-xs">Vol: {kw.volume}/mo</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className={`text-xs ${
                        kw.change.startsWith('+') ? 'text-emerald-400' : 
                        kw.change === '0' ? 'text-white/40' : 'text-red-400'
                      }`}>
                        {kw.change}
                      </span>
                      <div className="w-8 h-8 rounded-full bg-luxury-gold/20 flex items-center justify-center">
                        <span className="text-luxury-gold text-xs font-bold">#{kw.position}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* SEO Tools */}
        <motion.div variants={fadeUp} className="mt-8 grid md:grid-cols-3 gap-6">
          {[
            { title: 'Meta Tags Editor', desc: 'Edit title, description, and OG tags for all pages', icon: FileText },
            { title: 'Sitemap Generator', desc: 'Auto-generate and submit XML sitemap', icon: Globe },
            { title: 'Schema Markup', desc: 'Add structured data for rich results', icon: Search },
          ].map((tool) => (
            <div key={tool.title} className="luxury-card cursor-pointer hover:border-luxury-gold/50 transition-all">
              <tool.icon className="w-6 h-6 text-luxury-gold mb-3" />
              <h4 className="text-white font-medium mb-1">{tool.title}</h4>
              <p className="text-white/40 text-sm">{tool.desc}</p>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </AdminLayout>
  );
}

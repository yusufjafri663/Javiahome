'use client';

import { motion } from 'framer-motion';
import AdminLayout from '@/components/layout/AdminLayout';
import { Globe, TrendingUp, Search, ArrowUpRight, ArrowDownRight, CheckCircle, AlertCircle } from 'lucide-react';

const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } };

const seoScores = [
  { page: 'Home Page', url: '/', score: 95, status: 'Excellent' },
  { page: 'Models Catalog', url: '/models', score: 88, status: 'Good' },
  { page: 'About Us', url: '/about', score: 82, status: 'Good' },
  { page: 'Blog', url: '/blog', score: 76, status: 'Needs Work' },
  { page: 'Contact', url: '/contact', score: 91, status: 'Excellent' },
  { page: 'Process', url: '/process', score: 85, status: 'Good' },
];

const keywordRankings = [
  { keyword: 'luxury modular homes india', position: 3, change: 2, volume: '2,400' },
  { keyword: 'prefab homes bangalore', position: 1, change: 0, volume: '1,900' },
  { keyword: 'modular villa india', position: 5, change: -1, volume: '1,200' },
  { keyword: 'smart homes prefabricated', position: 4, change: 3, volume: '890' },
  { keyword: 'tiny homes india price', position: 2, change: 1, volume: '3,100' },
  { keyword: 'factory built homes', position: 7, change: -2, volume: '720' },
  { keyword: 'modular home cost india', position: 6, change: 4, volume: '2,800' },
];

const seoIssues = [
  { type: 'warning', message: 'Blog page missing meta description', page: '/blog' },
  { type: 'info', message: '3 images missing alt text on Gallery page', page: '/gallery' },
  { type: 'warning', message: 'H1 tag missing on FAQ page', page: '/faq' },
  { type: 'success', message: 'All core pages have structured data', page: 'All' },
  { type: 'success', message: 'Sitemap is up to date', page: 'sitemap.xml' },
];

export default function SEOPage() {
  return (
    <AdminLayout>
      <div className="space-y-8">
        {/* Header */}
        <motion.div initial="hidden" animate="visible" variants={fadeUp}>
          <h1 className="text-2xl font-display text-white">SEO Management</h1>
          <p className="text-white/50 mt-1">Search engine optimization scores and keyword rankings</p>
        </motion.div>

        {/* Overall Stats */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          transition={{ delay: 0.1 }}
        >
          <div className="luxury-card !p-6 text-center">
            <Globe className="w-8 h-8 text-luxury-gold mx-auto mb-3" />
            <p className="text-3xl font-display text-white">87</p>
            <p className="text-sm text-white/50">Average SEO Score</p>
          </div>
          <div className="luxury-card !p-6 text-center">
            <TrendingUp className="w-8 h-8 text-green-400 mx-auto mb-3" />
            <p className="text-3xl font-display text-white">12</p>
            <p className="text-sm text-white/50">Keywords in Top 10</p>
          </div>
          <div className="luxury-card !p-6 text-center">
            <Search className="w-8 h-8 text-blue-400 mx-auto mb-3" />
            <p className="text-3xl font-display text-white">4,520</p>
            <p className="text-sm text-white/50">Organic Visitors/mo</p>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Page SEO Scores */}
          <motion.div
            className="luxury-card"
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            transition={{ delay: 0.2 }}
          >
            <h3 className="text-lg font-display text-white mb-6">Page SEO Scores</h3>
            <div className="space-y-4">
              {seoScores.map((page) => (
                <div key={page.url} className="flex items-center gap-4">
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm text-white">{page.page}</span>
                      <span className={`text-sm font-medium ${
                        page.score >= 90 ? 'text-green-400' :
                        page.score >= 80 ? 'text-yellow-400' : 'text-red-400'
                      }`}>{page.score}/100</span>
                    </div>
                    <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full ${
                          page.score >= 90 ? 'bg-green-400' :
                          page.score >= 80 ? 'bg-yellow-400' : 'bg-red-400'
                        }`}
                        style={{ width: `${page.score}%` }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* SEO Issues */}
          <motion.div
            className="luxury-card"
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            transition={{ delay: 0.3 }}
          >
            <h3 className="text-lg font-display text-white mb-6">Issues & Recommendations</h3>
            <div className="space-y-3">
              {seoIssues.map((issue, index) => (
                <div key={index} className="flex items-start gap-3 p-3 bg-white/[0.02] rounded-xl">
                  {issue.type === 'success' ? (
                    <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                  ) : (
                    <AlertCircle className={`w-5 h-5 flex-shrink-0 mt-0.5 ${issue.type === 'warning' ? 'text-yellow-400' : 'text-blue-400'}`} />
                  )}
                  <div>
                    <p className="text-sm text-white/80">{issue.message}</p>
                    <p className="text-xs text-white/40 mt-1">{issue.page}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Keyword Rankings */}
        <motion.div
          className="luxury-card"
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          transition={{ delay: 0.4 }}
        >
          <h3 className="text-lg font-display text-white mb-6">Keyword Rankings</h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/5">
                  <th className="text-left text-xs text-white/40 font-medium py-3 px-4">Keyword</th>
                  <th className="text-left text-xs text-white/40 font-medium py-3 px-4">Position</th>
                  <th className="text-left text-xs text-white/40 font-medium py-3 px-4">Change</th>
                  <th className="text-left text-xs text-white/40 font-medium py-3 px-4">Search Volume</th>
                </tr>
              </thead>
              <tbody>
                {keywordRankings.map((kw) => (
                  <tr key={kw.keyword} className="border-b border-white/5 last:border-0">
                    <td className="py-3 px-4 text-sm text-white">{kw.keyword}</td>
                    <td className="py-3 px-4">
                      <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-luxury-gold/10 text-luxury-gold text-sm font-medium">
                        {kw.position}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <span className={`flex items-center gap-1 text-sm ${kw.change > 0 ? 'text-green-400' : kw.change < 0 ? 'text-red-400' : 'text-white/40'}`}>
                        {kw.change > 0 ? <ArrowUpRight className="w-3 h-3" /> : kw.change < 0 ? <ArrowDownRight className="w-3 h-3" /> : null}
                        {kw.change > 0 ? `+${kw.change}` : kw.change === 0 ? '—' : kw.change}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-sm text-white/60">{kw.volume}/mo</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </AdminLayout>
  );
}

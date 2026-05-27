'use client';

import { motion } from 'framer-motion';
import { TrendingUp, AlertCircle, CheckCircle } from 'lucide-react';
import AdminShell from '@/components/AdminShell';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

const pageHealth = [
  { page: 'Homepage', score: 95, status: 'Excellent' },
  { page: 'Models', score: 88, status: 'Good' },
  { page: 'About', score: 92, status: 'Excellent' },
  { page: 'Blog', score: 76, status: 'Needs Work' },
  { page: 'Contact', score: 84, status: 'Good' },
];

const keywords = [
  { keyword: 'modular homes india', position: 3, change: '+2', volume: '8,100' },
  { keyword: 'luxury modular homes', position: 5, change: '+1', volume: '4,400' },
  { keyword: 'prefab homes bangalore', position: 2, change: '0', volume: '2,900' },
  { keyword: 'sustainable homes india', position: 7, change: '+3', volume: '3,600' },
  { keyword: 'modular home cost india', position: 4, change: '-1', volume: '6,200' },
];

export default function SEOPage() {
  return (
    <AdminShell>
      <div className="space-y-8">
        <div>
          <h1 className="text-2xl font-serif text-white">SEO Management</h1>
          <p className="text-white/50 text-sm mt-1">Monitor search rankings and site health.</p>
        </div>

        {/* Overall Score */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="bg-surface border border-gold/20 rounded-xl p-8 text-center"
        >
          <div className="text-6xl font-serif text-gold">87</div>
          <div className="text-white/50 mt-2">Overall SEO Score</div>
          <div className="flex items-center justify-center gap-2 mt-3 text-sm text-green-400">
            <TrendingUp className="w-4 h-4" /> +5 from last month
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Page Health */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-surface border border-surface-border rounded-xl p-6"
          >
            <h2 className="text-lg font-serif text-white mb-6">Page Health</h2>
            <div className="space-y-4">
              {pageHealth.map((page) => (
                <div key={page.page} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    {page.score >= 90 ? (
                      <CheckCircle className="w-4 h-4 text-green-400" />
                    ) : page.score >= 80 ? (
                      <CheckCircle className="w-4 h-4 text-gold" />
                    ) : (
                      <AlertCircle className="w-4 h-4 text-orange-400" />
                    )}
                    <span className="text-sm text-white/70">{page.page}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-24 h-2 bg-surface-border rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full ${page.score >= 90 ? 'bg-green-400' : page.score >= 80 ? 'bg-gold' : 'bg-orange-400'}`}
                        style={{ width: `${page.score}%` }}
                      />
                    </div>
                    <span className="text-xs text-white/50 w-8">{page.score}</span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Keyword Rankings */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.5, delay: 0.3 }}
            className="bg-surface border border-surface-border rounded-xl p-6"
          >
            <h2 className="text-lg font-serif text-white mb-6">Keyword Rankings</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-surface-border">
                    <th className="text-left py-2 text-white/40 font-normal">Keyword</th>
                    <th className="text-left py-2 text-white/40 font-normal">Pos</th>
                    <th className="text-left py-2 text-white/40 font-normal">Vol</th>
                  </tr>
                </thead>
                <tbody>
                  {keywords.map((kw) => (
                    <tr key={kw.keyword} className="border-b border-surface-border/50">
                      <td className="py-2 text-white/70">{kw.keyword}</td>
                      <td className="py-2">
                        <span className="text-gold font-medium">#{kw.position}</span>
                        <span className={`ml-2 text-xs ${kw.change.startsWith('+') ? 'text-green-400' : kw.change === '0' ? 'text-white/30' : 'text-red-400'}`}>
                          {kw.change}
                        </span>
                      </td>
                      <td className="py-2 text-white/50">{kw.volume}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        </div>
      </div>
    </AdminShell>
  );
}

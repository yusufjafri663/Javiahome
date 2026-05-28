'use client';
import { motion } from 'framer-motion';
import { Globe, CheckCircle, TrendingUp } from 'lucide-react';
import AdminShell from '@/components/AdminShell';

const pages = [
  { url: '/', title: 'Homepage', score: 94, status: 'healthy' },
  { url: '/models', title: 'Models', score: 88, status: 'healthy' },
  { url: '/about', title: 'About', score: 82, status: 'healthy' },
  { url: '/blog', title: 'Blog', score: 72, status: 'warning' },
  { url: '/contact', title: 'Contact', score: 68, status: 'warning' },
  { url: '/faq', title: 'FAQ', score: 91, status: 'healthy' },
];

const keywords = [
  { keyword: 'modular homes spain', position: 3, volume: '2.4K', change: '+2' },
  { keyword: 'prefab homes javea', position: 1, volume: '890', change: '—' },
  { keyword: 'precision engineered homes', position: 5, volume: '1.2K', change: '+1' },
  { keyword: 'smart modular homes', position: 8, volume: '3.1K', change: '+3' },
  { keyword: 'factory built homes europe', position: 12, volume: '1.8K', change: '-1' },
  { keyword: 'sustainable prefab housing', position: 6, volume: '2.0K', change: '+4' },
];

export default function SEOPage() {
  return (
    <AdminShell>
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
        <h1 className="text-ink text-[24px] font-medium mb-6">SEO Dashboard</h1>

        <div className="card-light p-8 mb-8 flex items-center gap-6">
          <div className="w-20 h-20 rounded-full border-4 border-accent flex items-center justify-center">
            <span className="text-ink text-[24px] font-medium">86</span>
          </div>
          <div>
            <p className="text-ink text-[18px] font-medium">Overall SEO Score</p>
            <p className="text-ash text-[14px] mt-1">Good performance. 3 pages need attention.</p>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-4 mb-8">
          <div className="card-light p-6">
            <h2 className="text-ink text-[16px] font-medium mb-4">Page Health</h2>
            <div className="space-y-3">
              {pages.map((p, i) => (
                <div key={i} className="flex items-center justify-between py-2 border-b border-canvas">
                  <div className="flex items-center gap-2">
                    <span className={`w-2 h-2 rounded-full ${p.status === 'healthy' ? 'bg-accent' : 'bg-alert'}`} />
                    <span className="text-ink text-[13px] font-medium">{p.title}</span>
                    <span className="text-fog text-[12px]">{p.url}</span>
                  </div>
                  <span className="text-ink text-[13px] font-medium">{p.score}/100</span>
                </div>
              ))}
            </div>
          </div>

          <div className="card-light p-6">
            <h2 className="text-ink text-[16px] font-medium mb-4">Keyword Rankings</h2>
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-canvas">
                  <th className="text-left py-2 mono-label">Keyword</th>
                  <th className="text-left py-2 mono-label">Pos</th>
                  <th className="text-left py-2 mono-label">Vol</th>
                  <th className="text-left py-2 mono-label">Δ</th>
                </tr>
              </thead>
              <tbody>
                {keywords.map((kw, i) => (
                  <tr key={i} className="border-b border-canvas">
                    <td className="py-2 text-ink text-[13px]">{kw.keyword}</td>
                    <td className="py-2 text-ink font-medium">{kw.position}</td>
                    <td className="py-2 text-ash">{kw.volume}</td>
                    <td className={`py-2 text-[12px] font-medium ${kw.change.startsWith('+') ? 'text-ink' : kw.change.startsWith('-') ? 'text-fog' : 'text-ash'}`}>{kw.change}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </motion.div>
    </AdminShell>
  );
}

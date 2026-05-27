'use client';
import { motion } from 'framer-motion';
import { Search, Globe, Zap, Target, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import AdminShell from '@/components/AdminShell';

const stats = [
  { label: 'SEO Score', val: '87', icon: Target },
  { label: 'Indexed Pages', val: '24/24', icon: Globe },
  { label: 'Page Speed', val: '92', icon: Zap },
  { label: 'Keywords Ranked', val: '142', icon: Search },
];

const pageHealth = [
  { page: 'Homepage', score: 95, issues: 0 },
  { page: 'Models Catalog', score: 91, issues: 1 },
  { page: 'Villa Moderna', score: 88, issues: 2 },
  { page: 'About Us', score: 86, issues: 2 },
  { page: 'Blog Index', score: 82, issues: 3 },
  { page: 'Contact', score: 79, issues: 4 },
];

const keywords = [
  { keyword: 'modular homes india', position: 3, change: 2, up: true },
  { keyword: 'luxury prefab homes', position: 5, change: 1, up: true },
  { keyword: 'factory built homes bangalore', position: 2, change: 0, up: true },
  { keyword: 'sustainable modular construction', position: 8, change: -2, up: false },
  { keyword: 'modern prefab villas', position: 6, change: 3, up: true },
  { keyword: 'modular home prices india', position: 11, change: -1, up: false },
];

export default function SEOPage() {
  return (
    <AdminShell>
      <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
        <h1 className="font-serif text-2xl mb-8">SEO Management</h1>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map(s => (
            <div key={s.label} className="glass rounded-2xl p-6">
              <div className="w-10 h-10 rounded-lg bg-[#C9A96E]/10 flex items-center justify-center mb-3">
                <s.icon className="w-5 h-5 text-[#C9A96E]" />
              </div>
              <p className="text-2xl font-serif text-white">{s.val}</p>
              <p className="text-white/40 text-sm mt-1">{s.label}</p>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Page Health */}
          <div className="glass rounded-2xl p-6">
            <h3 className="font-serif text-lg mb-4">Page Health</h3>
            <div className="space-y-3">
              {pageHealth.map(p => (
                <div key={p.page} className="flex items-center justify-between py-2 border-b border-white/5">
                  <span className="text-white/70 text-sm">{p.page}</span>
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-2">
                      <div className="w-12 h-1.5 bg-white/10 rounded-full overflow-hidden">
                        <div className={`h-full rounded-full ${p.score >= 90 ? 'bg-green-400' : p.score >= 80 ? 'bg-yellow-400' : 'bg-red-400'}`} style={{ width: `${p.score}%` }} />
                      </div>
                      <span className="text-white/40 text-xs w-6">{p.score}</span>
                    </div>
                    {p.issues > 0 && <span className="px-2 py-0.5 rounded-full bg-red-500/10 text-red-400 text-xs">{p.issues}</span>}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Keyword Rankings */}
          <div className="glass rounded-2xl p-6">
            <h3 className="font-serif text-lg mb-4">Keyword Rankings</h3>
            <table className="w-full text-sm">
              <thead><tr className="text-white/40 text-left"><th className="pb-3">Keyword</th><th className="pb-3">Position</th><th className="pb-3">Change</th></tr></thead>
              <tbody>
                {keywords.map(k => (
                  <tr key={k.keyword} className="border-b border-white/5">
                    <td className="py-2.5 text-white/70">{k.keyword}</td>
                    <td className="py-2.5"><span className="px-2 py-0.5 rounded bg-white/5 text-white text-xs font-mono">#{k.position}</span></td>
                    <td className="py-2.5">
                      <span className={`flex items-center gap-1 text-xs ${k.up ? 'text-green-400' : 'text-red-400'}`}>
                        {k.up ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                        {Math.abs(k.change)}
                      </span>
                    </td>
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

'use client';
import { motion } from 'framer-motion';
import { Users, Eye, Clock, TrendingDown, Monitor, Smartphone } from 'lucide-react';
import AdminShell from '@/components/AdminShell';

const stats = [
  { label: 'Visitors', val: '29.6K', icon: Users, change: '+18%' },
  { label: 'Page Views', val: '84.2K', icon: Eye, change: '+24%' },
  { label: 'Avg Session', val: '4:32', icon: Clock, change: '+0:45' },
  { label: 'Bounce Rate', val: '32%', icon: TrendingDown, change: '-3%' },
];

const sources = [
  { name: 'Google Organic', pct: 38 },
  { name: 'Direct', pct: 24 },
  { name: 'Google Ads', pct: 18 },
  { name: 'Social Media', pct: 12 },
  { name: 'Referrals', pct: 5 },
  { name: 'Email', pct: 3 },
];

const topPages = [
  { page: '/models', views: '12.4K', avg: '3:12' },
  { page: '/', views: '10.8K', avg: '2:45' },
  { page: '/models/villas/villa-moderna', views: '8.2K', avg: '4:18' },
  { page: '/consultation', views: '5.6K', avg: '5:02' },
  { page: '/about', views: '4.1K', avg: '2:30' },
  { page: '/blog', views: '3.8K', avg: '3:45' },
];

const devices = [
  { name: 'Desktop', pct: 45, icon: Monitor },
  { name: 'Mobile', pct: 48, icon: Smartphone },
  { name: 'Tablet', pct: 7, icon: Monitor },
];

export default function AnalyticsPage() {
  return (
    <AdminShell>
      <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
        <h1 className="font-serif text-2xl mb-8">Analytics</h1>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map(s => (
            <div key={s.label} className="glass rounded-2xl p-6">
              <div className="flex items-center justify-between mb-3">
                <div className="w-10 h-10 rounded-lg bg-[#C9A96E]/10 flex items-center justify-center">
                  <s.icon className="w-5 h-5 text-[#C9A96E]" />
                </div>
                <span className="text-green-400 text-xs">{s.change}</span>
              </div>
              <p className="text-2xl font-serif text-white">{s.val}</p>
              <p className="text-white/40 text-sm mt-1">{s.label}</p>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-6 mb-6">
          {/* Traffic Sources */}
          <div className="glass rounded-2xl p-6">
            <h3 className="font-serif text-lg mb-4">Traffic Sources</h3>
            <div className="space-y-4">
              {sources.map(s => (
                <div key={s.name}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-white/70">{s.name}</span>
                    <span className="text-white/40">{s.pct}%</span>
                  </div>
                  <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
                    <div className="h-full bg-[#C9A96E] rounded-full" style={{ width: `${s.pct}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Top Pages */}
          <div className="glass rounded-2xl p-6">
            <h3 className="font-serif text-lg mb-4">Top Pages</h3>
            <table className="w-full text-sm">
              <thead><tr className="text-white/40 text-left"><th className="pb-3">Page</th><th className="pb-3">Views</th><th className="pb-3">Avg Time</th></tr></thead>
              <tbody>
                {topPages.map(p => (
                  <tr key={p.page} className="border-b border-white/5">
                    <td className="py-2.5 text-white/70 font-mono text-xs">{p.page}</td>
                    <td className="py-2.5 text-white/60">{p.views}</td>
                    <td className="py-2.5 text-white/40">{p.avg}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Device Split */}
        <div className="glass rounded-2xl p-6">
          <h3 className="font-serif text-lg mb-4">Device Split</h3>
          <div className="grid grid-cols-3 gap-4">
            {devices.map(d => (
              <div key={d.name} className="text-center">
                <d.icon className="w-6 h-6 text-[#C9A96E] mx-auto mb-2" />
                <p className="text-white font-serif text-xl">{d.pct}%</p>
                <p className="text-white/40 text-sm">{d.name}</p>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </AdminShell>
  );
}

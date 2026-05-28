'use client';
import { motion } from 'framer-motion';
import { TrendingUp, Users, Eye, Clock } from 'lucide-react';
import AdminShell from '@/components/AdminShell';

const stats = [
  { label: 'Page Views', value: '48.2K', change: '+18%', icon: Eye },
  { label: 'Unique Visitors', value: '12.8K', change: '+12%', icon: Users },
  { label: 'Avg Session', value: '4m 32s', change: '+8%', icon: Clock },
  { label: 'Bounce Rate', value: '32%', change: '-5%', icon: TrendingUp },
];

const sources = [
  { name: 'Organic Search', value: 42, visits: '5.4K' },
  { name: 'Direct', value: 28, visits: '3.6K' },
  { name: 'Social Media', value: 18, visits: '2.3K' },
  { name: 'Paid Ads', value: 8, visits: '1.0K' },
  { name: 'Referral', value: 4, visits: '512' },
];

const topPages = [
  { page: '/models', views: '8.2K', time: '3m 45s' },
  { page: '/', views: '12.4K', time: '2m 12s' },
  { page: '/consultation', views: '4.1K', time: '5m 20s' },
  { page: '/about', views: '3.1K', time: '2m 50s' },
  { page: '/models/villas/villa-serena', views: '2.9K', time: '4m 10s' },
];

const devices = [
  { type: 'Desktop', pct: 52 },
  { type: 'Mobile', pct: 38 },
  { type: 'Tablet', pct: 10 },
];

export default function AnalyticsPage() {
  return (
    <AdminShell>
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
        <h1 className="text-ink text-[24px] font-medium mb-6">Analytics</h1>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {stats.map((s, i) => {
            const Icon = s.icon;
            return (
              <div key={i} className="card-light p-6">
                <Icon size={18} className="text-ash mb-3" />
                <p className="mono-label">{s.label}</p>
                <p className="text-ink text-[24px] font-medium mt-1">{s.value}</p>
                <p className="text-accent text-[12px] font-medium mt-1">{s.change}</p>
              </div>
            );
          })}
        </div>

        <div className="grid lg:grid-cols-2 gap-4 mb-8">
          <div className="card-light p-6">
            <h2 className="text-ink text-[16px] font-medium mb-4">Traffic Sources</h2>
            <div className="space-y-4">
              {sources.map((src, i) => (
                <div key={i} className="flex items-center gap-4">
                  <span className="text-ink text-[13px] font-medium w-32">{src.name}</span>
                  <div className="flex-1 h-3 bg-canvas rounded-full overflow-hidden">
                    <div className="h-full bg-ink rounded-full" style={{ width: `${src.value}%` }} />
                  </div>
                  <span className="text-ash text-[12px] w-12 text-right">{src.visits}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="card-light p-6">
            <h2 className="text-ink text-[16px] font-medium mb-4">Top Pages</h2>
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-canvas">
                  <th className="text-left py-2 mono-label">Page</th>
                  <th className="text-left py-2 mono-label">Views</th>
                  <th className="text-left py-2 mono-label">Avg Time</th>
                </tr>
              </thead>
              <tbody>
                {topPages.map((p, i) => (
                  <tr key={i} className="border-b border-canvas">
                    <td className="py-2 text-ink font-mono text-[12px]">{p.page}</td>
                    <td className="py-2 text-ash">{p.views}</td>
                    <td className="py-2 text-fog">{p.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="card-light p-6 max-w-sm">
          <h2 className="text-ink text-[16px] font-medium mb-4">Device Split</h2>
          {devices.map((d, i) => (
            <div key={i} className="flex items-center justify-between py-2 border-b border-canvas">
              <span className="text-ink text-[13px]">{d.type}</span>
              <span className="text-ink text-[13px] font-medium">{d.pct}%</span>
            </div>
          ))}
        </div>
      </motion.div>
    </AdminShell>
  );
}

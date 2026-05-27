'use client';

import { motion } from 'framer-motion';
import { Users, Eye, Clock, TrendingDown, Monitor, Smartphone, Globe } from 'lucide-react';
import AdminShell from '@/components/AdminShell';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

const topStats = [
  { icon: Users, title: 'Visitors', value: '24,532', change: '+15.2%' },
  { icon: Eye, title: 'Pageviews', value: '89,120', change: '+22.8%' },
  { icon: Clock, title: 'Avg. Session', value: '4m 32s', change: '+8.5%' },
  { icon: TrendingDown, title: 'Bounce Rate', value: '34.2%', change: '-2.1%' },
];

const trafficSources = [
  { name: 'Organic Search', value: 42, count: '10,303' },
  { name: 'Direct', value: 28, count: '6,869' },
  { name: 'Social Media', value: 18, count: '4,416' },
  { name: 'Referral', value: 8, count: '1,963' },
  { name: 'Paid Ads', value: 4, count: '981' },
];

const topPages = [
  { page: '/models', views: '12,450', time: '5m 12s' },
  { page: '/models/luxury/aurora', views: '8,200', time: '6m 45s' },
  { page: '/', views: '7,800', time: '2m 30s' },
  { page: '/consultation', views: '5,600', time: '4m 18s' },
  { page: '/process', views: '4,100', time: '3m 55s' },
];

const devices = [
  { icon: Smartphone, name: 'Mobile', value: '58%' },
  { icon: Monitor, name: 'Desktop', value: '35%' },
  { icon: Globe, name: 'Tablet', value: '7%' },
];

export default function AnalyticsPage() {
  return (
    <AdminShell>
      <div className="space-y-8">
        <div>
          <h1 className="text-2xl font-serif text-white">Analytics</h1>
          <p className="text-white/50 text-sm mt-1">Website performance and visitor insights.</p>
        </div>

        {/* Top Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {topStats.map((stat, i) => (
            <motion.div
              key={stat.title}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-surface border border-surface-border rounded-xl p-6"
            >
              <stat.icon className="w-5 h-5 text-gold mb-3" />
              <div className="text-2xl font-serif text-white">{stat.value}</div>
              <div className="flex items-center justify-between mt-2">
                <span className="text-xs text-white/40">{stat.title}</span>
                <span className="text-xs text-green-400">{stat.change}</span>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Traffic Sources */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-surface border border-surface-border rounded-xl p-6"
          >
            <h2 className="text-lg font-serif text-white mb-6">Traffic Sources</h2>
            <div className="space-y-5">
              {trafficSources.map((source) => (
                <div key={source.name}>
                  <div className="flex items-center justify-between text-sm mb-2">
                    <span className="text-white/70">{source.name}</span>
                    <span className="text-white/50">{source.count} ({source.value}%)</span>
                  </div>
                  <div className="w-full h-2 bg-surface-border rounded-full overflow-hidden">
                    <div className="h-full bg-gold rounded-full" style={{ width: `${source.value}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Top Pages */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.5, delay: 0.3 }}
            className="bg-surface border border-surface-border rounded-xl p-6"
          >
            <h2 className="text-lg font-serif text-white mb-6">Top Pages</h2>
            <div className="space-y-4">
              {topPages.map((page) => (
                <div key={page.page} className="flex items-center justify-between py-3 border-b border-surface-border/50 last:border-0">
                  <span className="text-sm text-white/70 font-mono">{page.page}</span>
                  <div className="flex items-center gap-6 text-sm text-white/50">
                    <span>{page.views}</span>
                    <span>{page.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Device Breakdown */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          transition={{ duration: 0.5, delay: 0.4 }}
          className="bg-surface border border-surface-border rounded-xl p-6"
        >
          <h2 className="text-lg font-serif text-white mb-6">Device Breakdown</h2>
          <div className="grid grid-cols-3 gap-6">
            {devices.map((device) => (
              <div key={device.name} className="text-center p-4">
                <device.icon className="w-8 h-8 text-gold mx-auto mb-3" />
                <div className="text-xl font-serif text-white">{device.value}</div>
                <div className="text-xs text-white/50 mt-1">{device.name}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </AdminShell>
  );
}

'use client';

import { motion } from 'framer-motion';
import AdminLayout from '@/components/layout/AdminLayout';
import { TrendingUp, Users, Eye, Clock, Monitor, Smartphone, Globe, ArrowUpRight } from 'lucide-react';

const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } };

const trafficSources = [
  { source: 'Organic Search', visitors: 4520, percentage: 38, color: 'bg-green-400' },
  { source: 'Direct', visitors: 2890, percentage: 24, color: 'bg-blue-400' },
  { source: 'Social Media', visitors: 1950, percentage: 16, color: 'bg-purple-400' },
  { source: 'Google Ads', visitors: 1420, percentage: 12, color: 'bg-yellow-400' },
  { source: 'Referral', visitors: 1200, percentage: 10, color: 'bg-pink-400' },
];

const topPages = [
  { page: '/models', title: 'Models Catalog', views: 8900, bounceRate: '32%' },
  { page: '/', title: 'Home Page', views: 12450, bounceRate: '28%' },
  { page: '/models/luxury-villas/aurora', title: 'Aurora Villa', views: 4200, bounceRate: '22%' },
  { page: '/consultation', title: 'Consultation', views: 3800, bounceRate: '18%' },
  { page: '/about', title: 'About Us', views: 3200, bounceRate: '35%' },
  { page: '/blog', title: 'Blog', views: 2900, bounceRate: '40%' },
];

const deviceBreakdown = [
  { device: 'Desktop', percentage: 45, icon: Monitor },
  { device: 'Mobile', percentage: 48, icon: Smartphone },
  { device: 'Tablet', percentage: 7, icon: Monitor },
];

export default function AnalyticsPage() {
  return (
    <AdminLayout>
      <div className="space-y-8">
        {/* Header */}
        <motion.div initial="hidden" animate="visible" variants={fadeUp}>
          <h1 className="text-2xl font-display text-white">Analytics</h1>
          <p className="text-white/50 mt-1">Website traffic and engagement insights</p>
        </motion.div>

        {/* Overview Stats */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-4 gap-6"
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          transition={{ delay: 0.1 }}
        >
          {[
            { label: 'Total Visitors', value: '11,980', change: '+14.2%', icon: Users },
            { label: 'Page Views', value: '45,300', change: '+8.7%', icon: Eye },
            { label: 'Avg. Session', value: '3m 42s', change: '+12%', icon: Clock },
            { label: 'Conversion Rate', value: '3.8%', change: '+0.5%', icon: TrendingUp },
          ].map((stat) => (
            <div key={stat.label} className="luxury-card !p-6">
              <div className="flex items-center justify-between mb-3">
                <stat.icon className="w-5 h-5 text-luxury-gold" />
                <span className="text-xs text-green-400 flex items-center gap-1">
                  <ArrowUpRight className="w-3 h-3" /> {stat.change}
                </span>
              </div>
              <p className="text-2xl font-display text-white">{stat.value}</p>
              <p className="text-sm text-white/50 mt-1">{stat.label}</p>
            </div>
          ))}
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Traffic Sources */}
          <motion.div
            className="luxury-card"
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            transition={{ delay: 0.2 }}
          >
            <h3 className="text-lg font-display text-white mb-6">Traffic Sources</h3>
            <div className="space-y-4">
              {trafficSources.map((source) => (
                <div key={source.source}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-white/70">{source.source}</span>
                    <span className="text-sm text-white">{source.visitors.toLocaleString()}</span>
                  </div>
                  <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full ${source.color}`}
                      style={{ width: `${source.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Device Breakdown */}
          <motion.div
            className="luxury-card"
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            transition={{ delay: 0.3 }}
          >
            <h3 className="text-lg font-display text-white mb-6">Device Breakdown</h3>
            <div className="space-y-6">
              {deviceBreakdown.map((device) => (
                <div key={device.device} className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-luxury-gold/10 rounded-xl flex items-center justify-center">
                    <device.icon className="w-6 h-6 text-luxury-gold" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm text-white">{device.device}</span>
                      <span className="text-sm text-luxury-gold">{device.percentage}%</span>
                    </div>
                    <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                      <div className="h-full rounded-full bg-luxury-gold" style={{ width: `${device.percentage}%` }} />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Geo Info */}
            <div className="mt-8 pt-6 border-t border-white/5">
              <h4 className="text-sm text-white/60 mb-4 flex items-center gap-2">
                <Globe className="w-4 h-4" /> Top Locations
              </h4>
              <div className="space-y-3">
                {['Bangalore (28%)', 'Mumbai (18%)', 'Delhi NCR (15%)', 'Hyderabad (12%)', 'Pune (9%)'].map((loc) => (
                  <div key={loc} className="flex items-center justify-between text-sm">
                    <span className="text-white/70">{loc.split('(')[0]}</span>
                    <span className="text-white/50">{loc.match(/\(.*\)/)?.[0]}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Top Pages */}
        <motion.div
          className="luxury-card"
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          transition={{ delay: 0.4 }}
        >
          <h3 className="text-lg font-display text-white mb-6">Top Pages</h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/5">
                  <th className="text-left text-xs text-white/40 font-medium py-3 px-4">Page</th>
                  <th className="text-left text-xs text-white/40 font-medium py-3 px-4">Views</th>
                  <th className="text-left text-xs text-white/40 font-medium py-3 px-4">Bounce Rate</th>
                </tr>
              </thead>
              <tbody>
                {topPages.map((page) => (
                  <tr key={page.page} className="border-b border-white/5 last:border-0">
                    <td className="py-3 px-4">
                      <p className="text-sm text-white">{page.title}</p>
                      <p className="text-xs text-white/40">{page.page}</p>
                    </td>
                    <td className="py-3 px-4 text-sm text-white/70">{page.views.toLocaleString()}</td>
                    <td className="py-3 px-4 text-sm text-white/60">{page.bounceRate}</td>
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

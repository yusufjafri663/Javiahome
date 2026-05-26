'use client';

import { motion } from 'framer-motion';
import AdminLayout from '@/components/layout/AdminLayout';
import { TrendingUp, Users, Eye, MousePointer, Globe, Clock, Monitor, Smartphone } from 'lucide-react';

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const stagger = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const trafficData = [
  { page: '/models/luxury-villas/aurora', views: 2840, conversions: 12 },
  { page: '/', views: 18420, conversions: 45 },
  { page: '/consultation', views: 3210, conversions: 89 },
  { page: '/models', views: 5670, conversions: 23 },
  { page: '/process', views: 2100, conversions: 8 },
  { page: '/contact', views: 1890, conversions: 34 },
];

const sourceData = [
  { source: 'Google Organic', visits: 12400, percentage: 42 },
  { source: 'Direct', visits: 5800, percentage: 20 },
  { source: 'Instagram', visits: 4200, percentage: 14 },
  { source: 'Google Ads', visits: 3600, percentage: 12 },
  { source: 'WhatsApp', visits: 2100, percentage: 7 },
  { source: 'Referrals', visits: 1500, percentage: 5 },
];

export default function AnalyticsPage() {
  return (
    <AdminLayout>
      <motion.div initial="hidden" animate="visible" variants={stagger}>
        <motion.div variants={fadeUp} className="mb-8">
          <h1 className="text-3xl font-display text-white mb-2">Analytics Dashboard</h1>
          <p className="text-white/50">Website performance and user behavior insights.</p>
        </motion.div>

        {/* Top Stats */}
        <motion.div variants={fadeUp} className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {[
            { label: 'Monthly Visitors', value: '29,600', change: '+18%', icon: Users },
            { label: 'Page Views', value: '84,200', change: '+12%', icon: Eye },
            { label: 'Avg. Session', value: '4m 32s', change: '+8%', icon: Clock },
            { label: 'Bounce Rate', value: '32%', change: '-5%', icon: MousePointer },
          ].map((stat) => (
            <div key={stat.label} className="luxury-card">
              <div className="flex items-center justify-between mb-3">
                <stat.icon className="w-5 h-5 text-luxury-gold" />
                <span className="text-emerald-400 text-xs">{stat.change}</span>
              </div>
              <div className="text-2xl font-bold text-white">{stat.value}</div>
              <div className="text-white/40 text-sm">{stat.label}</div>
            </div>
          ))}
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Traffic Sources */}
          <motion.div variants={fadeUp}>
            <div className="luxury-card">
              <h3 className="text-lg font-semibold text-white mb-6">Traffic Sources</h3>
              <div className="space-y-4">
                {sourceData.map((source) => (
                  <div key={source.source}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-white/70">{source.source}</span>
                      <span className="text-white/40">{source.visits.toLocaleString()} ({source.percentage}%)</span>
                    </div>
                    <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-luxury-gold to-luxury-bronze rounded-full"
                        style={{ width: `${source.percentage}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Top Pages */}
          <motion.div variants={fadeUp}>
            <div className="luxury-card">
              <h3 className="text-lg font-semibold text-white mb-6">Top Pages</h3>
              <div className="space-y-3">
                {trafficData.map((page) => (
                  <div key={page.page} className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                    <div>
                      <p className="text-white text-sm font-mono">{page.page}</p>
                      <p className="text-white/30 text-xs">{page.views.toLocaleString()} views</p>
                    </div>
                    <div className="text-right">
                      <span className="text-luxury-gold text-sm font-semibold">{page.conversions}</span>
                      <p className="text-white/30 text-xs">conversions</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Device & Geo */}
        <motion.div variants={fadeUp} className="mt-8 grid md:grid-cols-2 gap-8">
          <div className="luxury-card">
            <h3 className="text-lg font-semibold text-white mb-6">Device Breakdown</h3>
            <div className="space-y-4">
              {[
                { device: 'Mobile', percentage: 62, icon: Smartphone },
                { device: 'Desktop', percentage: 30, icon: Monitor },
                { device: 'Tablet', percentage: 8, icon: Monitor },
              ].map((item) => (
                <div key={item.device} className="flex items-center gap-4">
                  <item.icon className="w-5 h-5 text-white/40" />
                  <div className="flex-1">
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-white/70">{item.device}</span>
                      <span className="text-luxury-gold">{item.percentage}%</span>
                    </div>
                    <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                      <div className="h-full bg-luxury-gold/50 rounded-full" style={{ width: `${item.percentage}%` }} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="luxury-card">
            <h3 className="text-lg font-semibold text-white mb-6">Top Cities</h3>
            <div className="space-y-3">
              {[
                { city: 'Bangalore', visits: 8400 },
                { city: 'Mumbai', visits: 5200 },
                { city: 'Delhi NCR', visits: 4100 },
                { city: 'Hyderabad', visits: 3200 },
                { city: 'Pune', visits: 2800 },
                { city: 'Chennai', visits: 2100 },
              ].map((city, i) => (
                <div key={city.city} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="text-white/30 text-xs w-4">{i + 1}</span>
                    <span className="text-white/70 text-sm">{city.city}</span>
                  </div>
                  <span className="text-white/40 text-sm">{city.visits.toLocaleString()}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AdminLayout>
  );
}

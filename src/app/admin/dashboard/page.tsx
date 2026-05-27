'use client';

import { motion } from 'framer-motion';
import AdminLayout from '@/components/layout/AdminLayout';
import { Users, DollarSign, TrendingUp, ShoppingCart, ArrowUpRight, ArrowDownRight, Activity, UserPlus, Eye } from 'lucide-react';

const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } };

const statsCards = [
  { title: 'Total Leads', value: '1,284', change: '+12.5%', trend: 'up', icon: Users },
  { title: 'Revenue (MTD)', value: '₹4.2Cr', change: '+8.3%', trend: 'up', icon: DollarSign },
  { title: 'Conversion Rate', value: '3.8%', change: '-0.2%', trend: 'down', icon: TrendingUp },
  { title: 'Orders (MTD)', value: '24', change: '+18%', trend: 'up', icon: ShoppingCart },
];

const recentLeads = [
  { id: 1, name: 'Vikram Singh', email: 'vikram@email.com', model: 'Aurora Villa', status: 'Hot', date: '2024-12-15' },
  { id: 2, name: 'Priya Mehta', email: 'priya@email.com', model: 'Zenith', status: 'Warm', date: '2024-12-14' },
  { id: 3, name: 'Arjun Reddy', email: 'arjun@email.com', model: 'Nomad', status: 'Hot', date: '2024-12-14' },
  { id: 4, name: 'Sneha Patel', email: 'sneha@email.com', model: 'Horizon', status: 'Cold', date: '2024-12-13' },
  { id: 5, name: 'Karan Malhotra', email: 'karan@email.com', model: 'Terra', status: 'Warm', date: '2024-12-12' },
];

const activityFeed = [
  { id: 1, action: 'New lead captured', detail: 'Vikram Singh — Aurora Villa', time: '2 min ago', icon: UserPlus },
  { id: 2, action: 'Consultation booked', detail: 'Priya Mehta — Video Call', time: '15 min ago', icon: Activity },
  { id: 3, action: 'Page published', detail: 'Blog: Future of Modular Homes', time: '1 hr ago', icon: Eye },
  { id: 4, action: 'Order confirmed', detail: 'Order #JH-0524 — Zenith Smart Home', time: '3 hr ago', icon: ShoppingCart },
];

export default function AdminDashboardPage() {
  return (
    <AdminLayout>
      <div className="space-y-8">
        {/* Header */}
        <motion.div initial="hidden" animate="visible" variants={fadeUp} transition={{ duration: 0.5 }}>
          <h1 className="text-2xl font-display text-white">Dashboard</h1>
          <p className="text-white/50 mt-1">Welcome back. Here&apos;s what&apos;s happening today.</p>
        </motion.div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {statsCards.map((stat, index) => (
            <motion.div
              key={stat.title}
              className="luxury-card !p-6"
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              <div className="flex items-center justify-between mb-4">
                <div className="w-10 h-10 bg-luxury-gold/10 rounded-xl flex items-center justify-center">
                  <stat.icon className="w-5 h-5 text-luxury-gold" />
                </div>
                <span className={`flex items-center gap-1 text-xs font-medium ${stat.trend === 'up' ? 'text-green-400' : 'text-red-400'}`}>
                  {stat.trend === 'up' ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                  {stat.change}
                </span>
              </div>
              <p className="text-2xl font-display text-white">{stat.value}</p>
              <p className="text-sm text-white/50 mt-1">{stat.title}</p>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Recent Leads Table */}
          <motion.div
            className="lg:col-span-2 luxury-card"
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <h3 className="text-lg font-display text-white mb-4">Recent Leads</h3>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-white/5">
                    <th className="text-left text-xs text-white/40 font-medium py-3 px-2">Name</th>
                    <th className="text-left text-xs text-white/40 font-medium py-3 px-2">Model</th>
                    <th className="text-left text-xs text-white/40 font-medium py-3 px-2">Status</th>
                    <th className="text-left text-xs text-white/40 font-medium py-3 px-2">Date</th>
                  </tr>
                </thead>
                <tbody>
                  {recentLeads.map((lead) => (
                    <tr key={lead.id} className="border-b border-white/5 last:border-0">
                      <td className="py-3 px-2">
                        <p className="text-sm text-white">{lead.name}</p>
                        <p className="text-xs text-white/40">{lead.email}</p>
                      </td>
                      <td className="py-3 px-2 text-sm text-white/70">{lead.model}</td>
                      <td className="py-3 px-2">
                        <span className={`px-2 py-1 rounded-full text-xs ${
                          lead.status === 'Hot' ? 'bg-red-500/10 text-red-400' :
                          lead.status === 'Warm' ? 'bg-yellow-500/10 text-yellow-400' :
                          'bg-blue-500/10 text-blue-400'
                        }`}>
                          {lead.status}
                        </span>
                      </td>
                      <td className="py-3 px-2 text-sm text-white/50">{lead.date}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>

          {/* Activity Feed */}
          <motion.div
            className="luxury-card"
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <h3 className="text-lg font-display text-white mb-4">Activity Feed</h3>
            <div className="space-y-4">
              {activityFeed.map((item) => (
                <div key={item.id} className="flex items-start gap-3 pb-4 border-b border-white/5 last:border-0 last:pb-0">
                  <div className="w-8 h-8 bg-luxury-gold/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <item.icon className="w-4 h-4 text-luxury-gold" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-white">{item.action}</p>
                    <p className="text-xs text-white/40 truncate">{item.detail}</p>
                    <p className="text-xs text-white/30 mt-1">{item.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Quick Actions */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-4"
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          {[
            { label: 'Add New Lead', icon: UserPlus },
            { label: 'Create Page', icon: Eye },
            { label: 'View Analytics', icon: TrendingUp },
            { label: 'Export Data', icon: Activity },
          ].map((action) => (
            <button key={action.label} className="luxury-card !p-4 hover:border-luxury-gold/50 text-center cursor-pointer">
              <action.icon className="w-6 h-6 text-luxury-gold mx-auto mb-2" />
              <p className="text-sm text-white">{action.label}</p>
            </button>
          ))}
        </motion.div>
      </div>
    </AdminLayout>
  );
}

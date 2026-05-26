'use client';

import { motion } from 'framer-motion';
import AdminLayout from '@/components/layout/AdminLayout';
import { 
  TrendingUp, Users, DollarSign, Building2, ArrowUpRight, 
  ArrowDownRight, Eye, ShoppingCart, UserPlus, Activity
} from 'lucide-react';

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const stagger = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const stats = [
  { 
    title: 'Total Revenue', 
    value: '₹4.2 Cr', 
    change: '+12.5%', 
    isPositive: true, 
    icon: DollarSign,
    color: 'from-emerald-500/20 to-emerald-600/5',
    iconColor: 'text-emerald-500'
  },
  { 
    title: 'Active Leads', 
    value: '342', 
    change: '+8.2%', 
    isPositive: true, 
    icon: Users,
    color: 'from-blue-500/20 to-blue-600/5',
    iconColor: 'text-blue-500'
  },
  { 
    title: 'Projects Active', 
    value: '28', 
    change: '+3', 
    isPositive: true, 
    icon: Building2,
    color: 'from-purple-500/20 to-purple-600/5',
    iconColor: 'text-purple-500'
  },
  { 
    title: 'Conversion Rate', 
    value: '14.8%', 
    change: '-0.3%', 
    isPositive: false, 
    icon: TrendingUp,
    color: 'from-orange-500/20 to-orange-600/5',
    iconColor: 'text-orange-500'
  },
];

const recentLeads = [
  { name: 'Anand Patel', email: 'anand@email.com', model: 'Aurora Villa', status: 'new', date: '2 hours ago' },
  { name: 'Meera Reddy', email: 'meera@email.com', model: 'Zenith Smart Home', status: 'contacted', date: '5 hours ago' },
  { name: 'Rahul Singh', email: 'rahul@email.com', model: 'Nomad Tiny Home', status: 'qualified', date: '1 day ago' },
  { name: 'Priya Sharma', email: 'priya@email.com', model: 'Horizon Cabin', status: 'proposal_sent', date: '2 days ago' },
  { name: 'Karthik Nair', email: 'karthik@email.com', model: 'Terra Farmhouse', status: 'negotiation', date: '3 days ago' },
];

const recentActivities = [
  { action: 'New lead captured from website', time: '2 min ago', icon: UserPlus, color: 'text-green-400' },
  { action: 'Quotation sent to Priya Sharma', time: '1 hour ago', icon: ShoppingCart, color: 'text-blue-400' },
  { action: 'Payment received - ₹15L milestone', time: '3 hours ago', icon: DollarSign, color: 'text-emerald-400' },
  { action: 'Factory QC passed for Module #247', time: '5 hours ago', icon: Activity, color: 'text-purple-400' },
  { action: 'Blog post published: "2024 Trends"', time: '1 day ago', icon: Eye, color: 'text-orange-400' },
];

const statusColors: Record<string, string> = {
  new: 'bg-green-500/20 text-green-400',
  contacted: 'bg-blue-500/20 text-blue-400',
  qualified: 'bg-purple-500/20 text-purple-400',
  proposal_sent: 'bg-orange-500/20 text-orange-400',
  negotiation: 'bg-yellow-500/20 text-yellow-400',
};

export default function AdminDashboard() {
  return (
    <AdminLayout>
      <motion.div initial="hidden" animate="visible" variants={stagger}>
        {/* Header */}
        <motion.div variants={fadeUp} className="mb-8">
          <h1 className="text-3xl font-display text-white mb-2">Welcome back, Yusuf</h1>
          <p className="text-white/50">Here&apos;s what&apos;s happening with Javea Home today.</p>
        </motion.div>

        {/* Stats Grid */}
        <motion.div variants={fadeUp} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat) => (
            <div key={stat.title} className="luxury-card">
              <div className="flex items-start justify-between mb-4">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center`}>
                  <stat.icon className={`w-5 h-5 ${stat.iconColor}`} />
                </div>
                <div className={`flex items-center gap-1 text-xs ${stat.isPositive ? 'text-emerald-400' : 'text-red-400'}`}>
                  {stat.isPositive ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                  {stat.change}
                </div>
              </div>
              <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
              <div className="text-white/40 text-sm">{stat.title}</div>
            </div>
          ))}
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Recent Leads */}
          <motion.div variants={fadeUp} className="lg:col-span-2">
            <div className="luxury-card">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-white">Recent Leads</h3>
                <a href="/admin/leads" className="text-luxury-gold text-sm hover:underline">View All</a>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-white/5">
                      <th className="text-left py-3 text-white/40 text-xs uppercase tracking-wider">Name</th>
                      <th className="text-left py-3 text-white/40 text-xs uppercase tracking-wider">Model Interest</th>
                      <th className="text-left py-3 text-white/40 text-xs uppercase tracking-wider">Status</th>
                      <th className="text-left py-3 text-white/40 text-xs uppercase tracking-wider">Time</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentLeads.map((lead) => (
                      <tr key={lead.email} className="border-b border-white/5 last:border-0">
                        <td className="py-3">
                          <div className="text-white text-sm">{lead.name}</div>
                          <div className="text-white/40 text-xs">{lead.email}</div>
                        </td>
                        <td className="py-3 text-white/60 text-sm">{lead.model}</td>
                        <td className="py-3">
                          <span className={`px-2 py-1 rounded-full text-xs ${statusColors[lead.status]}`}>
                            {lead.status.replace('_', ' ')}
                          </span>
                        </td>
                        <td className="py-3 text-white/40 text-xs">{lead.date}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </motion.div>

          {/* Activity Feed */}
          <motion.div variants={fadeUp}>
            <div className="luxury-card">
              <h3 className="text-lg font-semibold text-white mb-6">Recent Activity</h3>
              <div className="space-y-4">
                {recentActivities.map((activity, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className={`w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center flex-shrink-0 ${activity.color}`}>
                      <activity.icon className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-white/70 text-sm">{activity.action}</p>
                      <p className="text-white/30 text-xs mt-0.5">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Quick Actions */}
        <motion.div variants={fadeUp} className="mt-8">
          <h3 className="text-lg font-semibold text-white mb-4">Quick Actions</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {[
              { label: 'Add Home', icon: '🏠' },
              { label: 'New Blog', icon: '📝' },
              { label: 'View Leads', icon: '👥' },
              { label: 'Edit Homepage', icon: '🎨' },
              { label: 'Analytics', icon: '📊' },
              { label: 'Settings', icon: '⚙️' },
            ].map((action) => (
              <button key={action.label} className="p-4 bg-white/5 border border-white/5 rounded-xl hover:border-luxury-gold/30 hover:bg-luxury-gold/5 transition-all text-center">
                <div className="text-2xl mb-2">{action.icon}</div>
                <span className="text-white/60 text-xs">{action.label}</span>
              </button>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </AdminLayout>
  );
}

'use client';

import { motion } from 'framer-motion';
import { TrendingUp, Users, Building2, Target, ArrowUpRight, ArrowDownRight, Plus, FileText, Phone, Calendar } from 'lucide-react';
import AdminShell from '@/components/AdminShell';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

const kpis = [
  { title: 'Revenue', value: '₹4.2Cr', change: '+12.5%', trend: 'up', icon: TrendingUp },
  { title: 'Total Leads', value: '342', change: '+8.2%', trend: 'up', icon: Users },
  { title: 'Active Projects', value: '28', change: '+3', trend: 'up', icon: Building2 },
  { title: 'Conversion Rate', value: '14.8%', change: '-0.3%', trend: 'down', icon: Target },
];

const recentLeads = [
  { name: 'Vikram Patel', model: 'Aurora', budget: '₹85L', source: 'Website', status: 'New' },
  { name: 'Ananya Gupta', model: 'Zenith', budget: '₹1.2Cr', source: 'Referral', status: 'Contacted' },
  { name: 'Rahul Sharma', model: 'Horizon', budget: '₹62L', source: 'Ad Campaign', status: 'Qualified' },
  { name: 'Meera Nair', model: 'Terra', budget: '₹48L', source: 'Website', status: 'New' },
  { name: 'Karthik Rajan', model: 'Vertex', budget: '₹95L', source: 'Event', status: 'Proposal' },
];

const activities = [
  { text: 'New lead from website - Vikram Patel interested in Aurora', time: '2 min ago' },
  { text: 'Project #JH-042 moved to Assembly phase', time: '1 hour ago' },
  { text: 'Payment received from Suresh Kumar - ₹25L', time: '3 hours ago' },
  { text: 'Design approval for Project #JH-039', time: '5 hours ago' },
  { text: 'New consultation booking - Priya Menon', time: '6 hours ago' },
];

export default function AdminDashboard() {
  return (
    <AdminShell>
      <div className="space-y-8">
        <div>
          <h1 className="text-2xl font-serif text-white">Dashboard</h1>
          <p className="text-white/50 text-sm mt-1">Welcome back, Yusuf. Here is your overview.</p>
        </div>

        {/* KPIs */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {kpis.map((kpi, i) => (
            <motion.div
              key={kpi.title}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-surface border border-surface-border rounded-xl p-6"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm text-white/50">{kpi.title}</span>
                <kpi.icon className="w-5 h-5 text-gold/50" />
              </div>
              <div className="text-2xl font-serif text-white">{kpi.value}</div>
              <div className={`mt-2 flex items-center gap-1 text-sm ${kpi.trend === 'up' ? 'text-green-400' : 'text-red-400'}`}>
                {kpi.trend === 'up' ? <ArrowUpRight className="w-3.5 h-3.5" /> : <ArrowDownRight className="w-3.5 h-3.5" />}
                {kpi.change}
              </div>
            </motion.div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Recent Leads Table */}
          <div className="lg:col-span-2 bg-surface border border-surface-border rounded-xl p-6">
            <h2 className="text-lg font-serif text-white mb-4">Recent Leads</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-surface-border">
                    <th className="text-left py-3 text-white/40 font-normal">Name</th>
                    <th className="text-left py-3 text-white/40 font-normal">Model</th>
                    <th className="text-left py-3 text-white/40 font-normal">Budget</th>
                    <th className="text-left py-3 text-white/40 font-normal">Source</th>
                    <th className="text-left py-3 text-white/40 font-normal">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {recentLeads.map((lead) => (
                    <tr key={lead.name} className="border-b border-surface-border/50">
                      <td className="py-3 text-white">{lead.name}</td>
                      <td className="py-3 text-white/70">{lead.model}</td>
                      <td className="py-3 text-gold">{lead.budget}</td>
                      <td className="py-3 text-white/50">{lead.source}</td>
                      <td className="py-3">
                        <span className="px-2 py-1 text-xs rounded-full bg-gold/10 text-gold border border-gold/20">
                          {lead.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Activity Feed */}
          <div className="bg-surface border border-surface-border rounded-xl p-6">
            <h2 className="text-lg font-serif text-white mb-4">Activity</h2>
            <div className="space-y-4">
              {activities.map((a, i) => (
                <div key={i} className="pb-4 border-b border-surface-border/50 last:border-0">
                  <p className="text-sm text-white/70">{a.text}</p>
                  <p className="text-xs text-white/30 mt-1">{a.time}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { icon: Plus, label: 'New Lead' },
            { icon: FileText, label: 'Create Page' },
            { icon: Phone, label: 'Call Back' },
            { icon: Calendar, label: 'Schedule' },
          ].map((action) => (
            <button
              key={action.label}
              className="flex items-center gap-3 p-4 bg-surface border border-surface-border rounded-xl text-white/70 hover:border-gold/30 hover:text-gold transition-all"
            >
              <action.icon className="w-5 h-5" />
              <span className="text-sm">{action.label}</span>
            </button>
          ))}
        </div>
      </div>
    </AdminShell>
  );
}

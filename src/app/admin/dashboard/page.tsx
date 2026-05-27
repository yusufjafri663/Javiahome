'use client';
import { motion } from 'framer-motion';
import { DollarSign, Users, Building2, TrendingUp, TrendingDown, ArrowUpRight, Plus, Phone, FileText, Send, UserPlus, Calendar } from 'lucide-react';
import AdminShell from '@/components/AdminShell';

const kpis = [
  { label: 'Revenue', val: '₹4.2Cr', change: '+12%', up: true, icon: DollarSign },
  { label: 'Total Leads', val: '342', change: '+8%', up: true, icon: Users },
  { label: 'Active Projects', val: '28', change: '+3', up: true, icon: Building2 },
  { label: 'Conversion Rate', val: '14.8%', change: '-0.3%', up: false, icon: TrendingUp },
];

const leads = [
  { name: 'Rahul Mehta', model: 'Villa Moderna', status: 'New', date: 'Today' },
  { name: 'Priya Sharma', model: 'Smart Compact', status: 'Contacted', date: 'Yesterday' },
  { name: 'Arjun Patel', model: 'Grand Estate', status: 'Qualified', date: '2 days ago' },
  { name: 'Neha Gupta', model: 'Tiny Zen', status: 'Proposal', date: '3 days ago' },
  { name: 'Vikram Singh', model: 'Forest Cabin', status: 'New', date: '3 days ago' },
];

const activities = [
  { text: 'New lead from website – Rahul Mehta', time: '2 mins ago' },
  { text: 'Proposal sent to Arjun Patel', time: '1 hour ago' },
  { text: 'Payment received – Milestone 3 (Sharma)', time: '3 hours ago' },
  { text: 'Site visit scheduled for tomorrow', time: '5 hours ago' },
  { text: 'New blog post published', time: 'Yesterday' },
];

const quickActions = [
  { label: 'Add Lead', icon: UserPlus },
  { label: 'New Invoice', icon: FileText },
  { label: 'Schedule Call', icon: Phone },
  { label: 'Send Proposal', icon: Send },
  { label: 'Add Project', icon: Plus },
  { label: 'Calendar', icon: Calendar },
];

const statusColor: Record<string, string> = {
  New: 'bg-blue-500/10 text-blue-400',
  Contacted: 'bg-yellow-500/10 text-yellow-400',
  Qualified: 'bg-green-500/10 text-green-400',
  Proposal: 'bg-purple-500/10 text-purple-400',
};

export default function AdminDashboard() {
  return (
    <AdminShell>
      <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
        <h1 className="font-serif text-2xl mb-8">Dashboard</h1>

        {/* KPI Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {kpis.map(k => (
            <div key={k.label} className="glass rounded-2xl p-6">
              <div className="flex items-center justify-between mb-3">
                <div className="w-10 h-10 rounded-lg bg-[#C9A96E]/10 flex items-center justify-center">
                  <k.icon className="w-5 h-5 text-[#C9A96E]" />
                </div>
                <span className={`flex items-center gap-1 text-xs ${k.up ? 'text-green-400' : 'text-red-400'}`}>
                  {k.up ? <ArrowUpRight className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                  {k.change}
                </span>
              </div>
              <p className="text-2xl font-serif text-white">{k.val}</p>
              <p className="text-white/40 text-sm mt-1">{k.label}</p>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Leads Table */}
          <div className="lg:col-span-2 glass rounded-2xl p-6">
            <h3 className="font-serif text-lg mb-4">Recent Leads</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead><tr className="text-white/40 text-left"><th className="pb-3">Name</th><th className="pb-3">Model</th><th className="pb-3">Status</th><th className="pb-3">Date</th></tr></thead>
                <tbody>
                  {leads.map(l => (
                    <tr key={l.name} className="border-b border-white/5">
                      <td className="py-3 text-white">{l.name}</td>
                      <td className="py-3 text-white/60">{l.model}</td>
                      <td className="py-3"><span className={`px-2.5 py-1 rounded-full text-xs ${statusColor[l.status]}`}>{l.status}</span></td>
                      <td className="py-3 text-white/40">{l.date}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Activity Feed */}
          <div className="glass rounded-2xl p-6">
            <h3 className="font-serif text-lg mb-4">Activity</h3>
            <div className="space-y-4">
              {activities.map((a, i) => (
                <div key={i} className="flex gap-3">
                  <div className="w-2 h-2 rounded-full bg-[#C9A96E] mt-2 shrink-0" />
                  <div>
                    <p className="text-white/70 text-sm">{a.text}</p>
                    <p className="text-white/30 text-xs mt-0.5">{a.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mt-8">
          <h3 className="font-serif text-lg mb-4">Quick Actions</h3>
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
            {quickActions.map(a => (
              <button key={a.label} className="glass glass-hover rounded-xl p-4 flex flex-col items-center gap-2">
                <a.icon className="w-5 h-5 text-[#C9A96E]" />
                <span className="text-white/60 text-xs">{a.label}</span>
              </button>
            ))}
          </div>
        </div>
      </motion.div>
    </AdminShell>
  );
}

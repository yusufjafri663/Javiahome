'use client';

import { motion } from 'framer-motion';
import AdminLayout from '@/components/layout/AdminLayout';
import { 
  Users, Phone, Calendar, FileText, TrendingUp, 
  ArrowUpRight, Clock, CheckCircle, XCircle, AlertCircle
} from 'lucide-react';

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const stagger = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const pipelineStages = [
  { name: 'New Leads', count: 45, value: '₹12.5Cr', color: 'bg-blue-500' },
  { name: 'Contacted', count: 32, value: '₹9.2Cr', color: 'bg-indigo-500' },
  { name: 'Qualified', count: 18, value: '₹6.8Cr', color: 'bg-purple-500' },
  { name: 'Proposal Sent', count: 12, value: '₹5.1Cr', color: 'bg-orange-500' },
  { name: 'Negotiation', count: 8, value: '₹3.4Cr', color: 'bg-yellow-500' },
  { name: 'Won', count: 5, value: '₹2.1Cr', color: 'bg-emerald-500' },
];

const todaysTasks = [
  { task: 'Follow up with Anand Patel - Aurora Villa', time: '10:00 AM', type: 'call', done: false },
  { task: 'Site visit with Meera Reddy - Bangalore', time: '11:30 AM', type: 'visit', done: false },
  { task: 'Send quotation to Rahul Singh', time: '2:00 PM', type: 'quote', done: true },
  { task: 'Meeting with Karthik - Contract discussion', time: '4:00 PM', type: 'meeting', done: false },
  { task: 'WhatsApp follow-up batch (12 leads)', time: '5:30 PM', type: 'whatsapp', done: false },
];

const topLeads = [
  { name: 'Suresh Gupta', budget: '₹1.5Cr', model: 'Aurora Villa', score: 92, lastContact: '1 day ago' },
  { name: 'Kavitha Menon', budget: '₹85L', model: 'Zenith Smart Home', score: 87, lastContact: '2 days ago' },
  { name: 'Arjun Kapoor', budget: '₹45L', model: 'Horizon Cabin', score: 78, lastContact: '3 days ago' },
  { name: 'Neha Agarwal', budget: '₹1.2Cr', model: 'Terra Farmhouse', score: 75, lastContact: '4 days ago' },
];

export default function CRMDashboard() {
  return (
    <AdminLayout>
      <motion.div initial="hidden" animate="visible" variants={stagger}>
        <motion.div variants={fadeUp} className="mb-8">
          <h1 className="text-3xl font-display text-white mb-2">Sales CRM</h1>
          <p className="text-white/50">Manage your sales pipeline and close more deals.</p>
        </motion.div>

        {/* KPIs */}
        <motion.div variants={fadeUp} className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {[
            { label: 'Total Pipeline Value', value: '₹39.1Cr', icon: TrendingUp, change: '+₹4.2Cr' },
            { label: 'Calls Today', value: '8/12', icon: Phone, change: '4 remaining' },
            { label: 'Meetings This Week', value: '6', icon: Calendar, change: '2 upcoming' },
            { label: 'Quotes Pending', value: '15', icon: FileText, change: '3 expiring soon' },
          ].map((kpi) => (
            <div key={kpi.label} className="luxury-card">
              <kpi.icon className="w-5 h-5 text-luxury-gold mb-3" />
              <div className="text-2xl font-bold text-white mb-1">{kpi.value}</div>
              <div className="text-white/40 text-sm">{kpi.label}</div>
              <div className="text-luxury-gold/70 text-xs mt-2">{kpi.change}</div>
            </div>
          ))}
        </motion.div>

        {/* Pipeline */}
        <motion.div variants={fadeUp} className="luxury-card mb-8">
          <h3 className="text-lg font-semibold text-white mb-6">Sales Pipeline</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {pipelineStages.map((stage) => (
              <div key={stage.name} className="text-center p-4 bg-white/5 rounded-xl border border-white/5">
                <div className={`w-3 h-3 rounded-full ${stage.color} mx-auto mb-2`} />
                <div className="text-white text-2xl font-bold">{stage.count}</div>
                <div className="text-white/40 text-xs mt-1">{stage.name}</div>
                <div className="text-luxury-gold text-xs mt-1">{stage.value}</div>
              </div>
            ))}
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Today's Tasks */}
          <motion.div variants={fadeUp}>
            <div className="luxury-card">
              <h3 className="text-lg font-semibold text-white mb-6">Today&apos;s Tasks</h3>
              <div className="space-y-3">
                {todaysTasks.map((task, i) => (
                  <div key={i} className={`flex items-start gap-3 p-3 rounded-lg ${task.done ? 'bg-emerald-500/5' : 'bg-white/5'}`}>
                    <div className="mt-0.5">
                      {task.done ? (
                        <CheckCircle className="w-4 h-4 text-emerald-400" />
                      ) : (
                        <Clock className="w-4 h-4 text-white/30" />
                      )}
                    </div>
                    <div className="flex-1">
                      <p className={`text-sm ${task.done ? 'text-white/40 line-through' : 'text-white/80'}`}>
                        {task.task}
                      </p>
                      <p className="text-white/30 text-xs mt-1">{task.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Hot Leads */}
          <motion.div variants={fadeUp}>
            <div className="luxury-card">
              <h3 className="text-lg font-semibold text-white mb-6">Hot Leads</h3>
              <div className="space-y-4">
                {topLeads.map((lead) => (
                  <div key={lead.name} className="flex items-center gap-4 p-3 bg-white/5 rounded-lg">
                    <div className="w-10 h-10 rounded-full bg-luxury-gold/20 flex items-center justify-center flex-shrink-0">
                      <span className="text-luxury-gold font-semibold text-sm">{lead.name.charAt(0)}</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <p className="text-white text-sm font-medium truncate">{lead.name}</p>
                        <span className="text-luxury-gold text-xs font-bold">{lead.score}%</span>
                      </div>
                      <p className="text-white/40 text-xs">{lead.model} &bull; {lead.budget}</p>
                      <p className="text-white/30 text-xs">Last contact: {lead.lastContact}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </AdminLayout>
  );
}

'use client';

import { motion } from 'framer-motion';
import AdminLayout from '@/components/layout/AdminLayout';
import { Users, Phone, DollarSign, TrendingUp, CheckSquare, Clock, ArrowRight, MessageCircle } from 'lucide-react';

const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } };

const pipeline = [
  { stage: 'New Inquiry', count: 12, value: '₹8.5Cr', color: 'border-blue-400' },
  { stage: 'Consultation', count: 8, value: '₹6.2Cr', color: 'border-yellow-400' },
  { stage: 'Proposal Sent', count: 5, value: '₹4.8Cr', color: 'border-purple-400' },
  { stage: 'Negotiation', count: 3, value: '₹3.1Cr', color: 'border-orange-400' },
  { stage: 'Won', count: 2, value: '₹2.4Cr', color: 'border-green-400' },
];

const tasks = [
  { id: 1, task: 'Follow up with Vikram Singh', priority: 'High', due: 'Today', status: 'pending' },
  { id: 2, task: 'Send proposal to Priya Mehta', priority: 'High', due: 'Today', status: 'pending' },
  { id: 3, task: 'Schedule factory tour for Arjun', priority: 'Medium', due: 'Tomorrow', status: 'pending' },
  { id: 4, task: 'Review Rohit Sharma contract', priority: 'Medium', due: 'Dec 18', status: 'pending' },
  { id: 5, task: 'Prepare quote for custom villa', priority: 'Low', due: 'Dec 20', status: 'completed' },
];

const hotLeads = [
  { name: 'Vikram Singh', model: 'Aurora Villa', budget: '₹1.5Cr', lastContact: '2 hours ago', probability: 85 },
  { name: 'Rohit Sharma', model: 'Aurora Villa', budget: '₹1.8Cr', lastContact: '1 day ago', probability: 75 },
  { name: 'Arjun Reddy', model: 'Nomad', budget: '₹20L', lastContact: '3 hours ago', probability: 90 },
];

export default function CRMDashboardPage() {
  return (
    <AdminLayout>
      <div className="space-y-8">
        {/* Header */}
        <motion.div initial="hidden" animate="visible" variants={fadeUp}>
          <h1 className="text-2xl font-display text-white">Sales CRM</h1>
          <p className="text-white/50 mt-1">Manage your sales pipeline and client relationships</p>
        </motion.div>

        {/* Quick Stats */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-6"
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          transition={{ delay: 0.1 }}
        >
          {[
            { label: 'Active Leads', value: '30', icon: Users },
            { label: 'Calls Today', value: '8', icon: Phone },
            { label: 'Pipeline Value', value: '₹25Cr', icon: DollarSign },
            { label: 'Win Rate', value: '24%', icon: TrendingUp },
          ].map((stat) => (
            <div key={stat.label} className="luxury-card !p-5">
              <stat.icon className="w-5 h-5 text-luxury-gold mb-2" />
              <p className="text-xl font-display text-white">{stat.value}</p>
              <p className="text-xs text-white/50 mt-1">{stat.label}</p>
            </div>
          ))}
        </motion.div>

        {/* Pipeline */}
        <motion.div
          className="luxury-card"
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          transition={{ delay: 0.2 }}
        >
          <h3 className="text-lg font-display text-white mb-6">Sales Pipeline</h3>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {pipeline.map((stage) => (
              <div key={stage.stage} className={`p-4 bg-white/[0.02] rounded-xl border-l-4 ${stage.color}`}>
                <p className="text-sm text-white font-medium">{stage.stage}</p>
                <p className="text-2xl font-display text-white mt-2">{stage.count}</p>
                <p className="text-xs text-white/50 mt-1">{stage.value}</p>
              </div>
            ))}
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Tasks */}
          <motion.div
            className="luxury-card"
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            transition={{ delay: 0.3 }}
          >
            <h3 className="text-lg font-display text-white mb-4">Today&apos;s Tasks</h3>
            <div className="space-y-3">
              {tasks.map((task) => (
                <div key={task.id} className="flex items-start gap-3 p-3 bg-white/[0.02] rounded-xl">
                  <CheckSquare className={`w-5 h-5 mt-0.5 flex-shrink-0 ${task.status === 'completed' ? 'text-green-400' : 'text-white/30'}`} />
                  <div className="flex-1">
                    <p className={`text-sm ${task.status === 'completed' ? 'text-white/40 line-through' : 'text-white'}`}>{task.task}</p>
                    <div className="flex items-center gap-3 mt-1">
                      <span className={`text-xs px-2 py-0.5 rounded ${
                        task.priority === 'High' ? 'bg-red-500/10 text-red-400' :
                        task.priority === 'Medium' ? 'bg-yellow-500/10 text-yellow-400' :
                        'bg-blue-500/10 text-blue-400'
                      }`}>{task.priority}</span>
                      <span className="text-xs text-white/40 flex items-center gap-1">
                        <Clock className="w-3 h-3" /> {task.due}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Hot Leads */}
          <motion.div
            className="luxury-card"
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            transition={{ delay: 0.4 }}
          >
            <h3 className="text-lg font-display text-white mb-4">Hot Leads</h3>
            <div className="space-y-4">
              {hotLeads.map((lead) => (
                <div key={lead.name} className="p-4 bg-white/[0.02] rounded-xl border border-white/5">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-sm text-white font-medium">{lead.name}</p>
                    <span className="text-xs bg-red-500/10 text-red-400 px-2 py-0.5 rounded-full">{lead.probability}%</span>
                  </div>
                  <p className="text-xs text-white/60">{lead.model} • {lead.budget}</p>
                  <div className="flex items-center justify-between mt-3">
                    <span className="text-xs text-white/40">Last: {lead.lastContact}</span>
                    <div className="flex gap-2">
                      <button className="p-1.5 rounded bg-white/5 hover:bg-white/10 text-white/40 hover:text-white">
                        <Phone className="w-3.5 h-3.5" />
                      </button>
                      <button className="p-1.5 rounded bg-white/5 hover:bg-white/10 text-white/40 hover:text-white">
                        <MessageCircle className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </AdminLayout>
  );
}

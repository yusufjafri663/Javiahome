'use client';

import { motion } from 'framer-motion';
import { Phone, Mail, CheckSquare, Users } from 'lucide-react';
import AdminShell from '@/components/AdminShell';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

const pipeline = [
  { stage: 'New', count: 24, color: 'bg-blue-400' },
  { stage: 'Contacted', count: 18, color: 'bg-purple-400' },
  { stage: 'Qualified', count: 12, color: 'bg-gold' },
  { stage: 'Proposal', count: 8, color: 'bg-orange-400' },
  { stage: 'Negotiation', count: 5, color: 'bg-pink-400' },
  { stage: 'Won', count: 3, color: 'bg-green-400' },
];

const todayTasks = [
  { task: 'Follow up with Vikram Patel', type: 'call', time: '10:00 AM', done: false },
  { task: 'Send proposal to Ananya Gupta', type: 'email', time: '11:30 AM', done: true },
  { task: 'Site visit with Karthik - HSR Layout', type: 'visit', time: '2:00 PM', done: false },
  { task: 'Call back Meera Nair', type: 'call', time: '4:00 PM', done: false },
  { task: 'Update project timeline for JH-039', type: 'task', time: '5:00 PM', done: false },
];

const hotLeads = [
  { name: 'Ananya Gupta', model: 'Zenith', score: 92, lastContact: '2 hours ago' },
  { name: 'Karthik Rajan', model: 'Vertex', score: 88, lastContact: '1 day ago' },
  { name: 'Vikram Patel', model: 'Aurora', score: 85, lastContact: '3 hours ago' },
];

export default function CRMDashboard() {
  return (
    <AdminShell>
      <div className="space-y-8">
        <div>
          <h1 className="text-2xl font-serif text-white">CRM Dashboard</h1>
          <p className="text-white/50 text-sm mt-1">Manage your sales pipeline and relationships.</p>
        </div>

        {/* Pipeline */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="bg-surface border border-surface-border rounded-xl p-6"
        >
          <h2 className="text-lg font-serif text-white mb-6">Sales Pipeline</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {pipeline.map((stage) => (
              <div key={stage.stage} className="text-center p-4 bg-midnight rounded-xl border border-surface-border">
                <div className={`w-3 h-3 rounded-full ${stage.color} mx-auto mb-3`} />
                <div className="text-2xl font-serif text-white">{stage.count}</div>
                <div className="text-xs text-white/50 mt-1">{stage.stage}</div>
              </div>
            ))}
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Today's Tasks */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-surface border border-surface-border rounded-xl p-6"
          >
            <h2 className="text-lg font-serif text-white mb-6">Today&apos;s Tasks</h2>
            <div className="space-y-3">
              {todayTasks.map((task, i) => (
                <div key={i} className={`flex items-center gap-3 p-3 rounded-lg border ${task.done ? 'border-green-500/20 bg-green-500/5' : 'border-surface-border'}`}>
                  <CheckSquare className={`w-4 h-4 flex-shrink-0 ${task.done ? 'text-green-400' : 'text-white/30'}`} />
                  <div className="flex-1">
                    <p className={`text-sm ${task.done ? 'text-white/40 line-through' : 'text-white/80'}`}>{task.task}</p>
                    <p className="text-xs text-white/30 mt-0.5">{task.time}</p>
                  </div>
                  {task.type === 'call' && <Phone className="w-4 h-4 text-gold/50" />}
                  {task.type === 'email' && <Mail className="w-4 h-4 text-gold/50" />}
                  {task.type === 'visit' && <Users className="w-4 h-4 text-gold/50" />}
                </div>
              ))}
            </div>
          </motion.div>

          {/* Hot Leads */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.5, delay: 0.3 }}
            className="bg-surface border border-surface-border rounded-xl p-6"
          >
            <h2 className="text-lg font-serif text-white mb-6">Hot Leads</h2>
            <div className="space-y-4">
              {hotLeads.map((lead) => (
                <div key={lead.name} className="flex items-center justify-between p-4 bg-midnight rounded-xl border border-surface-border">
                  <div>
                    <p className="text-white font-medium">{lead.name}</p>
                    <p className="text-xs text-white/40 mt-1">Interested in {lead.model}</p>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-2">
                      <div className="w-10 h-2 bg-surface-border rounded-full overflow-hidden">
                        <div className="h-full bg-gold rounded-full" style={{ width: `${lead.score}%` }} />
                      </div>
                      <span className="text-sm text-gold">{lead.score}</span>
                    </div>
                    <p className="text-xs text-white/30 mt-1">{lead.lastContact}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </AdminShell>
  );
}

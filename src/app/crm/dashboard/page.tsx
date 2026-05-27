'use client';
import { motion } from 'framer-motion';
import { CheckSquare, Users } from 'lucide-react';
import AdminShell from '@/components/AdminShell';

const pipeline = [
  { stage: 'New', count: 45, color: 'bg-blue-400' },
  { stage: 'Contacted', count: 32, color: 'bg-yellow-400' },
  { stage: 'Qualified', count: 18, color: 'bg-green-400' },
  { stage: 'Proposal', count: 12, color: 'bg-purple-400' },
  { stage: 'Negotiation', count: 8, color: 'bg-orange-400' },
  { stage: 'Won', count: 5, color: 'bg-emerald-400' },
];

const tasks = [
  { text: 'Follow up with Rahul Mehta – Villa inquiry', done: false },
  { text: 'Send revised proposal to Arjun Patel', done: false },
  { text: 'Schedule site visit – Priya Sharma', done: true },
  { text: 'Update CRM notes for Neha Gupta', done: false },
  { text: 'Prepare presentation for new leads batch', done: true },
];

const hotLeads = [
  { name: 'Arjun Patel', model: 'Grand Estate', score: 91, budget: '₹1.5-2Cr' },
  { name: 'Rahul Mehta', model: 'Villa Moderna', score: 85, budget: '₹80-90L' },
  { name: 'Vikram Singh', model: 'Forest Cabin', score: 78, budget: '₹30-35L' },
  { name: 'Priya Sharma', model: 'Smart Compact', score: 72, budget: '₹35-40L' },
];

export default function CRMDashboard() {
  return (
    <AdminShell>
      <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
        <h1 className="font-serif text-2xl mb-8">CRM Dashboard</h1>

        {/* Pipeline */}
        <div className="glass rounded-2xl p-6 mb-6">
          <h3 className="font-serif text-lg mb-4">Sales Pipeline</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {pipeline.map(p => (
              <div key={p.stage} className="text-center">
                <div className={`w-12 h-12 rounded-full ${p.color}/20 flex items-center justify-center mx-auto mb-2`}>
                  <span className="text-white font-serif text-lg">{p.count}</span>
                </div>
                <p className="text-white/50 text-xs">{p.stage}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Today's Tasks */}
          <div className="glass rounded-2xl p-6">
            <h3 className="font-serif text-lg mb-4 flex items-center gap-2"><CheckSquare className="w-5 h-5 text-[#C9A96E]" />Today&apos;s Tasks</h3>
            <div className="space-y-3">
              {tasks.map((t, i) => (
                <div key={i} className="flex items-start gap-3 py-2 border-b border-white/5">
                  <div className={`w-4 h-4 rounded border mt-0.5 shrink-0 ${t.done ? 'bg-[#C9A96E] border-[#C9A96E]' : 'border-white/20'}`} />
                  <span className={`text-sm ${t.done ? 'text-white/30 line-through' : 'text-white/70'}`}>{t.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Hot Leads */}
          <div className="glass rounded-2xl p-6">
            <h3 className="font-serif text-lg mb-4 flex items-center gap-2"><Users className="w-5 h-5 text-[#C9A96E]" />Hot Leads</h3>
            <div className="space-y-3">
              {hotLeads.map(l => (
                <div key={l.name} className="glass rounded-xl p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-white font-medium text-sm">{l.name}</span>
                    <span className="px-2 py-0.5 rounded-full bg-[#C9A96E]/10 text-[#C9A96E] text-xs font-mono">{l.score}</span>
                  </div>
                  <div className="flex items-center justify-between text-xs text-white/40">
                    <span>{l.model}</span>
                    <span>{l.budget}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </AdminShell>
  );
}

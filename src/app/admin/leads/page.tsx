'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Eye, Phone, MoreVertical } from 'lucide-react';
import AdminShell from '@/components/AdminShell';

const statuses = ['All', 'New', 'Contacted', 'Qualified', 'Proposal', 'Negotiation'];

const leads = [
  { name: 'Rahul Mehta', source: 'Website', model: 'Villa Moderna', budget: '₹80-90L', status: 'New', score: 85 },
  { name: 'Priya Sharma', source: 'Referral', model: 'Smart Compact', budget: '₹35-40L', status: 'Contacted', score: 72 },
  { name: 'Arjun Patel', source: 'Google Ads', model: 'Grand Estate', budget: '₹1.5-2Cr', status: 'Qualified', score: 91 },
  { name: 'Neha Gupta', source: 'Instagram', model: 'Tiny Zen', budget: '₹20-25L', status: 'Proposal', score: 68 },
  { name: 'Vikram Singh', source: 'Website', model: 'Forest Cabin', budget: '₹30-35L', status: 'Negotiation', score: 78 },
  { name: 'Anita Desai', source: 'WhatsApp', model: 'Urban Pod', budget: '₹15-20L', status: 'New', score: 55 },
];

const statusColor: Record<string, string> = {
  New: 'bg-blue-500/10 text-blue-400',
  Contacted: 'bg-yellow-500/10 text-yellow-400',
  Qualified: 'bg-green-500/10 text-green-400',
  Proposal: 'bg-purple-500/10 text-purple-400',
  Negotiation: 'bg-orange-500/10 text-orange-400',
};

export default function LeadsPage() {
  const [active, setActive] = useState('All');
  const filtered = active === 'All' ? leads : leads.filter(l => l.status === active);

  return (
    <AdminShell>
      <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
        <h1 className="font-serif text-2xl mb-8">Lead Management</h1>

        <div className="flex flex-wrap gap-2 mb-6">
          {statuses.map(s => (
            <button key={s} onClick={() => setActive(s)} className={`px-4 py-2 rounded-full text-sm transition-all ${active === s ? 'bg-[#C9A96E] text-black font-medium' : 'bg-white/5 text-white/60 hover:bg-white/10'}`}>
              {s}
            </button>
          ))}
        </div>

        <div className="glass rounded-2xl p-6">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead><tr className="text-white/40 text-left"><th className="pb-3">Name</th><th className="pb-3">Source</th><th className="pb-3">Model</th><th className="pb-3">Budget</th><th className="pb-3">Status</th><th className="pb-3">Score</th><th className="pb-3">Actions</th></tr></thead>
              <tbody>
                {filtered.map(l => (
                  <tr key={l.name} className="border-b border-white/5">
                    <td className="py-3 text-white font-medium">{l.name}</td>
                    <td className="py-3 text-white/60">{l.source}</td>
                    <td className="py-3 text-white/60">{l.model}</td>
                    <td className="py-3 text-white/60">{l.budget}</td>
                    <td className="py-3"><span className={`px-2.5 py-1 rounded-full text-xs ${statusColor[l.status]}`}>{l.status}</span></td>
                    <td className="py-3">
                      <div className="flex items-center gap-2">
                        <div className="w-16 h-1.5 bg-white/10 rounded-full overflow-hidden">
                          <div className="h-full bg-[#C9A96E] rounded-full" style={{ width: `${l.score}%` }} />
                        </div>
                        <span className="text-white/40 text-xs">{l.score}</span>
                      </div>
                    </td>
                    <td className="py-3">
                      <div className="flex items-center gap-1">
                        <button className="p-1.5 rounded-lg hover:bg-white/5"><Eye className="w-4 h-4 text-white/40" /></button>
                        <button className="p-1.5 rounded-lg hover:bg-white/5"><Phone className="w-4 h-4 text-white/40" /></button>
                        <button className="p-1.5 rounded-lg hover:bg-white/5"><MoreVertical className="w-4 h-4 text-white/40" /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </motion.div>
    </AdminShell>
  );
}

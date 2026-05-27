'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MoreVertical } from 'lucide-react';
import AdminShell from '@/components/AdminShell';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

const statusFilters = ['All', 'New', 'Contacted', 'Qualified', 'Proposal', 'Won', 'Lost'];

const leads = [
  { name: 'Vikram Patel', email: 'vikram@email.com', source: 'Website', model: 'Aurora', budget: '₹85L', status: 'New', score: 85 },
  { name: 'Ananya Gupta', email: 'ananya@email.com', source: 'Referral', model: 'Zenith', budget: '₹1.2Cr', status: 'Contacted', score: 92 },
  { name: 'Rahul Sharma', email: 'rahul@email.com', source: 'Ad Campaign', model: 'Horizon', budget: '₹62L', status: 'Qualified', score: 78 },
  { name: 'Meera Nair', email: 'meera@email.com', source: 'Website', model: 'Terra', budget: '₹48L', status: 'New', score: 65 },
  { name: 'Karthik Rajan', email: 'karthik@email.com', source: 'Event', model: 'Vertex', budget: '₹95L', status: 'Proposal', score: 88 },
  { name: 'Suresh Kumar', email: 'suresh@email.com', source: 'Website', model: 'Aurora', budget: '₹85L', status: 'Won', score: 95 },
];

export default function LeadsPage() {
  const [activeFilter, setActiveFilter] = useState('All');

  const filtered = activeFilter === 'All' ? leads : leads.filter(l => l.status === activeFilter);

  return (
    <AdminShell>
      <div className="space-y-8">
        <div>
          <h1 className="text-2xl font-serif text-white">Lead Management</h1>
          <p className="text-white/50 text-sm mt-1">Track and manage all incoming leads.</p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-2">
          {statusFilters.map((f) => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              className={`px-4 py-2 rounded-full text-xs transition-all ${
                activeFilter === f
                  ? 'bg-gold text-midnight font-medium'
                  : 'bg-surface border border-surface-border text-white/60 hover:border-gold/30'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Table */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          transition={{ duration: 0.5 }}
          className="bg-surface border border-surface-border rounded-xl p-6"
        >
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-surface-border">
                  <th className="text-left py-3 text-white/40 font-normal">Name</th>
                  <th className="text-left py-3 text-white/40 font-normal">Source</th>
                  <th className="text-left py-3 text-white/40 font-normal">Model</th>
                  <th className="text-left py-3 text-white/40 font-normal">Budget</th>
                  <th className="text-left py-3 text-white/40 font-normal">Status</th>
                  <th className="text-left py-3 text-white/40 font-normal">Score</th>
                  <th className="text-right py-3 text-white/40 font-normal">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((lead) => (
                  <tr key={lead.email} className="border-b border-surface-border/50">
                    <td className="py-3">
                      <div className="text-white font-medium">{lead.name}</div>
                      <div className="text-xs text-white/40">{lead.email}</div>
                    </td>
                    <td className="py-3 text-white/50">{lead.source}</td>
                    <td className="py-3 text-white/70">{lead.model}</td>
                    <td className="py-3 text-gold">{lead.budget}</td>
                    <td className="py-3">
                      <span className={`px-2 py-1 text-xs rounded-full border ${
                        lead.status === 'Won' ? 'bg-green-500/10 text-green-400 border-green-500/20' :
                        lead.status === 'Lost' ? 'bg-red-500/10 text-red-400 border-red-500/20' :
                        'bg-gold/10 text-gold border-gold/20'
                      }`}>
                        {lead.status}
                      </span>
                    </td>
                    <td className="py-3">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-2 bg-surface-border rounded-full overflow-hidden">
                          <div className="h-full bg-gold rounded-full" style={{ width: `${lead.score}%` }} />
                        </div>
                        <span className="text-xs text-white/50">{lead.score}</span>
                      </div>
                    </td>
                    <td className="py-3">
                      <div className="flex items-center justify-end gap-1">
                        <button className="p-2 text-white/40 hover:text-gold transition-colors"><Phone className="w-3.5 h-3.5" /></button>
                        <button className="p-2 text-white/40 hover:text-gold transition-colors"><Mail className="w-3.5 h-3.5" /></button>
                        <button className="p-2 text-white/40 hover:text-white transition-colors"><MoreVertical className="w-3.5 h-3.5" /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </AdminShell>
  );
}

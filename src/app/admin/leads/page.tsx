'use client';

import { motion } from 'framer-motion';
import AdminLayout from '@/components/layout/AdminLayout';
import { Users, Filter, Plus, Phone, Mail, MessageCircle, MoreVertical } from 'lucide-react';
import { useState } from 'react';

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const stagger = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const leads = [
  { id: 1, name: 'Anand Patel', email: 'anand@email.com', phone: '+91 98765 43210', source: 'Website', model: 'Aurora Villa', budget: '₹1.5Cr', status: 'new', score: 85, assignedTo: 'Ravi', date: '2 hours ago' },
  { id: 2, name: 'Meera Reddy', email: 'meera@email.com', phone: '+91 87654 32109', source: 'Instagram', model: 'Zenith Smart Home', budget: '₹85L', status: 'contacted', score: 72, assignedTo: 'Priya', date: '5 hours ago' },
  { id: 3, name: 'Rahul Singh', email: 'rahul@email.com', phone: '+91 76543 21098', source: 'Google Ads', model: 'Nomad Tiny Home', budget: '₹25L', status: 'qualified', score: 68, assignedTo: 'Ravi', date: '1 day ago' },
  { id: 4, name: 'Priya Sharma', email: 'priya@email.com', phone: '+91 65432 10987', source: 'Referral', model: 'Horizon Cabin', budget: '₹45L', status: 'proposal_sent', score: 90, assignedTo: 'Amit', date: '2 days ago' },
  { id: 5, name: 'Karthik Nair', email: 'karthik@email.com', phone: '+91 54321 09876', source: 'WhatsApp', model: 'Terra Farmhouse', budget: '₹1.2Cr', status: 'negotiation', score: 95, assignedTo: 'Priya', date: '3 days ago' },
  { id: 6, name: 'Neha Agarwal', email: 'neha@email.com', phone: '+91 43210 98765', source: 'Website', model: 'Custom Villa', budget: '₹2Cr', status: 'new', score: 88, assignedTo: 'Unassigned', date: '4 hours ago' },
];

const statusColors: Record<string, string> = {
  new: 'bg-green-500/20 text-green-400',
  contacted: 'bg-blue-500/20 text-blue-400',
  qualified: 'bg-purple-500/20 text-purple-400',
  proposal_sent: 'bg-orange-500/20 text-orange-400',
  negotiation: 'bg-yellow-500/20 text-yellow-400',
  won: 'bg-emerald-500/20 text-emerald-400',
  lost: 'bg-red-500/20 text-red-400',
};

export default function LeadsPage() {
  const [statusFilter, setStatusFilter] = useState('all');

  const filteredLeads = statusFilter === 'all' ? leads : leads.filter(l => l.status === statusFilter);

  return (
    <AdminLayout>
      <motion.div initial="hidden" animate="visible" variants={stagger}>
        <motion.div variants={fadeUp} className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-display text-white mb-2">Lead Management</h1>
            <p className="text-white/50">Track, assign, and convert leads into clients.</p>
          </div>
          <button className="luxury-button flex items-center gap-2 text-sm">
            <Plus className="w-4 h-4" />
            Add Lead
          </button>
        </motion.div>

        {/* Filters */}
        <motion.div variants={fadeUp} className="flex flex-wrap gap-2 mb-6">
          {['all', 'new', 'contacted', 'qualified', 'proposal_sent', 'negotiation', 'won', 'lost'].map((status) => (
            <button
              key={status}
              onClick={() => setStatusFilter(status)}
              className={`px-4 py-2 rounded-full text-xs transition-all ${
                statusFilter === status ? 'bg-luxury-gold text-white' : 'bg-white/5 text-white/60 hover:bg-white/10'
              }`}
            >
              {status === 'all' ? 'All Leads' : status.replace('_', ' ')}
            </button>
          ))}
        </motion.div>

        {/* Leads Table */}
        <motion.div variants={fadeUp} className="luxury-card">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/5">
                  <th className="text-left py-3 text-white/40 text-xs uppercase tracking-wider">Lead</th>
                  <th className="text-left py-3 text-white/40 text-xs uppercase tracking-wider">Source</th>
                  <th className="text-left py-3 text-white/40 text-xs uppercase tracking-wider">Model</th>
                  <th className="text-left py-3 text-white/40 text-xs uppercase tracking-wider">Budget</th>
                  <th className="text-left py-3 text-white/40 text-xs uppercase tracking-wider">Status</th>
                  <th className="text-left py-3 text-white/40 text-xs uppercase tracking-wider">Score</th>
                  <th className="text-left py-3 text-white/40 text-xs uppercase tracking-wider">Assigned</th>
                  <th className="text-left py-3 text-white/40 text-xs uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredLeads.map((lead) => (
                  <tr key={lead.id} className="border-b border-white/5 last:border-0 hover:bg-white/5">
                    <td className="py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-luxury-gold/20 flex items-center justify-center">
                          <span className="text-luxury-gold text-xs font-bold">{lead.name.charAt(0)}</span>
                        </div>
                        <div>
                          <p className="text-white text-sm">{lead.name}</p>
                          <p className="text-white/30 text-xs">{lead.date}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 text-white/60 text-sm">{lead.source}</td>
                    <td className="py-4 text-white/60 text-sm">{lead.model}</td>
                    <td className="py-4 text-white font-medium text-sm">{lead.budget}</td>
                    <td className="py-4">
                      <span className={`px-2 py-1 rounded-full text-xs ${statusColors[lead.status]}`}>
                        {lead.status.replace('_', ' ')}
                      </span>
                    </td>
                    <td className="py-4">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-2 bg-white/5 rounded-full overflow-hidden">
                          <div className="h-full bg-luxury-gold rounded-full" style={{ width: `${lead.score}%` }} />
                        </div>
                        <span className="text-luxury-gold text-xs">{lead.score}</span>
                      </div>
                    </td>
                    <td className="py-4 text-white/60 text-sm">{lead.assignedTo}</td>
                    <td className="py-4">
                      <div className="flex items-center gap-1">
                        <button className="p-1.5 hover:bg-white/10 rounded transition-colors" title="Call">
                          <Phone className="w-3.5 h-3.5 text-white/40" />
                        </button>
                        <button className="p-1.5 hover:bg-white/10 rounded transition-colors" title="Email">
                          <Mail className="w-3.5 h-3.5 text-white/40" />
                        </button>
                        <button className="p-1.5 hover:bg-white/10 rounded transition-colors" title="WhatsApp">
                          <MessageCircle className="w-3.5 h-3.5 text-white/40" />
                        </button>
                        <button className="p-1.5 hover:bg-white/10 rounded transition-colors" title="More">
                          <MoreVertical className="w-3.5 h-3.5 text-white/40" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </motion.div>
    </AdminLayout>
  );
}

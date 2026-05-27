'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import AdminLayout from '@/components/layout/AdminLayout';
import { Search, Filter, Download, Users, Phone, Mail, MoreVertical } from 'lucide-react';

const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } };

const leads = [
  { id: 1, name: 'Vikram Singh', email: 'vikram@email.com', phone: '+91 98765 43210', model: 'Aurora Villa', source: 'Website', status: 'Hot', budget: '₹1.5Cr', date: '2024-12-15', assignedTo: 'Ravi' },
  { id: 2, name: 'Priya Mehta', email: 'priya@email.com', phone: '+91 87654 32109', model: 'Zenith', source: 'Referral', status: 'Warm', budget: '₹85L', date: '2024-12-14', assignedTo: 'Sneha' },
  { id: 3, name: 'Arjun Reddy', email: 'arjun@email.com', phone: '+91 76543 21098', model: 'Nomad', source: 'Google Ads', status: 'Hot', budget: '₹20L', date: '2024-12-14', assignedTo: 'Ravi' },
  { id: 4, name: 'Sneha Patel', email: 'sneha@email.com', phone: '+91 65432 10987', model: 'Horizon', source: 'Website', status: 'Cold', budget: '₹45L', date: '2024-12-13', assignedTo: 'Karan' },
  { id: 5, name: 'Karan Malhotra', email: 'karan@email.com', phone: '+91 54321 09876', model: 'Terra', source: 'Social Media', status: 'Warm', budget: '₹1.2Cr', date: '2024-12-12', assignedTo: 'Sneha' },
  { id: 6, name: 'Anjali Gupta', email: 'anjali@email.com', phone: '+91 43210 98765', model: 'Vertex', source: 'Google Ads', status: 'New', budget: '₹8.5L', date: '2024-12-11', assignedTo: 'Unassigned' },
  { id: 7, name: 'Rohit Sharma', email: 'rohit@email.com', phone: '+91 32109 87654', model: 'Aurora Villa', source: 'Referral', status: 'Hot', budget: '₹1.8Cr', date: '2024-12-10', assignedTo: 'Ravi' },
];

export default function LeadsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const filtered = leads.filter((lead) => {
    const matchesSearch = lead.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lead.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || lead.status.toLowerCase() === statusFilter.toLowerCase();
    return matchesSearch && matchesStatus;
  });

  return (
    <AdminLayout>
      <div className="space-y-8">
        {/* Header */}
        <motion.div
          className="flex items-center justify-between"
          initial="hidden"
          animate="visible"
          variants={fadeUp}
        >
          <div>
            <h1 className="text-2xl font-display text-white">Lead Management</h1>
            <p className="text-white/50 mt-1">{leads.length} total leads</p>
          </div>
          <div className="flex items-center gap-3">
            <button className="luxury-button-outline text-sm !px-4 !py-2">
              <Download className="w-4 h-4" /> Export
            </button>
            <button className="luxury-button text-sm !px-4 !py-2">
              <Users className="w-4 h-4" /> Add Lead
            </button>
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-4"
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          transition={{ delay: 0.1 }}
        >
          {[
            { label: 'Hot Leads', value: leads.filter(l => l.status === 'Hot').length, color: 'text-red-400' },
            { label: 'Warm Leads', value: leads.filter(l => l.status === 'Warm').length, color: 'text-yellow-400' },
            { label: 'Cold Leads', value: leads.filter(l => l.status === 'Cold').length, color: 'text-blue-400' },
            { label: 'New Leads', value: leads.filter(l => l.status === 'New').length, color: 'text-green-400' },
          ].map((stat) => (
            <div key={stat.label} className="luxury-card !p-4 text-center">
              <p className={`text-2xl font-display ${stat.color}`}>{stat.value}</p>
              <p className="text-xs text-white/50 mt-1">{stat.label}</p>
            </div>
          ))}
        </motion.div>

        {/* Filters */}
        <motion.div
          className="flex flex-col md:flex-row gap-4"
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          transition={{ delay: 0.2 }}
        >
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
            <input
              type="text"
              placeholder="Search leads..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="luxury-input !pl-11 !py-3 text-sm"
            />
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            <Filter className="w-4 h-4 text-white/40" />
            {['all', 'Hot', 'Warm', 'Cold', 'New'].map((status) => (
              <button
                key={status}
                onClick={() => setStatusFilter(status)}
                className={`px-3 py-1.5 rounded-lg text-xs capitalize transition-all ${
                  statusFilter === status
                    ? 'bg-luxury-gold text-white'
                    : 'bg-white/5 border border-white/10 text-white/60'
                }`}
              >
                {status}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Leads Table */}
        <motion.div
          className="luxury-card !p-0 overflow-hidden"
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          transition={{ delay: 0.3 }}
        >
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/5 bg-white/[0.02]">
                  <th className="text-left text-xs text-white/40 font-medium py-4 px-6">Lead</th>
                  <th className="text-left text-xs text-white/40 font-medium py-4 px-6">Model</th>
                  <th className="text-left text-xs text-white/40 font-medium py-4 px-6">Source</th>
                  <th className="text-left text-xs text-white/40 font-medium py-4 px-6">Budget</th>
                  <th className="text-left text-xs text-white/40 font-medium py-4 px-6">Status</th>
                  <th className="text-left text-xs text-white/40 font-medium py-4 px-6">Assigned</th>
                  <th className="text-left text-xs text-white/40 font-medium py-4 px-6">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((lead) => (
                  <tr key={lead.id} className="border-b border-white/5 last:border-0 hover:bg-white/[0.02] transition-colors">
                    <td className="py-4 px-6">
                      <p className="text-sm text-white">{lead.name}</p>
                      <p className="text-xs text-white/40">{lead.email}</p>
                    </td>
                    <td className="py-4 px-6 text-sm text-white/70">{lead.model}</td>
                    <td className="py-4 px-6 text-sm text-white/60">{lead.source}</td>
                    <td className="py-4 px-6 text-sm text-white/70">{lead.budget}</td>
                    <td className="py-4 px-6">
                      <span className={`px-2 py-1 rounded-full text-xs ${
                        lead.status === 'Hot' ? 'bg-red-500/10 text-red-400' :
                        lead.status === 'Warm' ? 'bg-yellow-500/10 text-yellow-400' :
                        lead.status === 'New' ? 'bg-green-500/10 text-green-400' :
                        'bg-blue-500/10 text-blue-400'
                      }`}>
                        {lead.status}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-sm text-white/60">{lead.assignedTo}</td>
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-1">
                        <button className="p-1.5 rounded-lg hover:bg-white/5 text-white/40 hover:text-white">
                          <Phone className="w-3.5 h-3.5" />
                        </button>
                        <button className="p-1.5 rounded-lg hover:bg-white/5 text-white/40 hover:text-white">
                          <Mail className="w-3.5 h-3.5" />
                        </button>
                        <button className="p-1.5 rounded-lg hover:bg-white/5 text-white/40 hover:text-white">
                          <MoreVertical className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </AdminLayout>
  );
}

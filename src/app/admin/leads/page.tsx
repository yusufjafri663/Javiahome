'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import AdminShell from '@/components/AdminShell';

const filters = ['All', 'Hot', 'Warm', 'Cold', 'Converted'];

const leads = [
  { name: 'Carlos Martinez', email: 'carlos@example.com', model: 'Villa Serena', score: 92, status: 'Hot', source: 'Website', date: '2 hours ago' },
  { name: 'Sarah Johnson', email: 'sarah@example.com', model: 'Casa Nova', score: 78, status: 'Warm', source: 'Referral', date: '5 hours ago' },
  { name: 'Ahmed Rahman', email: 'ahmed@example.com', model: 'Smart Loft', score: 88, status: 'Hot', source: 'Google Ads', date: '1 day ago' },
  { name: 'Lisa Kim', email: 'lisa@example.com', model: 'Micro Pod', score: 45, status: 'Cold', source: 'Instagram', date: '2 days ago' },
  { name: 'Tom Wilson', email: 'tom@example.com', model: 'Forest Cabin', score: 65, status: 'Warm', source: 'Website', date: '3 days ago' },
  { name: 'Maria Garcia', email: 'maria@example.com', model: 'Villa Serena', score: 95, status: 'Converted', source: 'Referral', date: '4 days ago' },
  { name: 'James Lee', email: 'james@example.com', model: 'Tiny Escape', score: 55, status: 'Cold', source: 'Facebook', date: '5 days ago' },
];

export default function LeadsPage() {
  const [active, setActive] = useState('All');
  const filtered = active === 'All' ? leads : leads.filter(l => l.status === active);

  return (
    <AdminShell>
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
        <h1 className="text-ink text-[24px] font-medium mb-6">Lead Management</h1>

        <div className="flex flex-wrap gap-2 mb-6">
          {filters.map((f) => (
            <button key={f} onClick={() => setActive(f)} className={`px-4 py-2 rounded-full text-[13px] font-medium transition-colors ${active === f ? 'bg-ink text-paper' : 'bg-paper text-ash border border-canvas hover:text-ink'}`}>
              {f}
            </button>
          ))}
        </div>

        <div className="card-light p-6">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-canvas">
                <th className="text-left py-3 mono-label">Name</th>
                <th className="text-left py-3 mono-label">Model</th>
                <th className="text-left py-3 mono-label">Score</th>
                <th className="text-left py-3 mono-label">Status</th>
                <th className="text-left py-3 mono-label">Source</th>
                <th className="text-left py-3 mono-label">Date</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((lead, i) => (
                <tr key={i} className="border-b border-canvas">
                  <td className="py-3">
                    <p className="text-ink font-medium">{lead.name}</p>
                    <p className="text-fog text-[12px]">{lead.email}</p>
                  </td>
                  <td className="py-3 text-ash">{lead.model}</td>
                  <td className="py-3">
                    <div className="flex items-center gap-2">
                      <div className="w-16 h-2 bg-canvas rounded-full overflow-hidden">
                        <div className="h-full bg-ink rounded-full" style={{ width: `${lead.score}%` }} />
                      </div>
                      <span className="text-ink text-[12px] font-medium">{lead.score}</span>
                    </div>
                  </td>
                  <td className="py-3">
                    <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${lead.status === 'Hot' ? 'bg-accent text-ink' : lead.status === 'Warm' ? 'bg-alert text-ink' : lead.status === 'Converted' ? 'bg-ink text-paper' : 'bg-canvas text-ash'}`}>
                      {lead.status}
                    </span>
                  </td>
                  <td className="py-3 text-ash">{lead.source}</td>
                  <td className="py-3 text-fog">{lead.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </AdminShell>
  );
}

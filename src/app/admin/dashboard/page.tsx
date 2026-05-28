'use client';
import { motion } from 'framer-motion';
import { DollarSign, Users, Building2, TrendingUp, ArrowUpRight } from 'lucide-react';
import AdminShell from '@/components/AdminShell';

const kpis = [
  { label: 'Revenue', value: '€2.4M', change: '+12.5%', icon: DollarSign, up: true },
  { label: 'Active Leads', value: '284', change: '+8.2%', icon: Users, up: true },
  { label: 'Projects', value: '18', change: '+3', icon: Building2, up: true },
  { label: 'Conversion', value: '24.8%', change: '+2.1%', icon: TrendingUp, up: true },
];

const leads = [
  { name: 'Carlos M.', email: 'carlos@email.com', model: 'Villa Serena', status: 'Hot', date: '2 hours ago' },
  { name: 'Sarah J.', email: 'sarah@email.com', model: 'Casa Nova', status: 'Warm', date: '5 hours ago' },
  { name: 'Ahmed R.', email: 'ahmed@email.com', model: 'Smart Loft', status: 'Hot', date: '1 day ago' },
  { name: 'Lisa K.', email: 'lisa@email.com', model: 'Micro Pod', status: 'Cold', date: '2 days ago' },
  { name: 'Tom W.', email: 'tom@email.com', model: 'Forest Cabin', status: 'Warm', date: '3 days ago' },
];

const activities = [
  { text: 'New lead from website consultation form', time: '2 min ago' },
  { text: 'Villa Serena #47 moved to production', time: '1 hour ago' },
  { text: 'Payment received - Casa Nova #32', time: '3 hours ago' },
  { text: 'QC passed - Smart Loft #15', time: '5 hours ago' },
];

export default function AdminDashboardPage() {
  return (
    <AdminShell>
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
        <h1 className="text-ink text-[24px] font-medium mb-6">Dashboard</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {kpis.map((kpi, i) => {
            const Icon = kpi.icon;
            return (
              <div key={i} className="card-light p-6">
                <div className="flex items-center justify-between mb-4">
                  <Icon size={20} className="text-ash" />
                  <span className="inline-flex items-center gap-1 text-[12px] text-ink font-medium">
                    <ArrowUpRight size={12} /> {kpi.change}
                  </span>
                </div>
                <p className="mono-label">{kpi.label}</p>
                <p className="text-ink text-[28px] font-medium mt-1">{kpi.value}</p>
              </div>
            );
          })}
        </div>

        <div className="grid lg:grid-cols-3 gap-4">
          <div className="lg:col-span-2 card-light p-6">
            <h2 className="text-ink text-[16px] font-medium mb-4">Recent Leads</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-canvas">
                    <th className="text-left py-3 mono-label">Name</th>
                    <th className="text-left py-3 mono-label">Model</th>
                    <th className="text-left py-3 mono-label">Status</th>
                    <th className="text-left py-3 mono-label">Time</th>
                  </tr>
                </thead>
                <tbody>
                  {leads.map((lead, i) => (
                    <tr key={i} className="border-b border-canvas">
                      <td className="py-3 text-ink font-medium">{lead.name}</td>
                      <td className="py-3 text-ash">{lead.model}</td>
                      <td className="py-3">
                        <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${lead.status === 'Hot' ? 'bg-accent text-ink' : lead.status === 'Warm' ? 'bg-alert text-ink' : 'bg-canvas text-ash'}`}>
                          {lead.status}
                        </span>
                      </td>
                      <td className="py-3 text-fog">{lead.date}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="card-light p-6">
            <h2 className="text-ink text-[16px] font-medium mb-4">Activity</h2>
            <div className="space-y-4">
              {activities.map((a, i) => (
                <div key={i} className="border-b border-canvas pb-3">
                  <p className="text-ink text-[13px]">{a.text}</p>
                  <p className="text-fog text-[12px] mt-1">{a.time}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </AdminShell>
  );
}

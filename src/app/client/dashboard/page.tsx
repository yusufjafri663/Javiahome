'use client';
import { motion } from 'framer-motion';
import { Building2, Calendar } from 'lucide-react';
import AdminShell from '@/components/AdminShell';

const timeline = [
  { phase: 'Discovery & Planning', status: 'completed' },
  { phase: 'Design Approval', status: 'completed' },
  { phase: 'Permits & Approvals', status: 'completed' },
  { phase: 'Site Preparation', status: 'completed' },
  { phase: 'Factory Manufacturing', status: 'in-progress' },
  { phase: 'Transportation', status: 'upcoming' },
  { phase: 'On-Site Assembly', status: 'upcoming' },
  { phase: 'Handover', status: 'upcoming' },
];

const payments = [
  { milestone: 'Booking Amount (10%)', amount: '₹8.5L', status: 'Paid', date: 'Oct 15, 2024' },
  { milestone: 'Design Approval (15%)', amount: '₹12.75L', status: 'Paid', date: 'Nov 1, 2024' },
  { milestone: 'Factory Start (25%)', amount: '₹21.25L', status: 'Paid', date: 'Nov 20, 2024' },
  { milestone: 'Mid-Production (25%)', amount: '₹21.25L', status: 'Due', date: 'Dec 15, 2024' },
  { milestone: 'Handover (25%)', amount: '₹21.25L', status: 'Upcoming', date: 'Feb 2025' },
];

const statusColor: Record<string, string> = {
  Paid: 'bg-green-500/10 text-green-400',
  Due: 'bg-yellow-500/10 text-yellow-400',
  Upcoming: 'bg-white/5 text-white/40',
};

export default function ClientDashboard() {
  return (
    <AdminShell>
      <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
        <h1 className="font-serif text-2xl mb-8">My Project</h1>

        {/* Project Overview */}
        <div className="glass rounded-2xl p-6 mb-6">
          <div className="flex items-start gap-4 mb-6">
            <div className="w-12 h-12 rounded-xl bg-[#C9A96E]/10 flex items-center justify-center">
              <Building2 className="w-6 h-6 text-[#C9A96E]" />
            </div>
            <div>
              <h3 className="text-white font-serif text-xl">Villa Moderna</h3>
              <p className="text-white/40 text-sm">Project ID: JH-2024-0847</p>
            </div>
          </div>
          <div className="mb-4">
            <div className="flex justify-between text-sm mb-2">
              <span className="text-white/60">Overall Progress</span>
              <span className="text-[#C9A96E]">62%</span>
            </div>
            <div className="w-full h-3 bg-white/5 rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-[#C9A96E] to-[#8B6D3F] rounded-full" style={{ width: '62%' }} />
            </div>
          </div>
          <div className="flex items-center gap-6 text-xs text-white/40">
            <span className="flex items-center gap-1"><Calendar className="w-3 h-3" />Started: Oct 15, 2024</span>
            <span className="flex items-center gap-1"><Calendar className="w-3 h-3" />Est. Completion: Feb 2025</span>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Timeline */}
          <div className="glass rounded-2xl p-6">
            <h3 className="font-serif text-lg mb-4">Project Timeline</h3>
            <div className="space-y-4">
              {timeline.map((t, i) => (
                <div key={i} className="flex items-center gap-4">
                  <div className={`w-3 h-3 rounded-full shrink-0 ${t.status === 'completed' ? 'bg-green-400' : t.status === 'in-progress' ? 'bg-[#C9A96E] animate-pulse' : 'bg-white/20'}`} />
                  <span className={`text-sm ${t.status === 'completed' ? 'text-white/40' : t.status === 'in-progress' ? 'text-white font-medium' : 'text-white/30'}`}>{t.phase}</span>
                  {t.status === 'in-progress' && <span className="px-2 py-0.5 rounded-full bg-[#C9A96E]/10 text-[#C9A96E] text-xs ml-auto">Active</span>}
                </div>
              ))}
            </div>
          </div>

          {/* Payment Schedule */}
          <div className="glass rounded-2xl p-6">
            <h3 className="font-serif text-lg mb-4">Payment Schedule</h3>
            <table className="w-full text-sm">
              <thead><tr className="text-white/40 text-left"><th className="pb-3">Milestone</th><th className="pb-3">Amount</th><th className="pb-3">Status</th></tr></thead>
              <tbody>
                {payments.map(p => (
                  <tr key={p.milestone} className="border-b border-white/5">
                    <td className="py-2.5">
                      <span className="text-white/70 text-xs">{p.milestone}</span>
                      <p className="text-white/30 text-xs">{p.date}</p>
                    </td>
                    <td className="py-2.5 text-white/60">{p.amount}</td>
                    <td className="py-2.5"><span className={`px-2.5 py-1 rounded-full text-xs ${statusColor[p.status]}`}>{p.status}</span></td>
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

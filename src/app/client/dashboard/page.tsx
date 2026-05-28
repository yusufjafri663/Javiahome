'use client';
import { motion } from 'framer-motion';
import { CheckCircle, Clock, DollarSign } from 'lucide-react';
import AdminShell from '@/components/AdminShell';

const milestones = [
  { name: 'Contract Signed', status: 'complete', date: 'Aug 15, 2024' },
  { name: 'Design Finalized', status: 'complete', date: 'Sep 2, 2024' },
  { name: 'Factory Production', status: 'current', date: 'In Progress' },
  { name: 'Quality Check', status: 'pending', date: 'Est. Nov 20' },
  { name: 'Site Assembly', status: 'pending', date: 'Est. Dec 5' },
  { name: 'Handover', status: 'pending', date: 'Est. Dec 18' },
];

const payments = [
  { desc: 'Deposit (20%)', amount: '€57,000', status: 'paid', date: 'Aug 15' },
  { desc: 'Design Phase (10%)', amount: '€28,500', status: 'paid', date: 'Sep 5' },
  { desc: 'Production Start (30%)', amount: '€85,500', status: 'paid', date: 'Oct 1' },
  { desc: 'Assembly Start (25%)', amount: '€71,250', status: 'upcoming', date: 'Dec 1' },
  { desc: 'Final Handover (15%)', amount: '€42,750', status: 'upcoming', date: 'Dec 18' },
];

export default function ClientDashboardPage() {
  return (
    <AdminShell>
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
        <h1 className="text-ink text-[24px] font-medium mb-6">My Project</h1>

        <div className="card-light p-8 mb-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <div>
              <p className="mono-label">Villa Serena • Project #47</p>
              <h2 className="text-ink text-[20px] font-medium mt-1">Carlos Martinez Residence</h2>
            </div>
            <div className="text-right">
              <p className="display-text text-[48px] text-ink">62%</p>
              <p className="mono-label">Complete</p>
            </div>
          </div>
          <div className="w-full h-3 bg-canvas rounded-full overflow-hidden">
            <div className="h-full bg-ink rounded-full transition-all" style={{ width: '62%' }} />
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-4">
          <div className="card-light p-6">
            <h2 className="text-ink text-[16px] font-medium mb-4">Timeline</h2>
            <div className="space-y-4">
              {milestones.map((m, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className="mt-0.5">
                    {m.status === 'complete' ? (
                      <CheckCircle size={18} className="text-ink" />
                    ) : m.status === 'current' ? (
                      <Clock size={18} className="text-ink" />
                    ) : (
                      <div className="w-[18px] h-[18px] rounded-full border-2 border-canvas" />
                    )}
                  </div>
                  <div className="flex-1">
                    <p className={`text-[13px] font-medium ${m.status === 'pending' ? 'text-fog' : 'text-ink'}`}>{m.name}</p>
                    <p className="text-fog text-[12px] mt-0.5">{m.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="card-light p-6">
            <h2 className="text-ink text-[16px] font-medium mb-4">Payment Milestones</h2>
            <div className="space-y-3">
              {payments.map((p, i) => (
                <div key={i} className="flex items-center justify-between py-2 border-b border-canvas">
                  <div>
                    <p className="text-ink text-[13px] font-medium">{p.desc}</p>
                    <p className="text-fog text-[11px]">{p.date}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-ink text-[13px] font-medium">{p.amount}</p>
                    <span className={`inline-block px-2 py-0.5 rounded-full text-[11px] ${p.status === 'paid' ? 'bg-accent text-ink' : 'bg-canvas text-ash'}`}>
                      {p.status}
                    </span>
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

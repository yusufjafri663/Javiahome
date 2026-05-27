'use client';

import { motion } from 'framer-motion';
import { CheckCircle, Clock, AlertCircle } from 'lucide-react';
import AdminShell from '@/components/AdminShell';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

const timeline = [
  { step: 'Consultation', status: 'complete', date: 'Oct 1, 2024' },
  { step: 'Design Approval', status: 'complete', date: 'Oct 15, 2024' },
  { step: 'Site Preparation', status: 'complete', date: 'Oct 28, 2024' },
  { step: 'Manufacturing', status: 'current', date: 'Nov 5, 2024' },
  { step: 'Transport', status: 'pending', date: 'Est. Dec 1' },
  { step: 'Assembly', status: 'pending', date: 'Est. Dec 10' },
  { step: 'Handover', status: 'pending', date: 'Est. Dec 20' },
];

const payments = [
  { desc: 'Booking Amount', amount: '₹25,50,000', date: 'Oct 1, 2024', status: 'Paid' },
  { desc: 'Manufacturing Start', amount: '₹34,00,000', date: 'Nov 5, 2024', status: 'Paid' },
  { desc: 'On Assembly', amount: '₹17,00,000', date: 'Dec 10, 2024', status: 'Upcoming' },
  { desc: 'Final Handover', amount: '₹8,50,000', date: 'Dec 20, 2024', status: 'Upcoming' },
];

export default function ClientDashboard() {
  return (
    <AdminShell>
      <div className="space-y-8">
        <div>
          <h1 className="text-2xl font-serif text-white">My Project</h1>
          <p className="text-white/50 text-sm mt-1">Track your home construction progress.</p>
        </div>

        {/* Project Card */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="bg-surface border border-gold/20 rounded-xl p-8"
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <div>
              <h2 className="text-xl font-serif text-white">Project #JH-042</h2>
              <p className="text-gold mt-1">Aurora - Luxury Model</p>
            </div>
            <span className="px-4 py-1.5 bg-gold/10 text-gold text-sm rounded-full border border-gold/20">
              In Manufacturing
            </span>
          </div>
          <div className="mb-3 flex items-center justify-between text-sm">
            <span className="text-white/50">Overall Progress</span>
            <span className="text-gold font-medium">62%</span>
          </div>
          <div className="w-full h-3 bg-midnight rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-gold-dark to-gold rounded-full" style={{ width: '62%' }} />
          </div>
        </motion.div>

        {/* Construction Timeline */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          transition={{ duration: 0.5, delay: 0.2 }}
          className="bg-surface border border-surface-border rounded-xl p-6"
        >
          <h2 className="text-lg font-serif text-white mb-6">Construction Timeline</h2>
          <div className="space-y-4">
            {timeline.map((item, i) => (
              <div key={item.step} className="flex items-center gap-4">
                <div className="flex flex-col items-center">
                  {item.status === 'complete' ? (
                    <CheckCircle className="w-5 h-5 text-green-400" />
                  ) : item.status === 'current' ? (
                    <Clock className="w-5 h-5 text-gold" />
                  ) : (
                    <AlertCircle className="w-5 h-5 text-white/20" />
                  )}
                  {i < timeline.length - 1 && (
                    <div className={`w-px h-8 mt-1 ${item.status === 'complete' ? 'bg-green-400/30' : 'bg-surface-border'}`} />
                  )}
                </div>
                <div className="flex-1 flex items-center justify-between pb-4">
                  <span className={`text-sm ${item.status === 'complete' ? 'text-white/60' : item.status === 'current' ? 'text-gold font-medium' : 'text-white/30'}`}>
                    {item.step}
                  </span>
                  <span className="text-xs text-white/40">{item.date}</span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Payment Schedule */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          transition={{ duration: 0.5, delay: 0.3 }}
          className="bg-surface border border-surface-border rounded-xl p-6"
        >
          <h2 className="text-lg font-serif text-white mb-6">Payment Schedule</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-surface-border">
                  <th className="text-left py-3 text-white/40 font-normal">Description</th>
                  <th className="text-left py-3 text-white/40 font-normal">Amount</th>
                  <th className="text-left py-3 text-white/40 font-normal">Date</th>
                  <th className="text-left py-3 text-white/40 font-normal">Status</th>
                </tr>
              </thead>
              <tbody>
                {payments.map((p) => (
                  <tr key={p.desc} className="border-b border-surface-border/50">
                    <td className="py-3 text-white/70">{p.desc}</td>
                    <td className="py-3 text-gold">{p.amount}</td>
                    <td className="py-3 text-white/50">{p.date}</td>
                    <td className="py-3">
                      <span className={`px-2 py-1 text-xs rounded-full border ${
                        p.status === 'Paid'
                          ? 'bg-green-500/10 text-green-400 border-green-500/20'
                          : 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20'
                      }`}>
                        {p.status}
                      </span>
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

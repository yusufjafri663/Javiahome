'use client';
import { motion } from 'framer-motion';
import { DollarSign, TrendingUp, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import AdminShell from '@/components/AdminShell';

const months = [
  { month: 'Jun', revenue: 180 },
  { month: 'Jul', revenue: 220 },
  { month: 'Aug', revenue: 310 },
  { month: 'Sep', revenue: 280 },
  { month: 'Oct', revenue: 420 },
  { month: 'Nov', revenue: 380 },
];
const maxRevenue = Math.max(...months.map(m => m.revenue));

const transactions = [
  { desc: 'Payment - Villa Serena #47 (Milestone 3)', type: 'income', amount: '+€85,500', date: 'Nov 8' },
  { desc: 'Vendor Payment - Triple Glazed Windows', type: 'expense', amount: '-€24,600', date: 'Nov 7' },
  { desc: 'Payment - Casa Nova #32 (Milestone 4)', type: 'income', amount: '+€95,000', date: 'Nov 5' },
  { desc: 'Staff Salaries - November', type: 'expense', amount: '-€68,000', date: 'Nov 1' },
  { desc: 'Payment - Smart Loft #15 (Deposit)', type: 'income', amount: '+€42,000', date: 'Oct 30' },
  { desc: 'Material Purchase - Insulation', type: 'expense', amount: '-€12,400', date: 'Oct 28' },
  { desc: 'Payment - Micro Pod #22 (Final)', type: 'income', amount: '+€26,700', date: 'Oct 25' },
];

const summary = [
  { label: 'Monthly Revenue', value: '€420K', change: '+18%', up: true },
  { label: 'Monthly Expenses', value: '€185K', change: '+5%', up: true },
  { label: 'Net Profit', value: '€235K', change: '+24%', up: true },
  { label: 'Outstanding', value: '€142K', change: '-12%', up: false },
];

export default function FinanceDashboardPage() {
  return (
    <AdminShell>
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
        <h1 className="text-ink text-[24px] font-medium mb-6">Finance</h1>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {summary.map((s, i) => (
            <div key={i} className="card-light p-6">
              <p className="mono-label">{s.label}</p>
              <p className="text-ink text-[24px] font-medium mt-2">{s.value}</p>
              <span className={`inline-flex items-center gap-1 text-[12px] font-medium mt-1 ${s.up ? 'text-ink' : 'text-fog'}`}>
                {s.up ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />} {s.change}
              </span>
            </div>
          ))}
        </div>

        <div className="card-light p-6 mb-8">
          <h2 className="text-ink text-[16px] font-medium mb-6">Revenue (€K)</h2>
          <div className="flex items-end gap-4 h-40">
            {months.map((m, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-2">
                <div className="w-full bg-ink rounded-t-btn" style={{ height: `${(m.revenue / maxRevenue) * 100}%` }} />
                <span className="mono-label text-[11px]">{m.month}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="card-light p-6">
          <h2 className="text-ink text-[16px] font-medium mb-4">Recent Transactions</h2>
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-canvas">
                <th className="text-left py-3 mono-label">Description</th>
                <th className="text-left py-3 mono-label">Amount</th>
                <th className="text-left py-3 mono-label">Date</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((t, i) => (
                <tr key={i} className="border-b border-canvas">
                  <td className="py-3 text-ink text-[13px]">{t.desc}</td>
                  <td className={`py-3 text-[13px] font-medium ${t.type === 'income' ? 'text-ink' : 'text-fog'}`}>{t.amount}</td>
                  <td className="py-3 text-fog text-[12px]">{t.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </AdminShell>
  );
}

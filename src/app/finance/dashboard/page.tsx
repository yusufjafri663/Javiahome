'use client';
import { motion } from 'framer-motion';
import { DollarSign, TrendingUp, TrendingDown, Activity } from 'lucide-react';
import AdminShell from '@/components/AdminShell';

const kpis = [
  { label: 'Total Revenue', val: '₹4.2Cr', change: '+12%', up: true, icon: DollarSign },
  { label: 'Net Profit', val: '₹68.5L', change: '+8%', up: true, icon: TrendingUp },
  { label: 'Expenses', val: '₹3.52Cr', change: '+5%', up: false, icon: TrendingDown },
  { label: 'Pending Receivables', val: '₹42L', change: '-15%', up: true, icon: Activity },
];

const monthlyRevenue = [
  { month: 'Jul', val: 52 },
  { month: 'Aug', val: 68 },
  { month: 'Sep', val: 45 },
  { month: 'Oct', val: 78 },
  { month: 'Nov', val: 82 },
  { month: 'Dec', val: 95 },
];

const transactions = [
  { desc: 'Milestone Payment – Mehta', type: 'income', amount: '+₹21.25L', date: 'Dec 10' },
  { desc: 'Steel Vendor – Order #2401', type: 'expense', amount: '-₹4.8L', date: 'Dec 9' },
  { desc: 'Consultation Fee – Patel', type: 'income', amount: '+₹50K', date: 'Dec 8' },
  { desc: 'Factory Utilities – Nov', type: 'expense', amount: '-₹2.4L', date: 'Dec 7' },
  { desc: 'Booking – New Client (Singh)', type: 'income', amount: '+₹3.2L', date: 'Dec 5' },
  { desc: 'Marketing – Google Ads', type: 'expense', amount: '-₹1.8L', date: 'Dec 4' },
];

const maxVal = Math.max(...monthlyRevenue.map(m => m.val));

export default function FinanceDashboard() {
  return (
    <AdminShell>
      <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
        <h1 className="font-serif text-2xl mb-8">Finance Overview</h1>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {kpis.map(k => (
            <div key={k.label} className="glass rounded-2xl p-6">
              <div className="flex items-center justify-between mb-3">
                <div className="w-10 h-10 rounded-lg bg-[#C9A96E]/10 flex items-center justify-center">
                  <k.icon className="w-5 h-5 text-[#C9A96E]" />
                </div>
                <span className={`text-xs ${k.up ? 'text-green-400' : 'text-red-400'}`}>{k.change}</span>
              </div>
              <p className="text-2xl font-serif text-white">{k.val}</p>
              <p className="text-white/40 text-sm mt-1">{k.label}</p>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Revenue Chart */}
          <div className="glass rounded-2xl p-6">
            <h3 className="font-serif text-lg mb-6">Monthly Revenue (₹L)</h3>
            <div className="flex items-end gap-4 h-48">
              {monthlyRevenue.map(m => (
                <div key={m.month} className="flex-1 flex flex-col items-center gap-2">
                  <span className="text-white/40 text-xs">{m.val}L</span>
                  <div className="w-full bg-[#C9A96E]/20 rounded-t-lg relative overflow-hidden" style={{ height: `${(m.val / maxVal) * 100}%` }}>
                    <div className="absolute inset-0 bg-gradient-to-t from-[#C9A96E] to-[#C9A96E]/50 rounded-t-lg" />
                  </div>
                  <span className="text-white/40 text-xs">{m.month}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Transactions */}
          <div className="glass rounded-2xl p-6">
            <h3 className="font-serif text-lg mb-4">Recent Transactions</h3>
            <div className="space-y-3">
              {transactions.map((t, i) => (
                <div key={i} className="flex items-center justify-between py-2 border-b border-white/5">
                  <div>
                    <p className="text-white/70 text-sm">{t.desc}</p>
                    <p className="text-white/30 text-xs">{t.date}</p>
                  </div>
                  <span className={`font-mono text-sm ${t.type === 'income' ? 'text-green-400' : 'text-red-400'}`}>{t.amount}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </AdminShell>
  );
}

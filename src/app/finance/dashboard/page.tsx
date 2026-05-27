'use client';

import { motion } from 'framer-motion';
import { DollarSign, TrendingUp, TrendingDown, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import AdminShell from '@/components/AdminShell';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

const kpis = [
  { title: 'Total Revenue', value: '₹4.2Cr', change: '+12.5%', trend: 'up' },
  { title: 'Total Expenses', value: '₹2.8Cr', change: '+8.3%', trend: 'up' },
  { title: 'Net Profit', value: '₹1.4Cr', change: '+18.2%', trend: 'up' },
  { title: 'Pending Payments', value: '₹65L', change: '-5.1%', trend: 'down' },
];

const revenueData = [
  { month: 'Jun', revenue: 45, expense: 30 },
  { month: 'Jul', revenue: 52, expense: 35 },
  { month: 'Aug', revenue: 48, expense: 32 },
  { month: 'Sep', revenue: 61, expense: 38 },
  { month: 'Oct', revenue: 58, expense: 36 },
  { month: 'Nov', revenue: 72, expense: 42 },
];

const transactions = [
  { desc: 'Payment from Vikram Patel - Aurora', amount: '+₹25,50,000', date: 'Nov 15', type: 'income' },
  { desc: 'Vendor Payment - Steel Supplier', amount: '-₹8,20,000', date: 'Nov 14', type: 'expense' },
  { desc: 'Payment from Suresh Kumar - Horizon', amount: '+₹17,00,000', date: 'Nov 13', type: 'income' },
  { desc: 'Factory Electricity & Utilities', amount: '-₹3,45,000', date: 'Nov 12', type: 'expense' },
  { desc: 'Payment from Ananya Gupta - Zenith', amount: '+₹34,00,000', date: 'Nov 11', type: 'income' },
  { desc: 'Employee Salaries - November', amount: '-₹12,80,000', date: 'Nov 10', type: 'expense' },
];

export default function FinanceDashboard() {
  return (
    <AdminShell>
      <div className="space-y-8">
        <div>
          <h1 className="text-2xl font-serif text-white">Finance Overview</h1>
          <p className="text-white/50 text-sm mt-1">Revenue, expenses, and financial health.</p>
        </div>

        {/* KPIs */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {kpis.map((kpi, i) => (
            <motion.div
              key={kpi.title}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-surface border border-surface-border rounded-xl p-6"
            >
              <DollarSign className="w-5 h-5 text-gold mb-3" />
              <div className="text-2xl font-serif text-white">{kpi.value}</div>
              <div className="flex items-center justify-between mt-2">
                <span className="text-xs text-white/40">{kpi.title}</span>
                <span className={`flex items-center gap-0.5 text-xs ${kpi.trend === 'up' ? 'text-green-400' : 'text-red-400'}`}>
                  {kpi.trend === 'up' ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                  {kpi.change}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Revenue Chart (Simplified bars) */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          transition={{ duration: 0.5, delay: 0.2 }}
          className="bg-surface border border-surface-border rounded-xl p-6"
        >
          <h2 className="text-lg font-serif text-white mb-6">Revenue vs Expenses (₹ Lakhs)</h2>
          <div className="flex items-end gap-4 h-48">
            {revenueData.map((d) => (
              <div key={d.month} className="flex-1 flex flex-col items-center gap-2">
                <div className="w-full flex gap-1 items-end justify-center h-40">
                  <div
                    className="w-5 bg-gold rounded-t"
                    style={{ height: `${(d.revenue / 80) * 100}%` }}
                    title={`Revenue: ₹${d.revenue}L`}
                  />
                  <div
                    className="w-5 bg-white/20 rounded-t"
                    style={{ height: `${(d.expense / 80) * 100}%` }}
                    title={`Expense: ₹${d.expense}L`}
                  />
                </div>
                <span className="text-xs text-white/40">{d.month}</span>
              </div>
            ))}
          </div>
          <div className="flex items-center gap-6 mt-4 justify-center">
            <div className="flex items-center gap-2 text-xs text-white/50">
              <div className="w-3 h-3 rounded-sm bg-gold" /> Revenue
            </div>
            <div className="flex items-center gap-2 text-xs text-white/50">
              <div className="w-3 h-3 rounded-sm bg-white/20" /> Expenses
            </div>
          </div>
        </motion.div>

        {/* Recent Transactions */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          transition={{ duration: 0.5, delay: 0.3 }}
          className="bg-surface border border-surface-border rounded-xl p-6"
        >
          <h2 className="text-lg font-serif text-white mb-6">Recent Transactions</h2>
          <div className="space-y-3">
            {transactions.map((t, i) => (
              <div key={i} className="flex items-center justify-between p-3 bg-midnight rounded-lg border border-surface-border">
                <div className="flex items-center gap-3">
                  {t.type === 'income' ? (
                    <TrendingUp className="w-4 h-4 text-green-400" />
                  ) : (
                    <TrendingDown className="w-4 h-4 text-red-400" />
                  )}
                  <div>
                    <p className="text-sm text-white/80">{t.desc}</p>
                    <p className="text-xs text-white/30">{t.date}</p>
                  </div>
                </div>
                <span className={`text-sm font-medium ${t.type === 'income' ? 'text-green-400' : 'text-red-400'}`}>
                  {t.amount}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </AdminShell>
  );
}

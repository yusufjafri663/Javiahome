'use client';

import { motion } from 'framer-motion';
import AdminLayout from '@/components/layout/AdminLayout';
import { TrendingUp, TrendingDown, DollarSign, CreditCard, Receipt, PieChart } from 'lucide-react';

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const stagger = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const monthlyData = [
  { month: 'Oct', revenue: 320, expense: 180 },
  { month: 'Nov', revenue: 410, expense: 220 },
  { month: 'Dec', revenue: 380, expense: 200 },
  { month: 'Jan', revenue: 520, expense: 280 },
  { month: 'Feb', revenue: 480, expense: 260 },
  { month: 'Mar', revenue: 620, expense: 310 },
];

const recentTransactions = [
  { description: 'Client Payment - JH-047', type: 'income', amount: '₹17,00,000', date: 'Today' },
  { description: 'Steel Vendor Payment', type: 'expense', amount: '₹7,20,000', date: 'Today' },
  { description: 'Employee Salary - March', type: 'expense', amount: '₹12,50,000', date: 'Yesterday' },
  { description: 'Client Payment - JH-044', type: 'income', amount: '₹21,25,000', date: '2 days ago' },
  { description: 'Factory Utilities', type: 'expense', amount: '₹1,80,000', date: '3 days ago' },
  { description: 'Client Booking - JH-052', type: 'income', amount: '₹5,00,000', date: '4 days ago' },
];

export default function FinanceDashboard() {
  const maxRevenue = Math.max(...monthlyData.map(d => d.revenue));

  return (
    <AdminLayout>
      <motion.div initial="hidden" animate="visible" variants={stagger}>
        <motion.div variants={fadeUp} className="mb-8">
          <h1 className="text-3xl font-display text-white mb-2">Finance Dashboard</h1>
          <p className="text-white/50">Revenue, expenses, and financial health at a glance.</p>
        </motion.div>

        {/* Financial KPIs */}
        <motion.div variants={fadeUp} className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {[
            { label: 'Total Revenue (FY)', value: '₹27.3Cr', change: '+18%', isPositive: true, icon: TrendingUp },
            { label: 'Monthly Revenue', value: '₹6.2Cr', change: '+29%', isPositive: true, icon: DollarSign },
            { label: 'Total Expenses', value: '₹14.5Cr', change: '+8%', isPositive: false, icon: TrendingDown },
            { label: 'Net Profit', value: '₹12.8Cr', change: '+32%', isPositive: true, icon: PieChart },
          ].map((kpi) => (
            <div key={kpi.label} className="luxury-card">
              <div className="flex items-center justify-between mb-3">
                <kpi.icon className={`w-5 h-5 ${kpi.isPositive ? 'text-emerald-400' : 'text-red-400'}`} />
                <span className={`text-xs ${kpi.isPositive ? 'text-emerald-400' : 'text-red-400'}`}>
                  {kpi.change}
                </span>
              </div>
              <div className="text-2xl font-bold text-white">{kpi.value}</div>
              <div className="text-white/40 text-sm">{kpi.label}</div>
            </div>
          ))}
        </motion.div>

        {/* Revenue Chart (Simple bars) */}
        <motion.div variants={fadeUp} className="luxury-card mb-8">
          <h3 className="text-lg font-semibold text-white mb-6">Revenue vs Expenses (₹ Lakhs)</h3>
          <div className="flex items-end gap-4 h-48">
            {monthlyData.map((data) => (
              <div key={data.month} className="flex-1 flex flex-col items-center gap-2">
                <div className="w-full flex gap-1 items-end h-40">
                  <div
                    className="flex-1 bg-gradient-to-t from-luxury-gold to-luxury-gold/50 rounded-t"
                    style={{ height: `${(data.revenue / maxRevenue) * 100}%` }}
                  />
                  <div
                    className="flex-1 bg-gradient-to-t from-white/20 to-white/5 rounded-t"
                    style={{ height: `${(data.expense / maxRevenue) * 100}%` }}
                  />
                </div>
                <span className="text-white/40 text-xs">{data.month}</span>
              </div>
            ))}
          </div>
          <div className="flex gap-6 mt-4 justify-center">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded bg-luxury-gold" />
              <span className="text-white/50 text-xs">Revenue</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded bg-white/20" />
              <span className="text-white/50 text-xs">Expenses</span>
            </div>
          </div>
        </motion.div>

        {/* Transactions */}
        <motion.div variants={fadeUp} className="luxury-card">
          <h3 className="text-lg font-semibold text-white mb-6">Recent Transactions</h3>
          <div className="space-y-3">
            {recentTransactions.map((txn, i) => (
              <div key={i} className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                    txn.type === 'income' ? 'bg-emerald-500/10' : 'bg-red-500/10'
                  }`}>
                    {txn.type === 'income' ? (
                      <TrendingUp className="w-4 h-4 text-emerald-400" />
                    ) : (
                      <TrendingDown className="w-4 h-4 text-red-400" />
                    )}
                  </div>
                  <div>
                    <p className="text-white text-sm">{txn.description}</p>
                    <p className="text-white/30 text-xs">{txn.date}</p>
                  </div>
                </div>
                <span className={`font-semibold text-sm ${
                  txn.type === 'income' ? 'text-emerald-400' : 'text-red-400'
                }`}>
                  {txn.type === 'income' ? '+' : '-'}{txn.amount}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </AdminLayout>
  );
}

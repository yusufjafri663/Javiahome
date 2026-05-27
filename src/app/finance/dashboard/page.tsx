'use client';

import { motion } from 'framer-motion';
import AdminLayout from '@/components/layout/AdminLayout';
import { DollarSign, TrendingUp, TrendingDown, ArrowUpRight, ArrowDownRight, FileText, PieChart, Download } from 'lucide-react';

const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } };

const revenueData = [
  { month: 'Jul', revenue: 2.1 },
  { month: 'Aug', revenue: 2.8 },
  { month: 'Sep', revenue: 3.2 },
  { month: 'Oct', revenue: 3.8 },
  { month: 'Nov', revenue: 4.1 },
  { month: 'Dec', revenue: 4.5 },
];

const transactions = [
  { id: 1, description: 'Client Payment — Vikram Singh', type: 'Income', amount: '₹45,00,000', date: '2024-12-15', category: 'Client Payment' },
  { id: 2, description: 'Vendor — Timber Supply Co', type: 'Expense', amount: '₹12,50,000', date: '2024-12-14', category: 'Materials' },
  { id: 3, description: 'Client Payment — Priya Mehta', type: 'Income', amount: '₹30,00,000', date: '2024-12-13', category: 'Client Payment' },
  { id: 4, description: 'Payroll — December', type: 'Expense', amount: '₹28,00,000', date: '2024-12-12', category: 'Payroll' },
  { id: 5, description: 'Equipment — CNC Machine Lease', type: 'Expense', amount: '₹4,50,000', date: '2024-12-11', category: 'Equipment' },
  { id: 6, description: 'Client Payment — Arjun Reddy', type: 'Income', amount: '₹18,00,000', date: '2024-12-10', category: 'Client Payment' },
  { id: 7, description: 'Marketing — Google Ads', type: 'Expense', amount: '₹3,20,000', date: '2024-12-09', category: 'Marketing' },
];

const expenseBreakdown = [
  { category: 'Materials', percentage: 42, amount: '₹1.89Cr' },
  { category: 'Payroll', percentage: 28, amount: '₹1.26Cr' },
  { category: 'Equipment', percentage: 12, amount: '₹54L' },
  { category: 'Marketing', percentage: 8, amount: '₹36L' },
  { category: 'Operations', percentage: 10, amount: '₹45L' },
];

export default function FinanceDashboardPage() {
  const maxRevenue = Math.max(...revenueData.map((d) => d.revenue));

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
            <h1 className="text-2xl font-display text-white">Finance Dashboard</h1>
            <p className="text-white/50 mt-1">Revenue, expenses, and financial overview</p>
          </div>
          <button className="luxury-button-outline text-sm !px-4 !py-2">
            <Download className="w-4 h-4" /> Export Report
          </button>
        </motion.div>

        {/* Stats */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-6"
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          transition={{ delay: 0.1 }}
        >
          {[
            { label: 'Revenue (MTD)', value: '₹4.5Cr', change: '+12%', trend: 'up', icon: TrendingUp },
            { label: 'Expenses (MTD)', value: '₹2.8Cr', change: '+5%', trend: 'up', icon: TrendingDown },
            { label: 'Net Profit', value: '₹1.7Cr', change: '+22%', trend: 'up', icon: DollarSign },
            { label: 'Pending Invoices', value: '₹85L', change: '12 invoices', trend: 'neutral', icon: FileText },
          ].map((stat) => (
            <div key={stat.label} className="luxury-card !p-5">
              <div className="flex items-center justify-between mb-2">
                <stat.icon className="w-5 h-5 text-luxury-gold" />
                {stat.trend !== 'neutral' && (
                  <span className={`flex items-center gap-1 text-xs ${stat.trend === 'up' ? 'text-green-400' : 'text-red-400'}`}>
                    {stat.trend === 'up' ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                    {stat.change}
                  </span>
                )}
              </div>
              <p className="text-xl font-display text-white">{stat.value}</p>
              <p className="text-xs text-white/50 mt-1">{stat.label}</p>
            </div>
          ))}
        </motion.div>

        {/* Revenue Chart */}
        <motion.div
          className="luxury-card"
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          transition={{ delay: 0.2 }}
        >
          <h3 className="text-lg font-display text-white mb-6">Revenue Trend (6 Months)</h3>
          <div className="flex items-end gap-4 h-48">
            {revenueData.map((d) => (
              <div key={d.month} className="flex-1 flex flex-col items-center gap-2">
                <span className="text-xs text-white/50">₹{d.revenue}Cr</span>
                <div className="w-full relative">
                  <div
                    className="w-full bg-gradient-to-t from-luxury-gold to-luxury-bronze rounded-t-lg transition-all"
                    style={{ height: `${(d.revenue / maxRevenue) * 140}px` }}
                  />
                </div>
                <span className="text-xs text-white/40">{d.month}</span>
              </div>
            ))}
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Transactions */}
          <motion.div
            className="luxury-card"
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            transition={{ delay: 0.3 }}
          >
            <h3 className="text-lg font-display text-white mb-6">Recent Transactions</h3>
            <div className="space-y-3">
              {transactions.map((tx) => (
                <div key={tx.id} className="flex items-center justify-between p-3 bg-white/[0.02] rounded-xl">
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                      tx.type === 'Income' ? 'bg-green-500/10' : 'bg-red-500/10'
                    }`}>
                      {tx.type === 'Income' ? (
                        <ArrowDownRight className="w-4 h-4 text-green-400" />
                      ) : (
                        <ArrowUpRight className="w-4 h-4 text-red-400" />
                      )}
                    </div>
                    <div>
                      <p className="text-sm text-white truncate max-w-[200px]">{tx.description}</p>
                      <p className="text-xs text-white/40">{tx.date}</p>
                    </div>
                  </div>
                  <span className={`text-sm font-medium ${tx.type === 'Income' ? 'text-green-400' : 'text-red-400'}`}>
                    {tx.type === 'Income' ? '+' : '-'}{tx.amount}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Expense Breakdown */}
          <motion.div
            className="luxury-card"
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            transition={{ delay: 0.4 }}
          >
            <h3 className="text-lg font-display text-white mb-6 flex items-center gap-2">
              <PieChart className="w-5 h-5 text-luxury-gold" /> Expense Breakdown
            </h3>
            <div className="space-y-4">
              {expenseBreakdown.map((item) => (
                <div key={item.category}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-white/70">{item.category}</span>
                    <span className="text-sm text-white">{item.amount}</span>
                  </div>
                  <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                    <div className="h-full bg-luxury-gold/70 rounded-full" style={{ width: `${item.percentage}%` }} />
                  </div>
                  <p className="text-xs text-white/30 mt-1 text-right">{item.percentage}%</p>
                </div>
              ))}
            </div>

            <div className="mt-6 pt-4 border-t border-white/5">
              <div className="flex items-center justify-between">
                <span className="text-sm text-white/60">Total Expenses (MTD)</span>
                <span className="text-lg font-display text-white">₹4.50 Cr</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </AdminLayout>
  );
}

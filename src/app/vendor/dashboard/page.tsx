'use client';

import { motion } from 'framer-motion';
import AdminLayout from '@/components/layout/AdminLayout';
import { Package, DollarSign, Truck, Clock, CheckCircle, AlertCircle, TrendingUp } from 'lucide-react';

const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } };

const orders = [
  { id: 'PO-2024-001', item: 'Cross-Laminated Timber Panels', quantity: '250 units', status: 'In Transit', deliveryDate: '2024-12-18', amount: '₹12,50,000' },
  { id: 'PO-2024-002', item: 'Smart HVAC Systems', quantity: '8 units', status: 'Processing', deliveryDate: '2024-12-22', amount: '₹6,40,000' },
  { id: 'PO-2024-003', item: 'Structural Steel Beams', quantity: '500 units', status: 'Delivered', deliveryDate: '2024-12-10', amount: '₹18,75,000' },
  { id: 'PO-2024-004', item: 'Solar Panel Array', quantity: '12 sets', status: 'Processing', deliveryDate: '2024-12-25', amount: '₹9,60,000' },
  { id: 'PO-2024-005', item: 'Italian Marble Tiles', quantity: '1200 sqft', status: 'Pending', deliveryDate: '2024-12-28', amount: '₹4,80,000' },
];

const paymentSummary = {
  totalOrders: '₹52,05,000',
  paid: '₹31,25,000',
  pending: '₹20,80,000',
  thisMonth: '₹18,75,000',
};

export default function VendorDashboardPage() {
  return (
    <AdminLayout>
      <div className="space-y-8">
        {/* Header */}
        <motion.div initial="hidden" animate="visible" variants={fadeUp}>
          <h1 className="text-2xl font-display text-white">Vendor Portal</h1>
          <p className="text-white/50 mt-1">Manage your orders and payments with Javea Home</p>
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
            { label: 'Active Orders', value: '4', icon: Package },
            { label: 'Total Revenue', value: paymentSummary.totalOrders, icon: DollarSign },
            { label: 'In Transit', value: '1', icon: Truck },
            { label: 'Avg. Lead Time', value: '5 days', icon: Clock },
          ].map((stat) => (
            <div key={stat.label} className="luxury-card !p-5">
              <stat.icon className="w-5 h-5 text-luxury-gold mb-2" />
              <p className="text-xl font-display text-white">{stat.value}</p>
              <p className="text-xs text-white/50 mt-1">{stat.label}</p>
            </div>
          ))}
        </motion.div>

        {/* Orders Table */}
        <motion.div
          className="luxury-card"
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          transition={{ delay: 0.2 }}
        >
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-display text-white">Purchase Orders</h3>
            <span className="text-sm text-white/40">{orders.length} orders</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/5">
                  <th className="text-left text-xs text-white/40 font-medium py-3 px-4">Order ID</th>
                  <th className="text-left text-xs text-white/40 font-medium py-3 px-4">Item</th>
                  <th className="text-left text-xs text-white/40 font-medium py-3 px-4">Quantity</th>
                  <th className="text-left text-xs text-white/40 font-medium py-3 px-4">Status</th>
                  <th className="text-left text-xs text-white/40 font-medium py-3 px-4">Delivery</th>
                  <th className="text-left text-xs text-white/40 font-medium py-3 px-4">Amount</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <tr key={order.id} className="border-b border-white/5 last:border-0 hover:bg-white/[0.02]">
                    <td className="py-4 px-4 text-sm text-luxury-gold font-mono">{order.id}</td>
                    <td className="py-4 px-4 text-sm text-white">{order.item}</td>
                    <td className="py-4 px-4 text-sm text-white/60">{order.quantity}</td>
                    <td className="py-4 px-4">
                      <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs ${
                        order.status === 'Delivered' ? 'bg-green-500/10 text-green-400' :
                        order.status === 'In Transit' ? 'bg-blue-500/10 text-blue-400' :
                        order.status === 'Processing' ? 'bg-yellow-500/10 text-yellow-400' :
                        'bg-white/5 text-white/50'
                      }`}>
                        {order.status === 'Delivered' ? <CheckCircle className="w-3 h-3" /> :
                         order.status === 'In Transit' ? <Truck className="w-3 h-3" /> :
                         <Clock className="w-3 h-3" />}
                        {order.status}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-sm text-white/60">{order.deliveryDate}</td>
                    <td className="py-4 px-4 text-sm text-white font-medium">{order.amount}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* Payment Summary */}
        <motion.div
          className="luxury-card"
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          transition={{ delay: 0.3 }}
        >
          <h3 className="text-lg font-display text-white mb-6">Payment Summary</h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="p-4 bg-white/[0.02] rounded-xl text-center">
              <p className="text-sm text-white/60">Total Orders</p>
              <p className="text-xl font-display text-white mt-1">{paymentSummary.totalOrders}</p>
            </div>
            <div className="p-4 bg-green-500/5 border border-green-500/10 rounded-xl text-center">
              <p className="text-sm text-green-400/80">Paid</p>
              <p className="text-xl font-display text-green-400 mt-1">{paymentSummary.paid}</p>
            </div>
            <div className="p-4 bg-yellow-500/5 border border-yellow-500/10 rounded-xl text-center">
              <p className="text-sm text-yellow-400/80">Pending</p>
              <p className="text-xl font-display text-yellow-400 mt-1">{paymentSummary.pending}</p>
            </div>
            <div className="p-4 bg-luxury-gold/5 border border-luxury-gold/10 rounded-xl text-center">
              <p className="text-sm text-luxury-gold/80">This Month</p>
              <p className="text-xl font-display text-luxury-gold mt-1">{paymentSummary.thisMonth}</p>
            </div>
          </div>
        </motion.div>
      </div>
    </AdminLayout>
  );
}

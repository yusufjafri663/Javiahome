'use client';

import { motion } from 'framer-motion';
import AdminLayout from '@/components/layout/AdminLayout';
import { Package, FileText, Truck, DollarSign, AlertCircle, CheckCircle, Clock } from 'lucide-react';

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const stagger = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const orders = [
  { id: 'VO-001', material: 'Cross-Laminated Timber Panels (Set A)', quantity: '24 panels', status: 'delivered', amount: '₹4,80,000', date: 'Mar 10, 2024' },
  { id: 'VO-002', material: 'Structural Steel Beams - Grade E350', quantity: '120 units', status: 'shipped', amount: '₹7,20,000', date: 'Mar 12, 2024' },
  { id: 'VO-003', material: 'Triple-Glazed Window Units', quantity: '18 units', status: 'confirmed', amount: '₹3,60,000', date: 'Mar 14, 2024' },
  { id: 'VO-004', material: 'Solar Roof Tiles - Premium', quantity: '200 sqft', status: 'pending', amount: '₹5,40,000', date: 'Mar 15, 2024' },
  { id: 'VO-005', material: 'Smart Home Controller Units', quantity: '6 units', status: 'pending', amount: '₹1,80,000', date: 'Mar 16, 2024' },
];

const statusConfig: Record<string, { color: string; icon: React.ComponentType<any> }> = {
  delivered: { color: 'text-emerald-400 bg-emerald-500/10', icon: CheckCircle },
  shipped: { color: 'text-blue-400 bg-blue-500/10', icon: Truck },
  confirmed: { color: 'text-purple-400 bg-purple-500/10', icon: Clock },
  pending: { color: 'text-orange-400 bg-orange-500/10', icon: AlertCircle },
};

export default function VendorDashboard() {
  return (
    <AdminLayout>
      <motion.div initial="hidden" animate="visible" variants={stagger}>
        <motion.div variants={fadeUp} className="mb-8">
          <h1 className="text-3xl font-display text-white mb-2">Vendor Dashboard</h1>
          <p className="text-white/50">Manage orders, deliveries, and payments.</p>
        </motion.div>

        {/* Stats */}
        <motion.div variants={fadeUp} className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {[
            { label: 'Active Orders', value: '12', icon: Package, color: 'text-blue-400' },
            { label: 'Pending Invoices', value: '5', icon: FileText, color: 'text-orange-400' },
            { label: 'In Transit', value: '3', icon: Truck, color: 'text-purple-400' },
            { label: 'This Month Revenue', value: '₹22.8L', icon: DollarSign, color: 'text-emerald-400' },
          ].map((stat) => (
            <div key={stat.label} className="luxury-card">
              <stat.icon className={`w-5 h-5 ${stat.color} mb-3`} />
              <div className="text-2xl font-bold text-white">{stat.value}</div>
              <div className="text-white/40 text-sm">{stat.label}</div>
            </div>
          ))}
        </motion.div>

        {/* Orders Table */}
        <motion.div variants={fadeUp} className="luxury-card">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-white">Recent Orders</h3>
            <button className="text-luxury-gold text-sm hover:underline">View All Orders</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/5">
                  <th className="text-left py-3 text-white/40 text-xs uppercase tracking-wider">Order ID</th>
                  <th className="text-left py-3 text-white/40 text-xs uppercase tracking-wider">Material</th>
                  <th className="text-left py-3 text-white/40 text-xs uppercase tracking-wider">Quantity</th>
                  <th className="text-left py-3 text-white/40 text-xs uppercase tracking-wider">Status</th>
                  <th className="text-left py-3 text-white/40 text-xs uppercase tracking-wider">Amount</th>
                  <th className="text-left py-3 text-white/40 text-xs uppercase tracking-wider">Date</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => {
                  const config = statusConfig[order.status];
                  return (
                    <tr key={order.id} className="border-b border-white/5 last:border-0 hover:bg-white/5">
                      <td className="py-4 text-luxury-gold text-sm font-mono">{order.id}</td>
                      <td className="py-4 text-white text-sm">{order.material}</td>
                      <td className="py-4 text-white/60 text-sm">{order.quantity}</td>
                      <td className="py-4">
                        <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs ${config.color}`}>
                          <config.icon className="w-3 h-3" />
                          {order.status}
                        </span>
                      </td>
                      <td className="py-4 text-white font-medium text-sm">{order.amount}</td>
                      <td className="py-4 text-white/40 text-sm">{order.date}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* Payment Summary */}
        <motion.div variants={fadeUp} className="mt-8 grid md:grid-cols-3 gap-6">
          <div className="luxury-card text-center">
            <p className="text-white/40 text-sm mb-2">Total Earned (FY)</p>
            <p className="text-3xl font-bold text-emerald-400">₹1.8Cr</p>
          </div>
          <div className="luxury-card text-center">
            <p className="text-white/40 text-sm mb-2">Pending Payment</p>
            <p className="text-3xl font-bold text-orange-400">₹12.4L</p>
          </div>
          <div className="luxury-card text-center">
            <p className="text-white/40 text-sm mb-2">Next Payment Date</p>
            <p className="text-3xl font-bold text-white">Mar 25</p>
          </div>
        </motion.div>
      </motion.div>
    </AdminLayout>
  );
}

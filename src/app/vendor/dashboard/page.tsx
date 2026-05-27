'use client';

import { motion } from 'framer-motion';
import { Package, DollarSign, Truck, CheckCircle } from 'lucide-react';
import AdminShell from '@/components/AdminShell';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

const paymentSummary = [
  { icon: DollarSign, title: 'Total Earned', value: '₹1.8Cr', subtitle: 'This quarter' },
  { icon: Package, title: 'Active Orders', value: '12', subtitle: 'In progress' },
  { icon: Truck, title: 'Delivered', value: '45', subtitle: 'This year' },
  { icon: CheckCircle, title: 'On-Time Rate', value: '96%', subtitle: 'Delivery accuracy' },
];

const orders = [
  { id: 'PO-2024-089', material: 'Steel Frames - Grade A', qty: '24 units', project: 'JH-042', status: 'In Transit', due: 'Nov 20' },
  { id: 'PO-2024-090', material: 'Insulation Panels', qty: '120 sqm', project: 'JH-043', status: 'Manufacturing', due: 'Nov 25' },
  { id: 'PO-2024-091', material: 'Solar Panels 400W', qty: '16 units', project: 'JH-042', status: 'Shipped', due: 'Nov 18' },
  { id: 'PO-2024-092', material: 'Bamboo Flooring', qty: '200 sqm', project: 'JH-044', status: 'Pending', due: 'Dec 1' },
  { id: 'PO-2024-093', material: 'Smart Glass Windows', qty: '8 units', project: 'JH-043', status: 'Quality Check', due: 'Nov 22' },
];

export default function VendorDashboard() {
  return (
    <AdminShell>
      <div className="space-y-8">
        <div>
          <h1 className="text-2xl font-serif text-white">Vendor Portal</h1>
          <p className="text-white/50 text-sm mt-1">Manage orders and track deliveries.</p>
        </div>

        {/* Payment Summary */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {paymentSummary.map((item, i) => (
            <motion.div
              key={item.title}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-surface border border-surface-border rounded-xl p-6"
            >
              <item.icon className="w-5 h-5 text-gold mb-3" />
              <div className="text-2xl font-serif text-white">{item.value}</div>
              <div className="text-xs text-white/50 mt-1">{item.title}</div>
              <div className="text-xs text-white/30 mt-0.5">{item.subtitle}</div>
            </motion.div>
          ))}
        </div>

        {/* Orders Table */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          transition={{ duration: 0.5, delay: 0.2 }}
          className="bg-surface border border-surface-border rounded-xl p-6"
        >
          <h2 className="text-lg font-serif text-white mb-6">Active Orders</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-surface-border">
                  <th className="text-left py-3 text-white/40 font-normal">Order ID</th>
                  <th className="text-left py-3 text-white/40 font-normal">Material</th>
                  <th className="text-left py-3 text-white/40 font-normal">Qty</th>
                  <th className="text-left py-3 text-white/40 font-normal">Project</th>
                  <th className="text-left py-3 text-white/40 font-normal">Status</th>
                  <th className="text-left py-3 text-white/40 font-normal">Due</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <tr key={order.id} className="border-b border-surface-border/50">
                    <td className="py-3 text-gold font-mono text-xs">{order.id}</td>
                    <td className="py-3 text-white/70">{order.material}</td>
                    <td className="py-3 text-white/50">{order.qty}</td>
                    <td className="py-3 text-white/50">{order.project}</td>
                    <td className="py-3">
                      <span className={`px-2 py-1 text-xs rounded-full border ${
                        order.status === 'Shipped' || order.status === 'In Transit'
                          ? 'bg-blue-500/10 text-blue-400 border-blue-500/20'
                          : order.status === 'Quality Check'
                          ? 'bg-green-500/10 text-green-400 border-green-500/20'
                          : 'bg-gold/10 text-gold border-gold/20'
                      }`}>
                        {order.status}
                      </span>
                    </td>
                    <td className="py-3 text-white/50">{order.due}</td>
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

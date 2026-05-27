'use client';
import { motion } from 'framer-motion';
import { Package, DollarSign, Truck, Clock } from 'lucide-react';
import AdminShell from '@/components/AdminShell';

const stats = [
  { label: 'Active Orders', val: '12', icon: Package },
  { label: 'Total Earned', val: '₹28.4L', icon: DollarSign },
  { label: 'Pending Delivery', val: '5', icon: Truck },
  { label: 'Avg Lead Time', val: '6 days', icon: Clock },
];

const orders = [
  { id: 'ORD-2401', material: 'Steel Frames (Grade A)', qty: '240 units', status: 'In Transit', amount: '₹4.8L', date: 'Dec 10' },
  { id: 'ORD-2398', material: 'Insulation Panels', qty: '120 sheets', status: 'Delivered', amount: '₹2.1L', date: 'Dec 8' },
  { id: 'ORD-2395', material: 'Smart Wiring Kit', qty: '15 sets', status: 'Processing', amount: '₹1.8L', date: 'Dec 6' },
  { id: 'ORD-2392', material: 'Timber Cladding (FSC)', qty: '85 sqm', status: 'Delivered', amount: '₹3.2L', date: 'Dec 3' },
  { id: 'ORD-2389', material: 'Solar Panel Kit 10kW', qty: '4 units', status: 'Delivered', amount: '₹6.4L', date: 'Nov 28' },
];

const statusColor: Record<string, string> = {
  'In Transit': 'bg-yellow-500/10 text-yellow-400',
  'Delivered': 'bg-green-500/10 text-green-400',
  'Processing': 'bg-blue-500/10 text-blue-400',
};

const paymentSummary = [
  { label: 'Total Earned (This Month)', val: '₹8.4L' },
  { label: 'Pending Payment', val: '₹3.2L' },
  { label: 'Next Payment Date', val: 'Dec 20, 2024' },
];

export default function VendorDashboard() {
  return (
    <AdminShell>
      <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
        <h1 className="font-serif text-2xl mb-8">Vendor Portal</h1>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map(s => (
            <div key={s.label} className="glass rounded-2xl p-6">
              <div className="w-10 h-10 rounded-lg bg-[#C9A96E]/10 flex items-center justify-center mb-3">
                <s.icon className="w-5 h-5 text-[#C9A96E]" />
              </div>
              <p className="text-2xl font-serif text-white">{s.val}</p>
              <p className="text-white/40 text-sm mt-1">{s.label}</p>
            </div>
          ))}
        </div>

        {/* Orders Table */}
        <div className="glass rounded-2xl p-6 mb-6">
          <h3 className="font-serif text-lg mb-4">Recent Orders</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead><tr className="text-white/40 text-left"><th className="pb-3">Order ID</th><th className="pb-3">Material</th><th className="pb-3">Qty</th><th className="pb-3">Status</th><th className="pb-3">Amount</th><th className="pb-3">Date</th></tr></thead>
              <tbody>
                {orders.map(o => (
                  <tr key={o.id} className="border-b border-white/5">
                    <td className="py-3 text-[#C9A96E] font-mono text-xs">{o.id}</td>
                    <td className="py-3 text-white/70">{o.material}</td>
                    <td className="py-3 text-white/50">{o.qty}</td>
                    <td className="py-3"><span className={`px-2.5 py-1 rounded-full text-xs ${statusColor[o.status]}`}>{o.status}</span></td>
                    <td className="py-3 text-white/60">{o.amount}</td>
                    <td className="py-3 text-white/40">{o.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Payment Summary */}
        <div className="grid md:grid-cols-3 gap-4">
          {paymentSummary.map(p => (
            <div key={p.label} className="glass rounded-2xl p-6 text-center">
              <p className="text-white/40 text-sm mb-2">{p.label}</p>
              <p className="text-white font-serif text-xl">{p.val}</p>
            </div>
          ))}
        </div>
      </motion.div>
    </AdminShell>
  );
}

'use client';
import { motion } from 'framer-motion';
import { Package, DollarSign, Truck } from 'lucide-react';
import AdminShell from '@/components/AdminShell';

const summary = [
  { label: 'Total Orders', value: '34', icon: Package },
  { label: 'Revenue', value: '€142K', icon: DollarSign },
  { label: 'Pending Delivery', value: '6', icon: Truck },
];

const orders = [
  { id: 'PO-2024-089', item: 'Triple-Glazed Windows x48', project: 'Villa Serena #47', status: 'delivered', amount: '€24,600', date: 'Oct 28' },
  { id: 'PO-2024-091', item: 'Solar Panel Kit A+', project: 'Smart Loft #15', status: 'in-transit', amount: '€8,400', date: 'Nov 2' },
  { id: 'PO-2024-093', item: 'FSC Oak Flooring 240m²', project: 'Casa Nova #32', status: 'processing', amount: '€18,200', date: 'Nov 5' },
  { id: 'PO-2024-095', item: 'Smart Home Hub Pro x12', project: 'Villa Serena #48', status: 'processing', amount: '€4,800', date: 'Nov 8' },
  { id: 'PO-2024-097', item: 'Insulation Panels x200', project: 'Micro Pod #22', status: 'delivered', amount: '€12,400', date: 'Oct 15' },
  { id: 'PO-2024-099', item: 'Cedar Cladding Pack', project: 'Forest Cabin #9', status: 'in-transit', amount: '€6,800', date: 'Nov 1' },
];

const paymentSummary = [
  { label: 'Paid This Month', value: '€48,200' },
  { label: 'Pending Payment', value: '€31,400' },
  { label: 'Next Payment', value: 'Nov 15' },
];

export default function VendorDashboardPage() {
  return (
    <AdminShell>
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
        <h1 className="text-ink text-[24px] font-medium mb-6">Vendor Portal</h1>

        <div className="grid grid-cols-3 gap-4 mb-8">
          {summary.map((s, i) => {
            const Icon = s.icon;
            return (
              <div key={i} className="card-light p-6">
                <Icon size={18} className="text-ash mb-3" />
                <p className="mono-label">{s.label}</p>
                <p className="text-ink text-[24px] font-medium mt-1">{s.value}</p>
              </div>
            );
          })}
        </div>

        <div className="card-light p-6 mb-8">
          <h2 className="text-ink text-[16px] font-medium mb-4">Orders</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-canvas">
                  <th className="text-left py-3 mono-label">PO #</th>
                  <th className="text-left py-3 mono-label">Item</th>
                  <th className="text-left py-3 mono-label">Project</th>
                  <th className="text-left py-3 mono-label">Status</th>
                  <th className="text-left py-3 mono-label">Amount</th>
                  <th className="text-left py-3 mono-label">Date</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((o, i) => (
                  <tr key={i} className="border-b border-canvas">
                    <td className="py-3 text-ink font-mono text-[12px]">{o.id}</td>
                    <td className="py-3 text-ink text-[13px]">{o.item}</td>
                    <td className="py-3 text-ash text-[13px]">{o.project}</td>
                    <td className="py-3">
                      <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${o.status === 'delivered' ? 'bg-accent text-ink' : o.status === 'in-transit' ? 'bg-alert text-ink' : 'bg-canvas text-ash'}`}>
                        {o.status}
                      </span>
                    </td>
                    <td className="py-3 text-ink font-medium">{o.amount}</td>
                    <td className="py-3 text-fog">{o.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="card-light p-6 max-w-md">
          <h2 className="text-ink text-[16px] font-medium mb-4">Payment Summary</h2>
          {paymentSummary.map((p, i) => (
            <div key={i} className="flex items-center justify-between py-3 border-b border-canvas">
              <span className="text-ash text-[13px]">{p.label}</span>
              <span className="text-ink text-[14px] font-medium">{p.value}</span>
            </div>
          ))}
        </div>
      </motion.div>
    </AdminShell>
  );
}

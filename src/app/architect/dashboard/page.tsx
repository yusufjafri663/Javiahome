'use client';
import { motion } from 'framer-motion';
import { Palette, Building2, FileText, Clock } from 'lucide-react';
import AdminShell from '@/components/AdminShell';

const stats = [
  { label: 'Active Designs', val: '7', icon: Palette },
  { label: 'Completed', val: '23', icon: Building2 },
  { label: 'Pending Reviews', val: '3', icon: FileText },
  { label: 'Avg Design Time', val: '12 days', icon: Clock },
];

const projects = [
  { name: 'Villa Moderna – Patel Residence', model: 'Grand Estate', progress: 78, status: 'In Review' },
  { name: 'Smart Compact – Sharma Home', model: 'Smart Compact', progress: 45, status: 'Designing' },
  { name: 'Forest Retreat – Kumar Plot', model: 'Forest Cabin', progress: 92, status: 'Final Approval' },
];

const approvals = [
  { name: 'Patel Residence – Structural Plan', days: 3 },
  { name: 'Sharma Home – Elevation Design', days: 5 },
  { name: 'Kumar Plot – Landscape Layout', days: 2 },
];

export default function ArchitectDashboard() {
  return (
    <AdminShell>
      <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
        <h1 className="font-serif text-2xl mb-8">Architect Studio</h1>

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

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Active Projects */}
          <div className="glass rounded-2xl p-6">
            <h3 className="font-serif text-lg mb-4">Active Projects</h3>
            <div className="space-y-5">
              {projects.map(p => (
                <div key={p.name}>
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <p className="text-white text-sm font-medium">{p.name}</p>
                      <p className="text-white/30 text-xs">{p.model}</p>
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-[#C9A96E]/10 text-[#C9A96E] text-xs">{p.status}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex-1 h-2 bg-white/5 rounded-full overflow-hidden">
                      <div className="h-full bg-[#C9A96E] rounded-full" style={{ width: `${p.progress}%` }} />
                    </div>
                    <span className="text-white/40 text-xs">{p.progress}%</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Pending Approvals */}
          <div className="glass rounded-2xl p-6">
            <h3 className="font-serif text-lg mb-4">Pending Approvals</h3>
            <div className="space-y-4">
              {approvals.map(a => (
                <div key={a.name} className="flex items-center justify-between py-3 border-b border-white/5">
                  <div>
                    <p className="text-white/70 text-sm">{a.name}</p>
                    <p className="text-white/30 text-xs mt-0.5">Waiting {a.days} days</p>
                  </div>
                  <div className="flex gap-2">
                    <button className="px-3 py-1.5 rounded-lg bg-[#C9A96E]/10 text-[#C9A96E] text-xs hover:bg-[#C9A96E]/20 transition-colors">Approve</button>
                    <button className="px-3 py-1.5 rounded-lg bg-white/5 text-white/40 text-xs hover:bg-white/10 transition-colors">Review</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </AdminShell>
  );
}

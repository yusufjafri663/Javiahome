'use client';
import { motion } from 'framer-motion';
import { Factory, Zap, CheckCircle, Truck } from 'lucide-react';
import AdminShell from '@/components/AdminShell';

const stats = [
  { label: 'Active Lines', val: '5', icon: Factory },
  { label: 'Units/Week', val: '12', icon: Zap },
  { label: 'QC Pass Rate', val: '97.2%', icon: CheckCircle },
  { label: 'Pending Dispatch', val: '3', icon: Truck },
];

const lines = [
  { name: 'Steel Frame Assembly', project: 'Villa Moderna – Mehta', progress: 85 },
  { name: 'Wall Panel Production', project: 'Smart Compact – Gupta', progress: 62 },
  { name: 'Roof Module Fabrication', project: 'Forest Cabin – Singh', progress: 45 },
  { name: 'Electrical Pre-wiring', project: 'Villa Moderna – Mehta', progress: 90 },
  { name: 'Insulation & Cladding', project: 'Grand Estate – Patel', progress: 30 },
];

const qcReports = [
  { module: 'Frame Batch #247', result: 'Pass', date: 'Today', details: 'All welds within tolerance' },
  { module: 'Panel Batch #189', result: 'Pass', date: 'Today', details: 'Dimensional accuracy confirmed' },
  { module: 'Roof Unit #62', result: 'Fail', date: 'Yesterday', details: 'Seal integrity issue – rework' },
  { module: 'Wiring Set #94', result: 'Pass', date: 'Yesterday', details: 'Continuity test passed' },
];

const dispatch = [
  { project: 'Villa Moderna – Mehta', modules: 8, date: 'Dec 18, 2024' },
  { project: 'Smart Compact – Gupta', modules: 4, date: 'Dec 22, 2024' },
  { project: 'Forest Cabin – Singh', modules: 5, date: 'Jan 3, 2025' },
];

export default function FactoryDashboard() {
  return (
    <AdminShell>
      <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
        <h1 className="font-serif text-2xl mb-8">Factory Operations</h1>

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

        {/* Production Lines */}
        <div className="glass rounded-2xl p-6 mb-6">
          <h3 className="font-serif text-lg mb-4">Production Lines</h3>
          <div className="space-y-4">
            {lines.map(l => (
              <div key={l.name}>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-white/70">{l.name}</span>
                  <span className="text-white/40">{l.progress}%</span>
                </div>
                <p className="text-white/30 text-xs mb-1.5">{l.project}</p>
                <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
                  <div className="h-full bg-[#C9A96E] rounded-full transition-all" style={{ width: `${l.progress}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* QC Reports */}
          <div className="glass rounded-2xl p-6">
            <h3 className="font-serif text-lg mb-4">QC Reports</h3>
            <div className="space-y-3">
              {qcReports.map(q => (
                <div key={q.module} className="flex items-start justify-between py-2 border-b border-white/5">
                  <div>
                    <p className="text-white/70 text-sm">{q.module}</p>
                    <p className="text-white/30 text-xs">{q.details}</p>
                  </div>
                  <span className={`px-2.5 py-1 rounded-full text-xs ${q.result === 'Pass' ? 'bg-green-500/10 text-green-400' : 'bg-red-500/10 text-red-400'}`}>{q.result}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Dispatch Schedule */}
          <div className="glass rounded-2xl p-6">
            <h3 className="font-serif text-lg mb-4">Dispatch Schedule</h3>
            <div className="space-y-4">
              {dispatch.map(d => (
                <div key={d.project} className="glass rounded-xl p-4">
                  <p className="text-white font-medium text-sm">{d.project}</p>
                  <div className="flex items-center justify-between text-xs text-white/40 mt-2">
                    <span>{d.modules} modules</span>
                    <span>{d.date}</span>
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

'use client';
import { motion } from 'framer-motion';
import { Factory, CheckCircle, Truck, Zap } from 'lucide-react';
import AdminShell from '@/components/AdminShell';

const production = [
  { project: 'Villa Serena #47', stage: 'Frame Assembly', progress: 78 },
  { project: 'Smart Loft #15', stage: 'Electrical', progress: 55 },
  { project: 'Casa Nova #32', stage: 'Interior Fit', progress: 90 },
  { project: 'Micro Pod #22', stage: 'Exterior Cladding', progress: 42 },
  { project: 'Forest Cabin #9', stage: 'Foundation Prep', progress: 15 },
];

const qcChecks = [
  { item: 'Villa Serena #47 - Frame Integrity', status: 'passed', date: 'Today' },
  { item: 'Smart Loft #15 - Wiring Test', status: 'pending', date: 'Tomorrow' },
  { item: 'Casa Nova #32 - Insulation Check', status: 'passed', date: 'Yesterday' },
  { item: 'Micro Pod #22 - Moisture Barrier', status: 'failed', date: 'Today' },
  { item: 'Casa Nova #32 - Plumbing Pressure', status: 'passed', date: 'Yesterday' },
];

const dispatch = [
  { project: 'Casa Nova #32', modules: 6, destination: 'Jávea, Alicante', eta: 'Nov 18' },
  { project: 'Villa Serena #47', modules: 4, destination: 'Dénia, Alicante', eta: 'Dec 2' },
];

export default function FactoryDashboardPage() {
  return (
    <AdminShell>
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
        <h1 className="text-ink text-[24px] font-medium mb-6">Factory Floor</h1>

        <div className="card-light p-6 mb-8">
          <h2 className="text-ink text-[16px] font-medium mb-4">Production Progress</h2>
          <div className="space-y-4">
            {production.map((p, i) => (
              <div key={i} className="flex items-center gap-4">
                <div className="w-40">
                  <p className="text-ink text-[13px] font-medium">{p.project}</p>
                  <p className="text-fog text-[11px]">{p.stage}</p>
                </div>
                <div className="flex-1 h-3 bg-canvas rounded-full overflow-hidden">
                  <div className="h-full bg-ink rounded-full transition-all" style={{ width: `${p.progress}%` }} />
                </div>
                <span className="text-ink text-[13px] font-medium w-12 text-right">{p.progress}%</span>
              </div>
            ))}
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-4">
          <div className="card-light p-6">
            <h2 className="text-ink text-[16px] font-medium mb-4">QC Checks</h2>
            <div className="space-y-3">
              {qcChecks.map((qc, i) => (
                <div key={i} className="flex items-center justify-between py-2 border-b border-canvas">
                  <div className="flex items-center gap-2">
                    <span className={`w-2 h-2 rounded-full ${qc.status === 'passed' ? 'bg-accent' : qc.status === 'failed' ? 'bg-alert' : 'bg-canvas'}`} />
                    <span className="text-ink text-[13px]">{qc.item}</span>
                  </div>
                  <span className="mono-label text-[11px]">{qc.date}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="card-light p-6">
            <h2 className="text-ink text-[16px] font-medium mb-4">Dispatch Schedule</h2>
            <div className="space-y-4">
              {dispatch.map((d, i) => (
                <div key={i} className="bg-canvas rounded-btn p-4">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-ink text-[13px] font-medium">{d.project}</p>
                    <Truck size={16} className="text-ash" />
                  </div>
                  <p className="text-ash text-[12px]">{d.modules} modules → {d.destination}</p>
                  <p className="mono-label text-[11px] mt-1">ETA: {d.eta}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </AdminShell>
  );
}

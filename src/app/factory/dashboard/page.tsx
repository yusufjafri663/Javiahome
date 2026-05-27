'use client';

import { motion } from 'framer-motion';
import AdminLayout from '@/components/layout/AdminLayout';
import { Factory, CheckSquare, Truck, AlertCircle, Clock, Package, Wrench, TrendingUp } from 'lucide-react';

const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } };

const productionLines = [
  { id: 1, name: 'Line A — Structural', project: 'Aurora Villa #12', status: 'Active', progress: 72, workers: 8 },
  { id: 2, name: 'Line B — Interiors', project: 'Zenith #8', status: 'Active', progress: 45, workers: 6 },
  { id: 3, name: 'Line C — Electrical', project: 'Nomad #25', status: 'QC Hold', progress: 88, workers: 4 },
  { id: 4, name: 'Line D — Assembly', project: 'Horizon #15', status: 'Active', progress: 30, workers: 10 },
  { id: 5, name: 'Line E — Finishing', project: 'Vertex #40', status: 'Completed', progress: 100, workers: 5 },
];

const qcItems = [
  { id: 1, module: 'Aurora #12 — Kitchen Module', checkpoints: '45/50', status: 'In Progress', inspector: 'Rajesh' },
  { id: 2, module: 'Nomad #25 — Main Unit', checkpoints: '48/50', status: 'Failed', inspector: 'Priya', issue: 'Wiring alignment' },
  { id: 3, module: 'Vertex #40 — Pod', checkpoints: '50/50', status: 'Passed', inspector: 'Amit' },
  { id: 4, module: 'Horizon #15 — Bathroom', checkpoints: '30/50', status: 'In Progress', inspector: 'Sneha' },
];

const dispatch = [
  { id: 1, project: 'Terra #7', destination: 'Coorg, Karnataka', date: '2024-12-18', modules: 4, status: 'Scheduled' },
  { id: 2, project: 'Vertex #38', destination: 'Gurgaon, Haryana', date: '2024-12-16', modules: 1, status: 'In Transit' },
  { id: 3, project: 'Nomad #22', destination: 'Goa', date: '2024-12-20', modules: 2, status: 'Pending QC' },
];

export default function FactoryDashboardPage() {
  return (
    <AdminLayout>
      <div className="space-y-8">
        {/* Header */}
        <motion.div initial="hidden" animate="visible" variants={fadeUp}>
          <h1 className="text-2xl font-display text-white">Factory Management</h1>
          <p className="text-white/50 mt-1">Production lines, quality control, and dispatch</p>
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
            { label: 'Active Lines', value: '4', icon: Factory },
            { label: 'QC Pass Rate', value: '94%', icon: CheckSquare },
            { label: 'Pending Dispatch', value: '3', icon: Truck },
            { label: 'Issues', value: '1', icon: AlertCircle },
          ].map((stat) => (
            <div key={stat.label} className="luxury-card !p-5">
              <stat.icon className="w-5 h-5 text-luxury-gold mb-2" />
              <p className="text-xl font-display text-white">{stat.value}</p>
              <p className="text-xs text-white/50 mt-1">{stat.label}</p>
            </div>
          ))}
        </motion.div>

        {/* Production Lines */}
        <motion.div
          className="luxury-card"
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          transition={{ delay: 0.2 }}
        >
          <h3 className="text-lg font-display text-white mb-6">Production Lines</h3>
          <div className="space-y-4">
            {productionLines.map((line) => (
              <div key={line.id} className="p-4 bg-white/[0.02] rounded-xl">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <p className="text-sm text-white font-medium">{line.name}</p>
                    <p className="text-xs text-white/40">{line.project}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-xs text-white/40 flex items-center gap-1">
                      <Wrench className="w-3 h-3" /> {line.workers} workers
                    </span>
                    <span className={`px-2 py-1 rounded-full text-xs ${
                      line.status === 'Active' ? 'bg-green-500/10 text-green-400' :
                      line.status === 'Completed' ? 'bg-blue-500/10 text-blue-400' :
                      'bg-yellow-500/10 text-yellow-400'
                    }`}>{line.status}</span>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex-1 h-2 bg-white/5 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full ${line.progress === 100 ? 'bg-blue-400' : 'bg-luxury-gold'}`}
                      style={{ width: `${line.progress}%` }}
                    />
                  </div>
                  <span className="text-xs text-white/50 w-10">{line.progress}%</span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* QC */}
          <motion.div
            className="luxury-card"
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            transition={{ delay: 0.3 }}
          >
            <h3 className="text-lg font-display text-white mb-6">Quality Control</h3>
            <div className="space-y-3">
              {qcItems.map((item) => (
                <div key={item.id} className="p-4 bg-white/[0.02] rounded-xl">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-sm text-white">{item.module}</p>
                    <span className={`px-2 py-0.5 rounded-full text-xs ${
                      item.status === 'Passed' ? 'bg-green-500/10 text-green-400' :
                      item.status === 'Failed' ? 'bg-red-500/10 text-red-400' :
                      'bg-yellow-500/10 text-yellow-400'
                    }`}>{item.status}</span>
                  </div>
                  <div className="flex items-center justify-between text-xs text-white/40">
                    <span>Checkpoints: {item.checkpoints}</span>
                    <span>Inspector: {item.inspector}</span>
                  </div>
                  {item.issue && (
                    <p className="text-xs text-red-400 mt-2 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" /> {item.issue}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </motion.div>

          {/* Dispatch */}
          <motion.div
            className="luxury-card"
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            transition={{ delay: 0.4 }}
          >
            <h3 className="text-lg font-display text-white mb-6">Dispatch Schedule</h3>
            <div className="space-y-3">
              {dispatch.map((item) => (
                <div key={item.id} className="p-4 bg-white/[0.02] rounded-xl">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-sm text-white font-medium">{item.project}</p>
                    <span className={`px-2 py-0.5 rounded-full text-xs ${
                      item.status === 'In Transit' ? 'bg-blue-500/10 text-blue-400' :
                      item.status === 'Scheduled' ? 'bg-green-500/10 text-green-400' :
                      'bg-yellow-500/10 text-yellow-400'
                    }`}>{item.status}</span>
                  </div>
                  <div className="flex items-center justify-between text-xs text-white/40">
                    <span className="flex items-center gap-1"><Truck className="w-3 h-3" /> {item.destination}</span>
                    <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {item.date}</span>
                  </div>
                  <p className="text-xs text-white/30 mt-1">{item.modules} module(s)</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </AdminLayout>
  );
}

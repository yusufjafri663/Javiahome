'use client';

import { motion } from 'framer-motion';
import { Factory, CheckCircle, Truck, AlertCircle } from 'lucide-react';
import AdminShell from '@/components/AdminShell';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

const productionLines = [
  { name: 'Line A - Aurora #042', progress: 78, status: 'On Track', module: 'Living Module' },
  { name: 'Line B - Horizon #043', progress: 45, status: 'On Track', module: 'Bedroom Module' },
  { name: 'Line C - Terra #044', progress: 22, status: 'Delayed', module: 'Kitchen Module' },
  { name: 'Line D - Vertex #045', progress: 92, status: 'Ahead', module: 'Final Assembly' },
];

const qcReports = [
  { id: 'QC-2024-156', project: 'JH-042', module: 'Kitchen Module', result: 'Passed', date: 'Nov 14' },
  { id: 'QC-2024-155', project: 'JH-042', module: 'Bathroom Module', result: 'Passed', date: 'Nov 13' },
  { id: 'QC-2024-154', project: 'JH-043', module: 'Frame Assembly', result: 'Minor Fix', date: 'Nov 12' },
  { id: 'QC-2024-153', project: 'JH-041', module: 'Final Inspection', result: 'Passed', date: 'Nov 11' },
];

const dispatches = [
  { project: 'JH-041', destination: 'Bangalore - Whitefield', modules: 6, date: 'Nov 16', status: 'Ready' },
  { project: 'JH-040', destination: 'Chennai - OMR', modules: 4, date: 'Nov 18', status: 'Loading' },
  { project: 'JH-039', destination: 'Hyderabad - Gachibowli', modules: 5, date: 'Nov 20', status: 'Scheduled' },
];

export default function FactoryDashboard() {
  return (
    <AdminShell>
      <div className="space-y-8">
        <div>
          <h1 className="text-2xl font-serif text-white">Factory Operations</h1>
          <p className="text-white/50 text-sm mt-1">Monitor production lines and quality control.</p>
        </div>

        {/* Production Lines */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="bg-surface border border-surface-border rounded-xl p-6"
        >
          <h2 className="text-lg font-serif text-white mb-6">Production Lines</h2>
          <div className="space-y-6">
            {productionLines.map((line) => (
              <div key={line.name}>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <Factory className="w-4 h-4 text-gold" />
                    <span className="text-sm text-white/80">{line.name}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-xs text-white/40">{line.module}</span>
                    <span className={`px-2 py-0.5 text-xs rounded-full ${
                      line.status === 'On Track' ? 'bg-green-500/10 text-green-400' :
                      line.status === 'Ahead' ? 'bg-blue-500/10 text-blue-400' :
                      'bg-red-500/10 text-red-400'
                    }`}>
                      {line.status}
                    </span>
                  </div>
                </div>
                <div className="w-full h-2.5 bg-midnight rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all ${
                      line.status === 'Delayed' ? 'bg-red-400' : 'bg-gold'
                    }`}
                    style={{ width: `${line.progress}%` }}
                  />
                </div>
                <div className="text-right text-xs text-white/30 mt-1">{line.progress}%</div>
              </div>
            ))}
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* QC Reports */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-surface border border-surface-border rounded-xl p-6"
          >
            <h2 className="text-lg font-serif text-white mb-6">QC Reports</h2>
            <div className="space-y-3">
              {qcReports.map((report) => (
                <div key={report.id} className="flex items-center justify-between p-3 bg-midnight rounded-lg border border-surface-border">
                  <div>
                    <p className="text-sm text-white/80">{report.module}</p>
                    <p className="text-xs text-white/40">{report.project} • {report.date}</p>
                  </div>
                  <span className={`flex items-center gap-1 text-xs ${
                    report.result === 'Passed' ? 'text-green-400' : 'text-orange-400'
                  }`}>
                    {report.result === 'Passed' ? <CheckCircle className="w-3.5 h-3.5" /> : <AlertCircle className="w-3.5 h-3.5" />}
                    {report.result}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Dispatch Schedule */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.5, delay: 0.3 }}
            className="bg-surface border border-surface-border rounded-xl p-6"
          >
            <h2 className="text-lg font-serif text-white mb-6">Dispatch Schedule</h2>
            <div className="space-y-3">
              {dispatches.map((d) => (
                <div key={d.project} className="flex items-center justify-between p-3 bg-midnight rounded-lg border border-surface-border">
                  <div>
                    <p className="text-sm text-white/80">{d.project} → {d.destination}</p>
                    <p className="text-xs text-white/40">{d.modules} modules • {d.date}</p>
                  </div>
                  <span className="flex items-center gap-1 text-xs text-gold">
                    <Truck className="w-3.5 h-3.5" /> {d.status}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </AdminShell>
  );
}

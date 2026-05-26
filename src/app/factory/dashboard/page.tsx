'use client';

import { motion } from 'framer-motion';
import AdminLayout from '@/components/layout/AdminLayout';
import { Factory, Users, CheckSquare, Truck, AlertTriangle, Clock, Wrench } from 'lucide-react';

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const stagger = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const productionLines = [
  { project: 'JH-047 (Aurora Villa)', stage: 'Steel Frame Assembly', progress: 78, worker: 'Team A', dueDate: 'Mar 20' },
  { project: 'JH-048 (Zenith)', stage: 'Panel Manufacturing', progress: 45, worker: 'Team B', dueDate: 'Mar 28' },
  { project: 'JH-049 (Nomad x3)', stage: 'Interior Fitting', progress: 90, worker: 'Team C', dueDate: 'Mar 18' },
  { project: 'JH-050 (Horizon)', stage: 'Electrical & Plumbing', progress: 32, worker: 'Team A', dueDate: 'Apr 05' },
  { project: 'JH-051 (Vertex x5)', stage: 'Cutting & Prep', progress: 15, worker: 'Team D', dueDate: 'Apr 12' },
];

const qcReports = [
  { module: 'Module #247', status: 'passed', issues: 0, date: 'Today' },
  { module: 'Module #246', status: 'passed', issues: 1, date: 'Yesterday' },
  { module: 'Module #245', status: 'failed', issues: 3, date: '2 days ago' },
  { module: 'Module #244', status: 'passed', issues: 0, date: '3 days ago' },
];

export default function FactoryDashboard() {
  return (
    <AdminLayout>
      <motion.div initial="hidden" animate="visible" variants={stagger}>
        <motion.div variants={fadeUp} className="mb-8">
          <h1 className="text-3xl font-display text-white mb-2">Factory Management</h1>
          <p className="text-white/50">Monitor production lines, quality, and dispatch.</p>
        </motion.div>

        {/* Stats */}
        <motion.div variants={fadeUp} className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {[
            { label: 'Active Production', value: '5', icon: Factory, color: 'text-blue-400' },
            { label: 'Workers On Shift', value: '42', icon: Users, color: 'text-purple-400' },
            { label: 'QC Pass Rate', value: '96%', icon: CheckSquare, color: 'text-emerald-400' },
            { label: 'Ready to Dispatch', value: '3', icon: Truck, color: 'text-orange-400' },
          ].map((stat) => (
            <div key={stat.label} className="luxury-card">
              <stat.icon className={`w-5 h-5 ${stat.color} mb-3`} />
              <div className="text-2xl font-bold text-white">{stat.value}</div>
              <div className="text-white/40 text-sm">{stat.label}</div>
            </div>
          ))}
        </motion.div>

        {/* Production Lines */}
        <motion.div variants={fadeUp} className="luxury-card mb-8">
          <h3 className="text-lg font-semibold text-white mb-6">Active Production Lines</h3>
          <div className="space-y-4">
            {productionLines.map((line) => (
              <div key={line.project} className="p-4 bg-white/5 rounded-xl">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <p className="text-white text-sm font-medium">{line.project}</p>
                    <p className="text-white/40 text-xs">{line.stage} &bull; {line.worker}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-luxury-gold text-sm font-semibold">{line.progress}%</p>
                    <p className="text-white/30 text-xs">Due: {line.dueDate}</p>
                  </div>
                </div>
                <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-luxury-gold to-luxury-bronze rounded-full transition-all"
                    style={{ width: `${line.progress}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* QC & Dispatch */}
        <div className="grid lg:grid-cols-2 gap-8">
          <motion.div variants={fadeUp}>
            <div className="luxury-card">
              <h3 className="text-lg font-semibold text-white mb-6">Quality Control Reports</h3>
              <div className="space-y-3">
                {qcReports.map((report) => (
                  <div key={report.module} className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                    <div className="flex items-center gap-3">
                      {report.status === 'passed' ? (
                        <CheckSquare className="w-4 h-4 text-emerald-400" />
                      ) : (
                        <AlertTriangle className="w-4 h-4 text-red-400" />
                      )}
                      <div>
                        <p className="text-white text-sm">{report.module}</p>
                        <p className="text-white/30 text-xs">{report.date}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        report.status === 'passed' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-red-500/10 text-red-400'
                      }`}>
                        {report.status === 'passed' ? 'Passed' : 'Failed'}
                      </span>
                      {report.issues > 0 && (
                        <p className="text-white/30 text-xs mt-1">{report.issues} issue(s)</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div variants={fadeUp}>
            <div className="luxury-card">
              <h3 className="text-lg font-semibold text-white mb-6">Upcoming Dispatch</h3>
              <div className="space-y-4">
                {[
                  { project: 'JH-049 Nomad (Set 1)', destination: 'Bangalore', date: 'Mar 19', status: 'Loading' },
                  { project: 'JH-049 Nomad (Set 2)', destination: 'Bangalore', date: 'Mar 20', status: 'Ready' },
                  { project: 'JH-044 Horizon', destination: 'Coorg', date: 'Mar 22', status: 'QC Pending' },
                ].map((dispatch) => (
                  <div key={dispatch.project} className="p-4 bg-white/5 rounded-xl border border-white/5">
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="text-white text-sm font-medium">{dispatch.project}</p>
                        <p className="text-white/40 text-xs mt-1">To: {dispatch.destination}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-luxury-gold text-xs">{dispatch.date}</p>
                        <span className="text-xs text-white/40">{dispatch.status}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </AdminLayout>
  );
}

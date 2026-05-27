'use client';

import { motion } from 'framer-motion';
import { Palette, CheckCircle, Clock, AlertCircle, Eye } from 'lucide-react';
import AdminShell from '@/components/AdminShell';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

const activeProjects = [
  { name: 'Aurora Custom - Patel Residence', client: 'Vikram Patel', phase: 'Design Revision', progress: 65, deadline: 'Nov 25' },
  { name: 'Zenith Premium - Gupta Villa', client: 'Ananya Gupta', phase: '3D Rendering', progress: 40, deadline: 'Dec 5' },
  { name: 'Horizon Custom - Kumar Home', client: 'Suresh Kumar', phase: 'Final Approval', progress: 90, deadline: 'Nov 18' },
  { name: 'Terra Eco - Nair Retreat', client: 'Meera Nair', phase: 'Initial Concept', progress: 20, deadline: 'Dec 15' },
];

const pendingApprovals = [
  { project: 'JH-039 Kitchen Layout', type: 'Layout Change', submitted: 'Nov 12', priority: 'High' },
  { project: 'JH-042 Facade Material', type: 'Material Selection', submitted: 'Nov 14', priority: 'Medium' },
  { project: 'JH-043 Floor Plan Rev.3', type: 'Design Revision', submitted: 'Nov 15', priority: 'High' },
  { project: 'JH-040 Landscape Design', type: 'New Design', submitted: 'Nov 10', priority: 'Low' },
];

export default function ArchitectDashboard() {
  return (
    <AdminShell>
      <div className="space-y-8">
        <div>
          <h1 className="text-2xl font-serif text-white">Architect Studio</h1>
          <p className="text-white/50 text-sm mt-1">Manage design projects and approvals.</p>
        </div>

        {/* Active Projects */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="bg-surface border border-surface-border rounded-xl p-6"
        >
          <h2 className="text-lg font-serif text-white mb-6">Active Design Projects</h2>
          <div className="space-y-6">
            {activeProjects.map((project) => (
              <div key={project.name} className="p-4 bg-midnight rounded-xl border border-surface-border">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="text-sm text-white font-medium">{project.name}</h3>
                    <p className="text-xs text-white/40 mt-1">{project.client} • {project.phase}</p>
                  </div>
                  <span className="text-xs text-white/30">Due: {project.deadline}</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex-1 h-2 bg-surface-border rounded-full overflow-hidden">
                    <div className="h-full bg-gold rounded-full" style={{ width: `${project.progress}%` }} />
                  </div>
                  <span className="text-xs text-gold">{project.progress}%</span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Pending Approvals */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          transition={{ duration: 0.5, delay: 0.2 }}
          className="bg-surface border border-surface-border rounded-xl p-6"
        >
          <h2 className="text-lg font-serif text-white mb-6">Pending Approvals</h2>
          <div className="space-y-3">
            {pendingApprovals.map((item) => (
              <div key={item.project} className="flex items-center justify-between p-4 bg-midnight rounded-xl border border-surface-border">
                <div className="flex items-center gap-3">
                  <Palette className="w-4 h-4 text-gold" />
                  <div>
                    <p className="text-sm text-white/80">{item.project}</p>
                    <p className="text-xs text-white/40">{item.type} • Submitted {item.submitted}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`px-2 py-0.5 text-xs rounded-full ${
                    item.priority === 'High' ? 'bg-red-500/10 text-red-400' :
                    item.priority === 'Medium' ? 'bg-gold/10 text-gold' :
                    'bg-blue-500/10 text-blue-400'
                  }`}>
                    {item.priority}
                  </span>
                  <button className="p-1.5 text-white/40 hover:text-gold transition-colors">
                    <Eye className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </AdminShell>
  );
}

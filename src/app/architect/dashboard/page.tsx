'use client';

import { motion } from 'framer-motion';
import AdminLayout from '@/components/layout/AdminLayout';
import { Palette, FileText, Users, Package, Pencil, Eye } from 'lucide-react';

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const stagger = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const activeProjects = [
  { id: 'JH-052', client: 'Neha Agarwal', model: 'Custom Villa', stage: 'Design Review', progress: 65 },
  { id: 'JH-053', client: 'Vikram Malhotra', model: 'Office Pod Cluster', stage: 'Initial Sketches', progress: 25 },
  { id: 'JH-054', client: 'Resort Chain Ltd', model: 'Prefab Resort (12 units)', stage: 'CAD Drawings', progress: 40 },
];

const pendingApprovals = [
  { project: 'JH-047', item: 'Interior Material Selection - Kitchen', client: 'Client Pending', daysWaiting: 3 },
  { project: 'JH-048', item: 'Exterior Cladding Color - Facade', client: 'Client Pending', daysWaiting: 1 },
  { project: 'JH-050', item: 'Floor Plan Modification v3', client: 'Internal Review', daysWaiting: 2 },
];

export default function ArchitectDashboard() {
  return (
    <AdminLayout>
      <motion.div initial="hidden" animate="visible" variants={stagger}>
        <motion.div variants={fadeUp} className="mb-8">
          <h1 className="text-3xl font-display text-white mb-2">Architect Portal</h1>
          <p className="text-white/50">Design, collaborate, and bring visions to life.</p>
        </motion.div>

        {/* Stats */}
        <motion.div variants={fadeUp} className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {[
            { label: 'Active Designs', value: '7', icon: Palette, color: 'text-purple-400' },
            { label: 'Pending Approvals', value: '3', icon: FileText, color: 'text-orange-400' },
            { label: 'Collaborations', value: '4', icon: Users, color: 'text-blue-400' },
            { label: 'Materials Selected', value: '28', icon: Package, color: 'text-emerald-400' },
          ].map((stat) => (
            <div key={stat.label} className="luxury-card">
              <stat.icon className={`w-5 h-5 ${stat.color} mb-3`} />
              <div className="text-2xl font-bold text-white">{stat.value}</div>
              <div className="text-white/40 text-sm">{stat.label}</div>
            </div>
          ))}
        </motion.div>

        {/* Active Projects */}
        <motion.div variants={fadeUp} className="luxury-card mb-8">
          <h3 className="text-lg font-semibold text-white mb-6">Active Design Projects</h3>
          <div className="space-y-4">
            {activeProjects.map((project) => (
              <div key={project.id} className="p-4 bg-white/5 rounded-xl">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <p className="text-white font-medium">{project.model}</p>
                    <p className="text-white/40 text-xs">{project.id} &bull; {project.client}</p>
                  </div>
                  <div className="flex gap-2">
                    <button className="p-2 bg-white/5 rounded-lg hover:bg-white/10 transition-colors">
                      <Pencil className="w-4 h-4 text-white/60" />
                    </button>
                    <button className="p-2 bg-white/5 rounded-lg hover:bg-white/10 transition-colors">
                      <Eye className="w-4 h-4 text-white/60" />
                    </button>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex-1 h-2 bg-white/5 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-purple-500 to-purple-400 rounded-full"
                      style={{ width: `${project.progress}%` }}
                    />
                  </div>
                  <span className="text-purple-400 text-xs font-medium">{project.progress}%</span>
                </div>
                <p className="text-white/30 text-xs mt-2">Current: {project.stage}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Pending Approvals */}
        <motion.div variants={fadeUp} className="luxury-card">
          <h3 className="text-lg font-semibold text-white mb-6">Pending Approvals</h3>
          <div className="space-y-3">
            {pendingApprovals.map((item, i) => (
              <div key={i} className="flex items-center justify-between p-4 bg-orange-500/5 border border-orange-500/10 rounded-xl">
                <div>
                  <p className="text-white text-sm">{item.item}</p>
                  <p className="text-white/40 text-xs mt-1">{item.project} &bull; {item.client}</p>
                </div>
                <div className="text-right">
                  <span className="text-orange-400 text-xs">{item.daysWaiting} day(s) waiting</span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </AdminLayout>
  );
}

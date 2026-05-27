'use client';

import { motion } from 'framer-motion';
import AdminLayout from '@/components/layout/AdminLayout';
import { Palette, Clock, CheckCircle, AlertCircle, Eye, Edit3, FileText, Users } from 'lucide-react';

const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } };

const designProjects = [
  { id: 1, name: 'Aurora Villa — Custom #12', client: 'Vikram Singh', status: 'In Design', progress: 60, deadline: '2024-12-22', type: 'Luxury Villa' },
  { id: 2, name: 'Zenith — Modification #8', client: 'Priya Mehta', status: 'Client Review', progress: 85, deadline: '2024-12-18', type: 'Smart Home' },
  { id: 3, name: 'Custom Cabin — #3', client: 'Rajesh Kumar', status: 'In Design', progress: 35, deadline: '2025-01-05', type: 'Resort Cabin' },
  { id: 4, name: 'Nomad Plus — Custom', client: 'Anita Desai', status: 'Approved', progress: 100, deadline: '2024-12-15', type: 'Tiny Home' },
  { id: 5, name: 'Office Pod Cluster — #5', client: 'TechCorp Ltd', status: 'In Design', progress: 20, deadline: '2025-01-15', type: 'Office Pod' },
];

const pendingApprovals = [
  { id: 1, project: 'Aurora Villa #12 — Floor Plan v2', submittedBy: 'Amit (Jr Architect)', date: '2024-12-14', type: 'Floor Plan' },
  { id: 2, project: 'Custom Cabin #3 — Elevation', submittedBy: 'Sneha (Designer)', date: '2024-12-13', type: 'Elevation' },
  { id: 3, project: 'Office Pod Cluster — Layout', submittedBy: 'Rajesh (Sr Architect)', date: '2024-12-12', type: 'Site Layout' },
];

export default function ArchitectDashboardPage() {
  return (
    <AdminLayout>
      <div className="space-y-8">
        {/* Header */}
        <motion.div initial="hidden" animate="visible" variants={fadeUp}>
          <h1 className="text-2xl font-display text-white">Architect Portal</h1>
          <p className="text-white/50 mt-1">Design projects, reviews, and approvals</p>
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
            { label: 'Active Projects', value: '5', icon: Palette },
            { label: 'Pending Reviews', value: '3', icon: Clock },
            { label: 'Approved This Month', value: '8', icon: CheckCircle },
            { label: 'Team Members', value: '6', icon: Users },
          ].map((stat) => (
            <div key={stat.label} className="luxury-card !p-5">
              <stat.icon className="w-5 h-5 text-luxury-gold mb-2" />
              <p className="text-xl font-display text-white">{stat.value}</p>
              <p className="text-xs text-white/50 mt-1">{stat.label}</p>
            </div>
          ))}
        </motion.div>

        {/* Design Projects */}
        <motion.div
          className="luxury-card"
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          transition={{ delay: 0.2 }}
        >
          <h3 className="text-lg font-display text-white mb-6">Design Projects</h3>
          <div className="space-y-4">
            {designProjects.map((project) => (
              <div key={project.id} className="p-4 bg-white/[0.02] rounded-xl">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-3">
                  <div>
                    <p className="text-sm text-white font-medium">{project.name}</p>
                    <p className="text-xs text-white/40">Client: {project.client} • {project.type}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-xs text-white/40 flex items-center gap-1">
                      <Clock className="w-3 h-3" /> {project.deadline}
                    </span>
                    <span className={`px-2 py-1 rounded-full text-xs ${
                      project.status === 'Approved' ? 'bg-green-500/10 text-green-400' :
                      project.status === 'Client Review' ? 'bg-purple-500/10 text-purple-400' :
                      'bg-yellow-500/10 text-yellow-400'
                    }`}>{project.status}</span>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex-1 h-2 bg-white/5 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full ${project.progress === 100 ? 'bg-green-400' : 'bg-luxury-gold'}`}
                      style={{ width: `${project.progress}%` }}
                    />
                  </div>
                  <span className="text-xs text-white/50 w-10">{project.progress}%</span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Pending Approvals */}
        <motion.div
          className="luxury-card"
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          transition={{ delay: 0.3 }}
        >
          <h3 className="text-lg font-display text-white mb-6">Pending Approvals</h3>
          <div className="space-y-3">
            {pendingApprovals.map((item) => (
              <div key={item.id} className="flex items-center justify-between p-4 bg-white/[0.02] rounded-xl">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-luxury-gold/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <FileText className="w-5 h-5 text-luxury-gold" />
                  </div>
                  <div>
                    <p className="text-sm text-white">{item.project}</p>
                    <p className="text-xs text-white/40">{item.submittedBy} • {item.date}</p>
                    <span className="text-xs text-luxury-gold/60">{item.type}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-white/40 hover:text-white transition-colors">
                    <Eye className="w-4 h-4" />
                  </button>
                  <button className="p-2 rounded-lg bg-green-500/10 hover:bg-green-500/20 text-green-400 transition-colors">
                    <CheckCircle className="w-4 h-4" />
                  </button>
                  <button className="p-2 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 transition-colors">
                    <AlertCircle className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </AdminLayout>
  );
}

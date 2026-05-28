'use client';
import { motion } from 'framer-motion';
import { Palette, CheckCircle, Clock, Eye } from 'lucide-react';
import AdminShell from '@/components/AdminShell';

const projects = [
  { name: 'Villa Serena Custom #48', client: 'Emma Stevens', stage: 'Concept', progress: 25, dueDate: 'Nov 30' },
  { name: 'Casa Nova Modified #33', client: 'Ahmed Rahman', stage: 'Technical Drawings', progress: 60, dueDate: 'Nov 20' },
  { name: 'Smart Loft Duplex', client: 'Tom Wilson', stage: 'Client Review', progress: 80, dueDate: 'Nov 15' },
  { name: 'Tiny Escape Eco', client: 'Nina Park', stage: 'Final Approval', progress: 95, dueDate: 'Nov 12' },
];

const approvals = [
  { project: 'Smart Loft Duplex', type: 'Floor Plan v3', submitted: '2 days ago', status: 'awaiting' },
  { project: 'Casa Nova Modified #33', type: 'Elevation Drawings', submitted: '1 day ago', status: 'awaiting' },
  { project: 'Villa Serena Custom #48', type: 'Concept Sketches', submitted: '4 hours ago', status: 'awaiting' },
  { project: 'Tiny Escape Eco', type: 'Final Blueprint', submitted: '3 days ago', status: 'approved' },
  { project: 'Forest Cabin Deluxe', type: 'Site Plan', submitted: '5 days ago', status: 'approved' },
];

export default function ArchitectDashboardPage() {
  return (
    <AdminShell>
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
        <h1 className="text-ink text-[24px] font-medium mb-6">Architect Studio</h1>

        <div className="card-light p-6 mb-8">
          <h2 className="text-ink text-[16px] font-medium mb-4">Design Projects</h2>
          <div className="space-y-4">
            {projects.map((p, i) => (
              <div key={i} className="flex items-center gap-4 py-3 border-b border-canvas">
                <div className="w-48">
                  <p className="text-ink text-[13px] font-medium">{p.name}</p>
                  <p className="text-fog text-[11px]">{p.client}</p>
                </div>
                <span className="mono-label text-[11px] w-32">{p.stage}</span>
                <div className="flex-1 h-2 bg-canvas rounded-full overflow-hidden">
                  <div className="h-full bg-ink rounded-full" style={{ width: `${p.progress}%` }} />
                </div>
                <span className="text-ink text-[12px] font-medium w-10">{p.progress}%</span>
                <span className="mono-label text-[11px] w-16">{p.dueDate}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="card-light p-6">
          <h2 className="text-ink text-[16px] font-medium mb-4">Approvals</h2>
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-canvas">
                <th className="text-left py-3 mono-label">Project</th>
                <th className="text-left py-3 mono-label">Document</th>
                <th className="text-left py-3 mono-label">Submitted</th>
                <th className="text-left py-3 mono-label">Status</th>
                <th className="text-left py-3 mono-label">Action</th>
              </tr>
            </thead>
            <tbody>
              {approvals.map((a, i) => (
                <tr key={i} className="border-b border-canvas">
                  <td className="py-3 text-ink text-[13px] font-medium">{a.project}</td>
                  <td className="py-3 text-ash text-[13px]">{a.type}</td>
                  <td className="py-3 text-fog text-[12px]">{a.submitted}</td>
                  <td className="py-3">
                    <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${a.status === 'approved' ? 'bg-accent text-ink' : 'bg-alert text-ink'}`}>
                      {a.status}
                    </span>
                  </td>
                  <td className="py-3">
                    <Eye size={14} className="text-ash cursor-pointer hover:text-ink" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </AdminShell>
  );
}

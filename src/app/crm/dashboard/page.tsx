'use client';
import { motion } from 'framer-motion';
import { CheckSquare, Clock, ArrowRight } from 'lucide-react';
import AdminShell from '@/components/AdminShell';

const columns = [
  { title: 'New Inquiry', count: 8, leads: [{ name: 'Carlos M.', model: 'Villa Serena', value: '€285K' }, { name: 'Emma S.', model: 'Smart Loft', value: '€210K' }] },
  { title: 'Consultation', count: 5, leads: [{ name: 'Ahmed R.', model: 'Casa Nova', value: '€380K' }, { name: 'Tom W.', model: 'Forest Cabin', value: '€145K' }] },
  { title: 'Proposal', count: 4, leads: [{ name: 'Sarah J.', model: 'Villa Serena', value: '€285K' }, { name: 'Maria G.', model: 'Micro Pod', value: '€89K' }] },
  { title: 'Closed Won', count: 12, leads: [{ name: 'James L.', model: 'Casa Nova', value: '€380K' }, { name: 'Nina P.', model: 'Villa Serena', value: '€285K' }] },
];

const tasks = [
  { text: 'Follow up with Carlos M.', due: 'Today', priority: 'high' },
  { text: 'Send proposal to Ahmed R.', due: 'Tomorrow', priority: 'high' },
  { text: 'Schedule site visit - Tom W.', due: 'Thu', priority: 'medium' },
  { text: 'Contract review - Sarah J.', due: 'Fri', priority: 'low' },
];

const hotLeads = [
  { name: 'Carlos Martinez', score: 92, model: 'Villa Serena', action: 'Follow up call' },
  { name: 'Ahmed Rahman', score: 88, model: 'Smart Loft', action: 'Send quote' },
  { name: 'Sarah Johnson', score: 78, model: 'Casa Nova', action: 'Site visit' },
];

export default function CRMDashboardPage() {
  return (
    <AdminShell>
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
        <h1 className="text-ink text-[24px] font-medium mb-6">CRM Pipeline</h1>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {columns.map((col, i) => (
            <div key={i} className="card-light p-4">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-ink text-[13px] font-medium">{col.title}</h3>
                <span className="w-6 h-6 rounded-full bg-canvas flex items-center justify-center text-[11px] text-ash font-medium">{col.count}</span>
              </div>
              <div className="space-y-3">
                {col.leads.map((lead, j) => (
                  <div key={j} className="bg-canvas rounded-btn p-3">
                    <p className="text-ink text-[13px] font-medium">{lead.name}</p>
                    <p className="text-fog text-[11px] mt-0.5">{lead.model} • {lead.value}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-4">
          <div className="card-light p-6">
            <h2 className="text-ink text-[16px] font-medium mb-4">Tasks</h2>
            <div className="space-y-3">
              {tasks.map((t, i) => (
                <div key={i} className="flex items-center gap-3 py-2 border-b border-canvas">
                  <CheckSquare size={16} className="text-ash" />
                  <div className="flex-1">
                    <p className="text-ink text-[13px]">{t.text}</p>
                  </div>
                  <span className="mono-label text-[11px]">{t.due}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="card-light p-6">
            <h2 className="text-ink text-[16px] font-medium mb-4">Hot Leads</h2>
            <div className="space-y-3">
              {hotLeads.map((l, i) => (
                <div key={i} className="flex items-center justify-between py-2 border-b border-canvas">
                  <div>
                    <p className="text-ink text-[13px] font-medium">{l.name}</p>
                    <p className="text-fog text-[11px]">{l.model} • Score: {l.score}</p>
                  </div>
                  <span className="text-ash text-[12px]">{l.action}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </AdminShell>
  );
}

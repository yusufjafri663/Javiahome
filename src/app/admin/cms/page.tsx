'use client';
import { motion } from 'framer-motion';
import { FileText, Monitor, Layers, Edit3, Eye } from 'lucide-react';
import AdminShell from '@/components/AdminShell';

const mediaStats = [
  { label: 'Total Pages', val: '7', icon: FileText },
  { label: 'Published', val: '6', icon: Monitor },
  { label: 'Drafts', val: '1', icon: Edit3 },
  { label: 'Components', val: '42', icon: Layers },
];

const pages = [
  { name: 'Homepage', status: 'Published', sections: 7, lastEdit: '2 hours ago' },
  { name: 'About', status: 'Published', sections: 4, lastEdit: '1 day ago' },
  { name: 'Models Catalog', status: 'Published', sections: 3, lastEdit: '3 days ago' },
  { name: 'Process', status: 'Published', sections: 2, lastEdit: '1 week ago' },
  { name: 'Blog', status: 'Published', sections: 3, lastEdit: '2 days ago' },
  { name: 'Contact', status: 'Published', sections: 2, lastEdit: '5 days ago' },
  { name: 'Sustainability (v2)', status: 'Draft', sections: 5, lastEdit: '4 hours ago' },
];

export default function CMSPage() {
  return (
    <AdminShell>
      <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
        <h1 className="font-serif text-2xl mb-8">Content Management</h1>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {mediaStats.map(s => (
            <div key={s.label} className="glass rounded-2xl p-6">
              <div className="w-10 h-10 rounded-lg bg-[#C9A96E]/10 flex items-center justify-center mb-3">
                <s.icon className="w-5 h-5 text-[#C9A96E]" />
              </div>
              <p className="text-2xl font-serif text-white">{s.val}</p>
              <p className="text-white/40 text-sm mt-1">{s.label}</p>
            </div>
          ))}
        </div>

        <div className="glass rounded-2xl p-6">
          <h3 className="font-serif text-lg mb-4">Pages</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead><tr className="text-white/40 text-left"><th className="pb-3">Page</th><th className="pb-3">Status</th><th className="pb-3">Sections</th><th className="pb-3">Last Edit</th><th className="pb-3">Actions</th></tr></thead>
              <tbody>
                {pages.map(p => (
                  <tr key={p.name} className="border-b border-white/5">
                    <td className="py-3 text-white font-medium">{p.name}</td>
                    <td className="py-3">
                      <span className={`px-2.5 py-1 rounded-full text-xs ${p.status === 'Published' ? 'bg-green-500/10 text-green-400' : 'bg-yellow-500/10 text-yellow-400'}`}>{p.status}</span>
                    </td>
                    <td className="py-3 text-white/60">{p.sections}</td>
                    <td className="py-3 text-white/40">{p.lastEdit}</td>
                    <td className="py-3">
                      <div className="flex items-center gap-2">
                        <button className="p-1.5 rounded-lg hover:bg-white/5"><Edit3 className="w-4 h-4 text-white/40" /></button>
                        <button className="p-1.5 rounded-lg hover:bg-white/5"><Eye className="w-4 h-4 text-white/40" /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </motion.div>
    </AdminShell>
  );
}

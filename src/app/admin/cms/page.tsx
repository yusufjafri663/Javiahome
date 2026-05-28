'use client';
import { motion } from 'framer-motion';
import { FileText, Eye, Edit3 } from 'lucide-react';
import AdminShell from '@/components/AdminShell';

const stats = [
  { label: 'Total Pages', value: '24' },
  { label: 'Published', value: '18' },
  { label: 'Drafts', value: '6' },
  { label: 'Media Files', value: '142' },
];

const pages = [
  { title: 'Homepage', status: 'published', lastEdit: '2 hours ago', views: '12.4k' },
  { title: 'Models Catalog', status: 'published', lastEdit: '1 day ago', views: '8.2k' },
  { title: 'About Us', status: 'published', lastEdit: '3 days ago', views: '3.1k' },
  { title: 'Blog: Future of Modular', status: 'draft', lastEdit: '5 hours ago', views: '—' },
  { title: 'Sustainability Report', status: 'published', lastEdit: '1 week ago', views: '2.8k' },
  { title: 'New Model Launch', status: 'draft', lastEdit: '30 min ago', views: '—' },
  { title: 'FAQ Update', status: 'draft', lastEdit: '2 days ago', views: '—' },
];

export default function CMSPage() {
  return (
    <AdminShell>
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
        <h1 className="text-ink text-[24px] font-medium mb-6">Content Management</h1>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {stats.map((s, i) => (
            <div key={i} className="card-light p-6">
              <p className="mono-label">{s.label}</p>
              <p className="text-ink text-[28px] font-medium mt-1">{s.value}</p>
            </div>
          ))}
        </div>

        <div className="card-light p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-ink text-[16px] font-medium">Pages</h2>
            <button className="btn-primary text-[13px] py-2 px-4">+ New Page</button>
          </div>
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-canvas">
                <th className="text-left py-3 mono-label">Page</th>
                <th className="text-left py-3 mono-label">Status</th>
                <th className="text-left py-3 mono-label">Views</th>
                <th className="text-left py-3 mono-label">Last Edit</th>
                <th className="text-left py-3 mono-label">Actions</th>
              </tr>
            </thead>
            <tbody>
              {pages.map((page, i) => (
                <tr key={i} className="border-b border-canvas">
                  <td className="py-3 text-ink font-medium flex items-center gap-2">
                    <FileText size={14} className="text-ash" /> {page.title}
                  </td>
                  <td className="py-3">
                    <span className={`inline-flex items-center gap-1.5 text-xs ${page.status === 'published' ? 'text-ink' : 'text-fog'}`}>
                      <span className={`w-2 h-2 rounded-full ${page.status === 'published' ? 'bg-accent' : 'bg-alert'}`} />
                      {page.status}
                    </span>
                  </td>
                  <td className="py-3 text-ash">{page.views}</td>
                  <td className="py-3 text-fog">{page.lastEdit}</td>
                  <td className="py-3 flex items-center gap-2">
                    <Eye size={14} className="text-ash cursor-pointer hover:text-ink" />
                    <Edit3 size={14} className="text-ash cursor-pointer hover:text-ink" />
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

'use client';

import { motion } from 'framer-motion';
import { Plus, Edit3, Eye, Trash2, Image, FileText, Globe } from 'lucide-react';
import AdminShell from '@/components/AdminShell';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

const pages = [
  { title: 'Homepage', slug: '/', status: 'Published', updated: 'Nov 15, 2024', views: '12,450' },
  { title: 'About Us', slug: '/about', status: 'Published', updated: 'Nov 12, 2024', views: '3,200' },
  { title: 'Models', slug: '/models', status: 'Published', updated: 'Nov 14, 2024', views: '8,900' },
  { title: 'Process', slug: '/process', status: 'Published', updated: 'Nov 10, 2024', views: '4,100' },
  { title: 'Sustainability', slug: '/sustainability', status: 'Draft', updated: 'Nov 8, 2024', views: '1,800' },
  { title: 'Gallery', slug: '/gallery', status: 'Published', updated: 'Nov 13, 2024', views: '6,300' },
  { title: 'Blog', slug: '/blog', status: 'Published', updated: 'Nov 15, 2024', views: '5,600' },
];

const mediaStats = [
  { icon: Image, label: 'Images', value: '248' },
  { icon: FileText, label: 'Documents', value: '32' },
  { icon: Globe, label: 'Pages', value: '14' },
];

export default function CMSPage() {
  return (
    <AdminShell>
      <div className="space-y-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-serif text-white">Content Management</h1>
            <p className="text-white/50 text-sm mt-1">Manage your website pages and content.</p>
          </div>
          <button className="px-5 py-2.5 bg-gold text-midnight text-sm font-medium rounded-full hover:bg-gold-light transition-all flex items-center gap-2">
            <Plus className="w-4 h-4" /> New Page
          </button>
        </div>

        {/* Media Stats */}
        <div className="grid grid-cols-3 gap-6">
          {mediaStats.map((stat) => (
            <motion.div
              key={stat.label}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="bg-surface border border-surface-border rounded-xl p-5 flex items-center gap-4"
            >
              <div className="w-10 h-10 rounded-lg bg-gold/10 flex items-center justify-center">
                <stat.icon className="w-5 h-5 text-gold" />
              </div>
              <div>
                <div className="text-lg font-serif text-white">{stat.value}</div>
                <div className="text-xs text-white/50">{stat.label}</div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Pages Table */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          transition={{ duration: 0.5 }}
          className="bg-surface border border-surface-border rounded-xl p-6"
        >
          <h2 className="text-lg font-serif text-white mb-4">All Pages</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-surface-border">
                  <th className="text-left py-3 text-white/40 font-normal">Title</th>
                  <th className="text-left py-3 text-white/40 font-normal">Slug</th>
                  <th className="text-left py-3 text-white/40 font-normal">Status</th>
                  <th className="text-left py-3 text-white/40 font-normal">Updated</th>
                  <th className="text-left py-3 text-white/40 font-normal">Views</th>
                  <th className="text-right py-3 text-white/40 font-normal">Actions</th>
                </tr>
              </thead>
              <tbody>
                {pages.map((page) => (
                  <tr key={page.slug} className="border-b border-surface-border/50">
                    <td className="py-3 text-white font-medium">{page.title}</td>
                    <td className="py-3 text-white/50 font-mono text-xs">{page.slug}</td>
                    <td className="py-3">
                      <span className={`px-2 py-1 text-xs rounded-full border ${
                        page.status === 'Published'
                          ? 'bg-green-500/10 text-green-400 border-green-500/20'
                          : 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20'
                      }`}>
                        {page.status}
                      </span>
                    </td>
                    <td className="py-3 text-white/50">{page.updated}</td>
                    <td className="py-3 text-white/50">{page.views}</td>
                    <td className="py-3">
                      <div className="flex items-center justify-end gap-2">
                        <button className="p-2 text-white/40 hover:text-gold transition-colors"><Edit3 className="w-4 h-4" /></button>
                        <button className="p-2 text-white/40 hover:text-gold transition-colors"><Eye className="w-4 h-4" /></button>
                        <button className="p-2 text-white/40 hover:text-red-400 transition-colors"><Trash2 className="w-4 h-4" /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </AdminShell>
  );
}

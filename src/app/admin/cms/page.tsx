'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import AdminLayout from '@/components/layout/AdminLayout';
import { Plus, Edit3, Trash2, Eye, MoreVertical, Search, FileText, Globe, CheckCircle } from 'lucide-react';

const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } };

const pages = [
  { id: 1, title: 'Home Page', slug: '/', status: 'Published', lastModified: '2024-12-15', author: 'Yusuf', views: 12450 },
  { id: 2, title: 'About Us', slug: '/about', status: 'Published', lastModified: '2024-12-10', author: 'Yusuf', views: 3200 },
  { id: 3, title: 'Models Catalog', slug: '/models', status: 'Published', lastModified: '2024-12-14', author: 'Admin', views: 8900 },
  { id: 4, title: 'Process', slug: '/process', status: 'Published', lastModified: '2024-12-08', author: 'Admin', views: 2100 },
  { id: 5, title: 'Sustainability', slug: '/sustainability', status: 'Draft', lastModified: '2024-12-12', author: 'Admin', views: 0 },
  { id: 6, title: 'Gallery', slug: '/gallery', status: 'Published', lastModified: '2024-12-11', author: 'Yusuf', views: 5600 },
  { id: 7, title: 'Blog Landing', slug: '/blog', status: 'Published', lastModified: '2024-12-09', author: 'Admin', views: 4300 },
  { id: 8, title: 'Contact', slug: '/contact', status: 'Published', lastModified: '2024-12-07', author: 'Admin', views: 1800 },
];

export default function CMSPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  const filtered = pages.filter((page) => {
    const matchesSearch = page.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = filterStatus === 'all' || page.status.toLowerCase() === filterStatus;
    return matchesSearch && matchesStatus;
  });

  return (
    <AdminLayout>
      <div className="space-y-8">
        {/* Header */}
        <motion.div
          className="flex items-center justify-between"
          initial="hidden"
          animate="visible"
          variants={fadeUp}
        >
          <div>
            <h1 className="text-2xl font-display text-white">CMS Pages</h1>
            <p className="text-white/50 mt-1">Manage website content and pages</p>
          </div>
          <button className="luxury-button text-sm !px-5 !py-3">
            <Plus className="w-4 h-4" /> New Page
          </button>
        </motion.div>

        {/* Filters */}
        <motion.div
          className="flex flex-col md:flex-row gap-4"
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          transition={{ delay: 0.1 }}
        >
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
            <input
              type="text"
              placeholder="Search pages..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="luxury-input !pl-11 !py-3 text-sm"
            />
          </div>
          <div className="flex gap-2">
            {['all', 'published', 'draft'].map((status) => (
              <button
                key={status}
                onClick={() => setFilterStatus(status)}
                className={`px-4 py-2 rounded-lg text-sm capitalize transition-all ${
                  filterStatus === status
                    ? 'bg-luxury-gold text-white'
                    : 'bg-white/5 border border-white/10 text-white/60 hover:border-white/30'
                }`}
              >
                {status}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Pages Table */}
        <motion.div
          className="luxury-card !p-0 overflow-hidden"
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          transition={{ delay: 0.2 }}
        >
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/5 bg-white/[0.02]">
                  <th className="text-left text-xs text-white/40 font-medium py-4 px-6">Page</th>
                  <th className="text-left text-xs text-white/40 font-medium py-4 px-6">Status</th>
                  <th className="text-left text-xs text-white/40 font-medium py-4 px-6">Author</th>
                  <th className="text-left text-xs text-white/40 font-medium py-4 px-6">Views</th>
                  <th className="text-left text-xs text-white/40 font-medium py-4 px-6">Modified</th>
                  <th className="text-left text-xs text-white/40 font-medium py-4 px-6">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((page) => (
                  <tr key={page.id} className="border-b border-white/5 last:border-0 hover:bg-white/[0.02] transition-colors">
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-luxury-gold/10 rounded-lg flex items-center justify-center">
                          <FileText className="w-4 h-4 text-luxury-gold" />
                        </div>
                        <div>
                          <p className="text-sm text-white font-medium">{page.title}</p>
                          <p className="text-xs text-white/40">{page.slug}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs ${
                        page.status === 'Published'
                          ? 'bg-green-500/10 text-green-400'
                          : 'bg-yellow-500/10 text-yellow-400'
                      }`}>
                        {page.status === 'Published' ? <Globe className="w-3 h-3" /> : <CheckCircle className="w-3 h-3" />}
                        {page.status}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-sm text-white/60">{page.author}</td>
                    <td className="py-4 px-6 text-sm text-white/60">{page.views.toLocaleString()}</td>
                    <td className="py-4 px-6 text-sm text-white/50">{page.lastModified}</td>
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-2">
                        <button className="p-2 rounded-lg hover:bg-white/5 text-white/40 hover:text-white transition-colors">
                          <Eye className="w-4 h-4" />
                        </button>
                        <button className="p-2 rounded-lg hover:bg-white/5 text-white/40 hover:text-white transition-colors">
                          <Edit3 className="w-4 h-4" />
                        </button>
                        <button className="p-2 rounded-lg hover:bg-white/5 text-white/40 hover:text-red-400 transition-colors">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </AdminLayout>
  );
}

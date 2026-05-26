'use client';

import { motion } from 'framer-motion';
import AdminLayout from '@/components/layout/AdminLayout';
import { FileText, Image, Video, Globe, Edit3, Plus, Eye, Trash2 } from 'lucide-react';

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const stagger = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const pages = [
  { name: 'Home Page', status: 'published', lastEdit: '2 hours ago', sections: 8 },
  { name: 'About Page', status: 'published', lastEdit: '1 day ago', sections: 5 },
  { name: 'Models - Aurora', status: 'published', lastEdit: '3 days ago', sections: 6 },
  { name: 'Models - Zenith', status: 'draft', lastEdit: '5 days ago', sections: 6 },
  { name: 'Process Page', status: 'published', lastEdit: '1 week ago', sections: 4 },
  { name: 'Contact Page', status: 'published', lastEdit: '2 weeks ago', sections: 3 },
  { name: 'Blog - Future of Housing', status: 'published', lastEdit: '3 days ago', sections: 1 },
  { name: 'Landing - Summer Offer', status: 'draft', lastEdit: '1 day ago', sections: 5 },
];

const mediaStats = [
  { label: 'Total Images', value: '1,248', icon: Image },
  { label: 'Videos', value: '34', icon: Video },
  { label: 'Documents', value: '89', icon: FileText },
  { label: 'Pages', value: '24', icon: Globe },
];

export default function CMSPage() {
  return (
    <AdminLayout>
      <motion.div initial="hidden" animate="visible" variants={stagger}>
        <motion.div variants={fadeUp} className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-display text-white mb-2">Content Management</h1>
            <p className="text-white/50">Manage all website content without touching code.</p>
          </div>
          <button className="luxury-button flex items-center gap-2 text-sm">
            <Plus className="w-4 h-4" />
            New Page
          </button>
        </motion.div>

        {/* Media Stats */}
        <motion.div variants={fadeUp} className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {mediaStats.map((stat) => (
            <div key={stat.label} className="luxury-card flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-luxury-gold/10 flex items-center justify-center">
                <stat.icon className="w-5 h-5 text-luxury-gold" />
              </div>
              <div>
                <div className="text-xl font-bold text-white">{stat.value}</div>
                <div className="text-white/40 text-sm">{stat.label}</div>
              </div>
            </div>
          ))}
        </motion.div>

        {/* Pages List */}
        <motion.div variants={fadeUp} className="luxury-card">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-white">All Pages</h3>
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Search pages..."
                className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white text-sm placeholder:text-white/30 focus:outline-none focus:border-luxury-gold/30 w-48"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/5">
                  <th className="text-left py-3 text-white/40 text-xs uppercase tracking-wider">Page</th>
                  <th className="text-left py-3 text-white/40 text-xs uppercase tracking-wider">Status</th>
                  <th className="text-left py-3 text-white/40 text-xs uppercase tracking-wider">Sections</th>
                  <th className="text-left py-3 text-white/40 text-xs uppercase tracking-wider">Last Edit</th>
                  <th className="text-left py-3 text-white/40 text-xs uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody>
                {pages.map((page) => (
                  <tr key={page.name} className="border-b border-white/5 last:border-0 hover:bg-white/5">
                    <td className="py-4">
                      <div className="flex items-center gap-3">
                        <FileText className="w-4 h-4 text-white/30" />
                        <span className="text-white text-sm">{page.name}</span>
                      </div>
                    </td>
                    <td className="py-4">
                      <span className={`px-2 py-1 rounded-full text-xs ${
                        page.status === 'published' 
                          ? 'bg-emerald-500/10 text-emerald-400' 
                          : 'bg-yellow-500/10 text-yellow-400'
                      }`}>
                        {page.status}
                      </span>
                    </td>
                    <td className="py-4 text-white/60 text-sm">{page.sections}</td>
                    <td className="py-4 text-white/40 text-sm">{page.lastEdit}</td>
                    <td className="py-4">
                      <div className="flex items-center gap-2">
                        <button className="p-1.5 hover:bg-white/10 rounded transition-colors">
                          <Edit3 className="w-3.5 h-3.5 text-white/40 hover:text-white" />
                        </button>
                        <button className="p-1.5 hover:bg-white/10 rounded transition-colors">
                          <Eye className="w-3.5 h-3.5 text-white/40 hover:text-white" />
                        </button>
                        <button className="p-1.5 hover:bg-red-500/10 rounded transition-colors">
                          <Trash2 className="w-3.5 h-3.5 text-white/40 hover:text-red-400" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* Quick CMS Actions */}
        <motion.div variants={fadeUp} className="mt-8 grid md:grid-cols-3 gap-6">
          <div className="luxury-card text-center cursor-pointer hover:border-luxury-gold/50 transition-all">
            <Edit3 className="w-8 h-8 text-luxury-gold mx-auto mb-3" />
            <h4 className="text-white font-medium mb-1">Edit Homepage</h4>
            <p className="text-white/40 text-sm">Modify hero, sections, CTAs</p>
          </div>
          <div className="luxury-card text-center cursor-pointer hover:border-luxury-gold/50 transition-all">
            <Image className="w-8 h-8 text-luxury-gold mx-auto mb-3" />
            <h4 className="text-white font-medium mb-1">Media Library</h4>
            <p className="text-white/40 text-sm">Upload & manage media</p>
          </div>
          <div className="luxury-card text-center cursor-pointer hover:border-luxury-gold/50 transition-all">
            <Globe className="w-8 h-8 text-luxury-gold mx-auto mb-3" />
            <h4 className="text-white font-medium mb-1">Create Landing Page</h4>
            <p className="text-white/40 text-sm">Build new marketing pages</p>
          </div>
        </motion.div>
      </motion.div>
    </AdminLayout>
  );
}

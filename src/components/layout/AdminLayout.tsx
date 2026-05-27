'use client';

import AdminSidebar from '@/components/layout/AdminSidebar';
import { Search, Bell } from 'lucide-react';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[#0A0A0F]">
      <AdminSidebar />
      <div className="ml-64">
        {/* Top Bar */}
        <header className="h-16 border-b border-white/5 bg-[#111118]/80 backdrop-blur-xl flex items-center justify-between px-8 sticky top-0 z-40">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
            <input
              type="text"
              placeholder="Search..."
              className="pl-10 pr-4 py-2 bg-white/5 border border-white/10 rounded-lg text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-[#C9A96E]/50 w-64"
            />
          </div>
          <div className="flex items-center gap-4">
            <button className="relative p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors">
              <Bell className="w-5 h-5 text-white/60" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-[#C9A96E] rounded-full"></span>
            </button>
            <div className="flex items-center gap-3 pl-4 border-l border-white/10">
              <div className="w-8 h-8 rounded-full bg-[#C9A96E]/20 flex items-center justify-center text-[#C9A96E] text-sm font-bold">
                Y
              </div>
              <div>
                <p className="text-sm text-white">Yusuf</p>
                <p className="text-xs text-white/40">Super Admin</p>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="p-8">{children}</main>
      </div>
    </div>
  );
}

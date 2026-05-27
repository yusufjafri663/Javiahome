'use client';

import { ReactNode } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard, FileText, Users, PieChart, Search as SearchIcon,
  Globe, Briefcase, Building2, Factory, Palette, DollarSign,
  Bell, LogOut, Settings
} from 'lucide-react';

const navItems = [
  { name: 'Dashboard', href: '/admin/dashboard', icon: LayoutDashboard },
  { name: 'CMS', href: '/admin/cms', icon: FileText },
  { name: 'Leads', href: '/admin/leads', icon: Users },
  { name: 'Analytics', href: '/admin/analytics', icon: PieChart },
  { name: 'SEO', href: '/admin/seo', icon: Globe },
  { name: 'CRM', href: '/crm/dashboard', icon: Briefcase },
  { name: 'Client Portal', href: '/client/dashboard', icon: Building2 },
  { name: 'Vendor', href: '/vendor/dashboard', icon: Building2 },
  { name: 'Factory', href: '/factory/dashboard', icon: Factory },
  { name: 'Architect', href: '/architect/dashboard', icon: Palette },
  { name: 'Finance', href: '/finance/dashboard', icon: DollarSign },
];

export default function AdminShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="flex min-h-screen bg-midnight">
      {/* Sidebar */}
      <aside className="fixed left-0 top-0 bottom-0 w-[260px] bg-midnight-light border-r border-surface-border flex flex-col z-40">
        {/* Logo */}
        <div className="p-6 border-b border-surface-border">
          <Link href="/admin/dashboard" className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-gold to-gold-dark flex items-center justify-center">
              <span className="text-midnight font-serif font-bold text-sm">J</span>
            </div>
            <span className="text-xs tracking-[0.2em] uppercase text-white">JAVEA ADMIN</span>
          </Link>
        </div>

        {/* Nav */}
        <nav className="flex-1 py-4 px-3 overflow-y-auto">
          <div className="space-y-1">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm transition-all ${
                    isActive
                      ? 'bg-gold/10 text-gold border border-gold/20'
                      : 'text-white/60 hover:text-white hover:bg-surface'
                  }`}
                >
                  <item.icon className="w-4 h-4" />
                  {item.name}
                </Link>
              );
            })}
          </div>
        </nav>

        {/* Back to Site */}
        <div className="p-4 border-t border-surface-border">
          <Link
            href="/"
            className="flex items-center gap-3 px-4 py-2.5 text-sm text-white/50 hover:text-gold transition-colors"
          >
            <LogOut className="w-4 h-4" />
            Back to Site
          </Link>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 ml-[260px]">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 bg-midnight/90 backdrop-blur-xl border-b border-surface-border h-16 flex items-center justify-between px-8">
          <div className="relative">
            <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
            <input
              type="text"
              placeholder="Search..."
              className="pl-10 pr-4 py-2 bg-surface border border-surface-border rounded-lg text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-gold/50 w-64"
            />
          </div>
          <div className="flex items-center gap-4">
            <button className="relative text-white/50 hover:text-white transition-colors">
              <Bell className="w-5 h-5" />
              <span className="absolute -top-1 -right-1 w-3 h-3 bg-gold rounded-full" />
            </button>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-gold to-gold-dark flex items-center justify-center">
                <span className="text-midnight text-sm font-bold">Y</span>
              </div>
              <span className="text-sm text-white/80">Yusuf</span>
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="p-8">
          {children}
        </main>
      </div>
    </div>
  );
}

'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuthStore } from '@/store/authStore';
import {
  LayoutDashboard, Users, FileText, Settings, LogOut, Building2, Factory,
  Palette, PieChart, Briefcase, BookOpen, DollarSign, Package, MessageCircle,
  TrendingUp, Monitor, Globe
} from 'lucide-react';

const sidebarConfig: Record<string, { label: string; icon: any; href: string }[]> = {
  super_admin: [
    { label: 'Dashboard', icon: LayoutDashboard, href: '/admin/dashboard' },
    { label: 'CMS Pages', icon: FileText, href: '/admin/cms' },
    { label: 'Leads', icon: Users, href: '/admin/leads' },
    { label: 'Analytics', icon: PieChart, href: '/admin/analytics' },
    { label: 'SEO', icon: Globe, href: '/admin/seo' },
    { label: 'Settings', icon: Settings, href: '/admin/settings' },
  ],
  admin: [
    { label: 'Dashboard', icon: LayoutDashboard, href: '/admin/dashboard' },
    { label: 'CMS Pages', icon: FileText, href: '/admin/cms' },
    { label: 'Leads', icon: Users, href: '/admin/leads' },
    { label: 'Analytics', icon: PieChart, href: '/admin/analytics' },
  ],
  sales: [
    { label: 'CRM Dashboard', icon: LayoutDashboard, href: '/crm/dashboard' },
    { label: 'Leads', icon: Users, href: '/admin/leads' },
    { label: 'Pipeline', icon: TrendingUp, href: '/crm/dashboard' },
    { label: 'Messages', icon: MessageCircle, href: '/crm/dashboard' },
  ],
  client: [
    { label: 'My Dashboard', icon: LayoutDashboard, href: '/client/dashboard' },
    { label: 'My Projects', icon: Building2, href: '/client/dashboard' },
    { label: 'Documents', icon: FileText, href: '/client/dashboard' },
    { label: 'Messages', icon: MessageCircle, href: '/client/dashboard' },
  ],
  vendor: [
    { label: 'Dashboard', icon: LayoutDashboard, href: '/vendor/dashboard' },
    { label: 'Orders', icon: Package, href: '/vendor/dashboard' },
    { label: 'Invoices', icon: DollarSign, href: '/vendor/dashboard' },
    { label: 'Catalog', icon: BookOpen, href: '/vendor/dashboard' },
  ],
  architect: [
    { label: 'Dashboard', icon: LayoutDashboard, href: '/architect/dashboard' },
    { label: 'Projects', icon: Palette, href: '/architect/dashboard' },
    { label: 'Library', icon: BookOpen, href: '/architect/dashboard' },
    { label: 'Reviews', icon: Monitor, href: '/architect/dashboard' },
  ],
  factory_manager: [
    { label: 'Dashboard', icon: LayoutDashboard, href: '/factory/dashboard' },
    { label: 'Production', icon: Factory, href: '/factory/dashboard' },
    { label: 'Quality', icon: Briefcase, href: '/factory/dashboard' },
    { label: 'Dispatch', icon: Package, href: '/factory/dashboard' },
  ],
  finance: [
    { label: 'Dashboard', icon: LayoutDashboard, href: '/finance/dashboard' },
    { label: 'Revenue', icon: DollarSign, href: '/finance/dashboard' },
    { label: 'Reports', icon: PieChart, href: '/finance/dashboard' },
    { label: 'Invoices', icon: FileText, href: '/finance/dashboard' },
  ],
};

export default function AdminSidebar() {
  const pathname = usePathname();
  const { user, logout } = useAuthStore();
  const role = user?.role || 'client';
  const links = sidebarConfig[role] || sidebarConfig.client;

  return (
    <aside className="w-64 h-screen bg-dark-800 border-r border-white/5 flex flex-col fixed left-0 top-0">
      {/* Logo */}
      <div className="p-6 border-b border-white/5">
        <Link href="/" className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-luxury-gold to-luxury-bronze flex items-center justify-center">
            <span className="text-white font-display text-sm font-bold">J</span>
          </div>
          <span className="text-lg font-display text-white">
            Javea <span className="text-luxury-gold">Home</span>
          </span>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-6 px-3 space-y-1 overflow-y-auto">
        {links.map((link) => {
          const Icon = link.icon;
          const isActive = pathname === link.href;
          return (
            <Link
              key={link.label}
              href={link.href}
              className={isActive ? 'admin-sidebar-link-active' : 'admin-sidebar-link'}
            >
              <Icon className="w-5 h-5" />
              <span className="text-sm">{link.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* User & Logout */}
      <div className="p-4 border-t border-white/5">
        <div className="flex items-center gap-3 px-3 py-2 mb-2">
          <div className="w-8 h-8 rounded-full bg-luxury-gold/20 flex items-center justify-center text-luxury-gold text-sm font-bold">
            {user?.name?.charAt(0) || 'U'}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm text-white truncate">{user?.name || 'User'}</p>
            <p className="text-xs text-white/40 capitalize">{role.replace('_', ' ')}</p>
          </div>
        </div>
        <button
          onClick={logout}
          className="admin-sidebar-link w-full text-red-400 hover:text-red-300 hover:bg-red-500/10"
        >
          <LogOut className="w-5 h-5" />
          <span className="text-sm">Logout</span>
        </button>
      </div>
    </aside>
  );
}

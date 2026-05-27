'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Users, FileText, TrendingUp, Search, BookOpen, Package, Building2, DollarSign, Settings, LogOut, PieChart, Briefcase, Bell, Factory, Palette, MessageCircle } from 'lucide-react';

const navLinks = [
  { name: 'Dashboard', href: '/admin/dashboard', icon: LayoutDashboard },
  { name: 'CMS', href: '/admin/cms', icon: FileText },
  { name: 'Leads', href: '/admin/leads', icon: Users },
  { name: 'Analytics', href: '/admin/analytics', icon: PieChart },
  { name: 'SEO', href: '/admin/seo', icon: Search },
  { name: 'CRM', href: '/crm/dashboard', icon: TrendingUp },
  { name: 'Client Portal', href: '/client/dashboard', icon: Building2 },
  { name: 'Vendor Portal', href: '/vendor/dashboard', icon: Package },
  { name: 'Factory', href: '/factory/dashboard', icon: Factory },
  { name: 'Architect', href: '/architect/dashboard', icon: Palette },
  { name: 'Finance', href: '/finance/dashboard', icon: DollarSign },
];

export default function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 h-screen w-64 bg-[#111118] border-r border-white/5 flex flex-col z-50">
      {/* Logo */}
      <div className="p-6 border-b border-white/5">
        <Link href="/" className="flex items-center gap-3">
          <div className="w-9 h-9 bg-gradient-to-br from-[#C9A96E] to-[#B08D57] rounded-lg flex items-center justify-center">
            <span className="text-white font-bold">J</span>
          </div>
          <div>
            <h1 className="text-base font-semibold text-white">Javea Home</h1>
            <p className="text-[9px] text-[#C9A96E] tracking-[0.2em] uppercase">Admin Panel</p>
          </div>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-4 px-3">
        <div className="space-y-1">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                  isActive
                    ? 'bg-[#C9A96E]/10 text-[#C9A96E] border border-[#C9A96E]/20'
                    : 'text-white/60 hover:bg-white/5 hover:text-white'
                }`}
              >
                <link.icon className="w-4 h-4" />
                <span className="text-sm">{link.name}</span>
              </Link>
            );
          })}
        </div>
      </nav>

      {/* Bottom */}
      <div className="p-4 border-t border-white/5">
        <Link href="/" className="flex items-center gap-2 px-3 py-2 text-red-400 hover:bg-red-500/10 rounded-lg transition-colors text-sm">
          <LogOut className="w-4 h-4" />
          Back to Website
        </Link>
      </div>
    </aside>
  );
}

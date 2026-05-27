'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, FileText, Users, PieChart, Search, TrendingUp, Building2, Package, Factory, Palette, DollarSign, Bell, LogOut } from 'lucide-react';

const nav = [
  { name: 'Dashboard', href: '/admin/dashboard', icon: LayoutDashboard },
  { name: 'CMS', href: '/admin/cms', icon: FileText },
  { name: 'Leads', href: '/admin/leads', icon: Users },
  { name: 'Analytics', href: '/admin/analytics', icon: PieChart },
  { name: 'SEO', href: '/admin/seo', icon: Search },
  { name: 'CRM', href: '/crm/dashboard', icon: TrendingUp },
  { name: 'Clients', href: '/client/dashboard', icon: Building2 },
  { name: 'Vendors', href: '/vendor/dashboard', icon: Package },
  { name: 'Factory', href: '/factory/dashboard', icon: Factory },
  { name: 'Architect', href: '/architect/dashboard', icon: Palette },
  { name: 'Finance', href: '/finance/dashboard', icon: DollarSign },
];

export default function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  return (
    <div className="min-h-screen bg-[#080810] flex">
      <aside className="w-[260px] fixed left-0 top-0 h-screen bg-[#0d0d18] border-r border-white/5 flex flex-col">
        <div className="p-6">
          <Link href="/" className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#C9A96E] to-[#8B6D3F] flex items-center justify-center">
              <span className="text-white font-bold text-sm">J</span>
            </div>
            <div>
              <p className="text-white text-sm font-semibold">Javea Home</p>
              <p className="text-[#C9A96E] text-[10px] uppercase tracking-widest">Admin Panel</p>
            </div>
          </Link>
        </div>
        <nav className="flex-1 px-3 space-y-1 overflow-y-auto">
          {nav.map(item => {
            const active = pathname === item.href;
            return (
              <Link key={item.href} href={item.href} className={`flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm transition-all ${active ? 'bg-[#C9A96E]/10 text-[#C9A96E] font-medium' : 'text-white/50 hover:text-white hover:bg-white/5'}`}>
                <item.icon className="w-4 h-4" />
                {item.name}
              </Link>
            );
          })}
        </nav>
        <div className="p-4 border-t border-white/5">
          <Link href="/" className="flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm text-white/40 hover:text-white hover:bg-white/5 transition-all">
            <LogOut className="w-4 h-4" />
            Back to Website
          </Link>
        </div>
      </aside>
      <div className="ml-[260px] flex-1 flex flex-col">
        <header className="h-16 border-b border-white/5 bg-[#0d0d18]/80 backdrop-blur-xl flex items-center justify-between px-8 sticky top-0 z-40">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
            <input placeholder="Search..." className="pl-10 pr-4 py-2 bg-white/5 border border-white/8 rounded-lg text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-[#C9A96E]/50 w-64" />
          </div>
          <div className="flex items-center gap-4">
            <button className="relative p-2 rounded-lg bg-white/5 hover:bg-white/10">
              <Bell className="w-4 h-4 text-white/60" />
              <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-[#C9A96E] rounded-full"></span>
            </button>
            <div className="flex items-center gap-3 pl-4 border-l border-white/10">
              <div className="w-8 h-8 rounded-full bg-[#C9A96E]/20 flex items-center justify-center text-[#C9A96E] text-xs font-bold">Y</div>
              <div>
                <p className="text-sm text-white">Yusuf</p>
                <p className="text-[11px] text-white/40">Super Admin</p>
              </div>
            </div>
          </div>
        </header>
        <main className="flex-1 p-8">{children}</main>
      </div>
    </div>
  );
}

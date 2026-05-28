'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, FileText, Users, PieChart, Search as SearchIcon, Globe, UserPlus, Briefcase, Factory, Palette, DollarSign, Bell } from 'lucide-react';

const navItems = [
  { href: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/admin/cms', label: 'CMS', icon: FileText },
  { href: '/admin/leads', label: 'Leads', icon: UserPlus },
  { href: '/admin/analytics', label: 'Analytics', icon: PieChart },
  { href: '/admin/seo', label: 'SEO', icon: Globe },
  { href: '/crm/dashboard', label: 'CRM', icon: Users },
  { href: '/client/dashboard', label: 'Clients', icon: Briefcase },
  { href: '/vendor/dashboard', label: 'Vendors', icon: Briefcase },
  { href: '/factory/dashboard', label: 'Factory', icon: Factory },
  { href: '/architect/dashboard', label: 'Architect', icon: Palette },
  { href: '/finance/dashboard', label: 'Finance', icon: DollarSign },
];

export default function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="flex h-screen overflow-hidden">
      <aside className="w-[260px] bg-paper border-r border-canvas flex flex-col shrink-0">
        <div className="px-6 h-[72px] flex items-center">
          <Link href="/admin/dashboard" className="font-display text-[20px] uppercase tracking-wider text-ink">
            JAVEA HOME
          </Link>
        </div>
        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const active = pathname === item.href;
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-4 py-2.5 rounded-nav text-[14px] font-medium transition-colors ${active ? 'text-ink bg-mist' : 'text-ash hover:text-ink hover:bg-mist'}`}
              >
                <Icon size={18} />
                {item.label}
              </Link>
            );
          })}
        </nav>
      </aside>

      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="h-[72px] bg-paper border-b border-canvas px-6 flex items-center justify-between shrink-0">
          <div className="relative w-[280px]">
            <SearchIcon size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-fog" />
            <input type="text" placeholder="Search..." className="input-field pl-9 py-2.5 text-[13px]" />
          </div>
          <div className="flex items-center gap-4">
            <button className="relative text-ash hover:text-ink transition-colors">
              <Bell size={20} />
              <span className="absolute -top-1 -right-1 w-2 h-2 bg-accent rounded-full" />
            </button>
            <div className="w-9 h-9 rounded-full bg-ink text-paper flex items-center justify-center text-[14px] font-medium">
              Y
            </div>
          </div>
        </header>
        <main className="flex-1 bg-canvas overflow-y-auto p-6">
          {children}
        </main>
      </div>
    </div>
  );
}

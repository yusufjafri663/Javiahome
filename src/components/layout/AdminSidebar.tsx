'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, Users, FileText, TrendingUp, Search, 
  BookOpen, Package, Building2, DollarSign, Settings, 
  LogOut, Bell, MessageSquare, Megaphone, Globe,
  Briefcase, Factory, Palette, PieChart
} from 'lucide-react';
import { useAuthStore } from '@/store/authStore';
import { UserRole } from '@/types';

interface SidebarLink {
  name: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
}

const adminLinks: SidebarLink[] = [
  { name: 'Dashboard', href: '/admin/dashboard', icon: LayoutDashboard },
  { name: 'Users', href: '/admin/users', icon: Users },
  { name: 'CMS', href: '/admin/cms', icon: FileText },
  { name: 'Leads', href: '/admin/leads', icon: TrendingUp },
  { name: 'Analytics', href: '/admin/analytics', icon: PieChart },
  { name: 'SEO', href: '/admin/seo', icon: Search },
  { name: 'Blog', href: '/admin/blog', icon: BookOpen },
  { name: 'Inventory', href: '/admin/inventory', icon: Package },
  { name: 'Vendors', href: '/admin/vendors', icon: Building2 },
  { name: 'Finance', href: '/admin/finance', icon: DollarSign },
  { name: 'Settings', href: '/admin/settings', icon: Settings },
];

const crmLinks: SidebarLink[] = [
  { name: 'Dashboard', href: '/crm/dashboard', icon: LayoutDashboard },
  { name: 'Leads', href: '/crm/leads', icon: Users },
  { name: 'Pipeline', href: '/crm/pipeline', icon: TrendingUp },
  { name: 'Quotations', href: '/crm/quotations', icon: FileText },
  { name: 'Meetings', href: '/crm/meetings', icon: Briefcase },
  { name: 'Follow-ups', href: '/crm/followups', icon: Bell },
];

const clientLinks: SidebarLink[] = [
  { name: 'Dashboard', href: '/client/dashboard', icon: LayoutDashboard },
  { name: 'My Projects', href: '/client/projects', icon: Building2 },
  { name: 'Payments', href: '/client/payments', icon: DollarSign },
  { name: 'Documents', href: '/client/documents', icon: FileText },
  { name: 'Approvals', href: '/client/approvals', icon: Package },
  { name: 'Support', href: '/client/support', icon: MessageSquare },
  { name: 'Chat', href: '/client/chat', icon: MessageSquare },
];

const vendorLinks: SidebarLink[] = [
  { name: 'Dashboard', href: '/vendor/dashboard', icon: LayoutDashboard },
  { name: 'Orders', href: '/vendor/orders', icon: Package },
  { name: 'Invoices', href: '/vendor/invoices', icon: FileText },
  { name: 'Delivery', href: '/vendor/delivery', icon: Building2 },
  { name: 'Communication', href: '/vendor/communication', icon: MessageSquare },
];

const factoryLinks: SidebarLink[] = [
  { name: 'Dashboard', href: '/factory/dashboard', icon: LayoutDashboard },
  { name: 'Production', href: '/factory/production', icon: Factory },
  { name: 'Workers', href: '/factory/workers', icon: Users },
  { name: 'Quality', href: '/factory/quality', icon: Package },
  { name: 'Dispatch', href: '/factory/dispatch', icon: Building2 },
];

const architectLinks: SidebarLink[] = [
  { name: 'Dashboard', href: '/architect/dashboard', icon: LayoutDashboard },
  { name: 'Drawings', href: '/architect/drawings', icon: Palette },
  { name: 'Collaborate', href: '/architect/collaborate', icon: Users },
  { name: 'Materials', href: '/architect/materials', icon: Package },
];

const financeLinks: SidebarLink[] = [
  { name: 'Dashboard', href: '/finance/dashboard', icon: LayoutDashboard },
  { name: 'Revenue', href: '/finance/revenue', icon: TrendingUp },
  { name: 'Expenses', href: '/finance/expenses', icon: DollarSign },
  { name: 'Invoices', href: '/finance/invoices', icon: FileText },
  { name: 'Payroll', href: '/finance/payroll', icon: Users },
  { name: 'Payments', href: '/finance/payments', icon: DollarSign },
];

const getLinksByRole = (role: UserRole): SidebarLink[] => {
  switch (role) {
    case 'super_admin':
    case 'admin':
      return adminLinks;
    case 'sales':
      return crmLinks;
    case 'client':
      return clientLinks;
    case 'vendor':
      return vendorLinks;
    case 'factory_manager':
      return factoryLinks;
    case 'architect':
      return architectLinks;
    case 'finance':
      return financeLinks;
    default:
      return adminLinks;
  }
};

const getRoleTitle = (role: UserRole): string => {
  switch (role) {
    case 'super_admin': return 'Super Admin';
    case 'admin': return 'Admin';
    case 'sales': return 'Sales CRM';
    case 'client': return 'Client Portal';
    case 'vendor': return 'Vendor Portal';
    case 'factory_manager': return 'Factory Mgmt';
    case 'architect': return 'Architect';
    case 'finance': return 'Finance';
    default: return 'Dashboard';
  }
};

export default function AdminSidebar() {
  const pathname = usePathname();
  const { user, logout } = useAuthStore();
  const role = user?.role || 'super_admin';
  const links = getLinksByRole(role);

  return (
    <aside className="fixed left-0 top-0 h-screen w-64 bg-dark-800 border-r border-white/5 flex flex-col z-50">
      {/* Logo */}
      <div className="p-6 border-b border-white/5">
        <Link href="/" className="flex items-center gap-3">
          <div className="w-9 h-9 bg-gradient-to-br from-luxury-gold to-luxury-bronze rounded-lg flex items-center justify-center">
            <span className="text-white font-bold">J</span>
          </div>
          <div>
            <h1 className="text-base font-display font-semibold text-white">Javea Home</h1>
            <p className="text-[9px] text-luxury-gold tracking-[0.2em] uppercase">{getRoleTitle(role)}</p>
          </div>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-4 px-3">
        <div className="space-y-1">
          {links.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={isActive ? 'admin-sidebar-link-active' : 'admin-sidebar-link'}
              >
                <link.icon className="w-4 h-4" />
                <span className="text-sm">{link.name}</span>
              </Link>
            );
          })}
        </div>
      </nav>

      {/* User Section */}
      <div className="p-4 border-t border-white/5">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-8 h-8 rounded-full bg-luxury-gold/20 flex items-center justify-center">
            <span className="text-luxury-gold text-sm font-semibold">
              {user?.name?.charAt(0) || 'U'}
            </span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-white text-sm truncate">{user?.name || 'User'}</p>
            <p className="text-white/40 text-xs truncate">{user?.email || ''}</p>
          </div>
        </div>
        <button
          onClick={logout}
          className="flex items-center gap-2 w-full px-3 py-2 text-red-400 hover:bg-red-500/10 rounded-lg transition-colors text-sm"
        >
          <LogOut className="w-4 h-4" />
          Sign Out
        </button>
      </div>
    </aside>
  );
}

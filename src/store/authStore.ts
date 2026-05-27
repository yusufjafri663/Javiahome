import { create } from 'zustand';

type UserRole = 'super_admin' | 'admin' | 'sales' | 'client' | 'vendor' | 'architect' | 'factory_manager' | 'finance';

interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  isActive: boolean;
}

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
}

const demoUsers: Record<string, User> = {
  'admin@javeahome.com': { id: '1', email: 'admin@javeahome.com', name: 'Yusuf', role: 'super_admin', isActive: true },
  'sales@javeahome.com': { id: '2', email: 'sales@javeahome.com', name: 'Sales Manager', role: 'sales', isActive: true },
  'client@javeahome.com': { id: '3', email: 'client@javeahome.com', name: 'Client User', role: 'client', isActive: true },
  'vendor@javeahome.com': { id: '4', email: 'vendor@javeahome.com', name: 'Vendor Partner', role: 'vendor', isActive: true },
  'architect@javeahome.com': { id: '5', email: 'architect@javeahome.com', name: 'Lead Architect', role: 'architect', isActive: true },
  'factory@javeahome.com': { id: '6', email: 'factory@javeahome.com', name: 'Factory Manager', role: 'factory_manager', isActive: true },
  'finance@javeahome.com': { id: '7', email: 'finance@javeahome.com', name: 'Finance Head', role: 'finance', isActive: true },
};

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isAuthenticated: false,
  isLoading: false,
  login: async (email: string, password: string) => {
    set({ isLoading: true });
    await new Promise((r) => setTimeout(r, 800));
    const user = demoUsers[email];
    if (user && password === 'demo123') {
      set({ user, isAuthenticated: true, isLoading: false });
    } else {
      set({ isLoading: false });
      throw new Error('Invalid credentials');
    }
  },
  logout: () => set({ user: null, isAuthenticated: false }),
}));

export const getRoleDashboardPath = (role: UserRole): string => {
  const paths: Record<UserRole, string> = {
    super_admin: '/admin/dashboard', admin: '/admin/dashboard',
    sales: '/crm/dashboard', client: '/client/dashboard',
    vendor: '/vendor/dashboard', architect: '/architect/dashboard',
    factory_manager: '/factory/dashboard', finance: '/finance/dashboard',
  };
  return paths[role];
};

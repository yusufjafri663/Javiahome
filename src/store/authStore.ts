import { create } from 'zustand';
import { User, UserRole } from '@/types';

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  loginWithGoogle: () => Promise<void>;
  loginWithOTP: (phone: string, otp: string) => Promise<void>;
  logout: () => void;
  setUser: (user: User) => void;
}

// Demo users for different roles
const demoUsers: Record<string, User> = {
  'admin@javeahome.com': {
    id: '1',
    email: 'admin@javeahome.com',
    name: 'Yusuf',
    role: 'super_admin',
    isActive: true,
    createdAt: '2024-01-01',
    avatar: '/images/team/yusuf.jpg',
  },
  'sales@javeahome.com': {
    id: '2',
    email: 'sales@javeahome.com',
    name: 'Sales Manager',
    role: 'sales',
    isActive: true,
    createdAt: '2024-01-15',
  },
  'client@javeahome.com': {
    id: '3',
    email: 'client@javeahome.com',
    name: 'Client User',
    role: 'client',
    isActive: true,
    createdAt: '2024-02-01',
  },
  'vendor@javeahome.com': {
    id: '4',
    email: 'vendor@javeahome.com',
    name: 'Vendor Partner',
    role: 'vendor',
    isActive: true,
    createdAt: '2024-02-15',
  },
  'architect@javeahome.com': {
    id: '5',
    email: 'architect@javeahome.com',
    name: 'Lead Architect',
    role: 'architect',
    isActive: true,
    createdAt: '2024-01-20',
  },
  'factory@javeahome.com': {
    id: '6',
    email: 'factory@javeahome.com',
    name: 'Factory Manager',
    role: 'factory_manager',
    isActive: true,
    createdAt: '2024-01-25',
  },
  'finance@javeahome.com': {
    id: '7',
    email: 'finance@javeahome.com',
    name: 'Finance Head',
    role: 'finance',
    isActive: true,
    createdAt: '2024-02-01',
  },
};

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isAuthenticated: false,
  isLoading: false,

  login: async (email: string, password: string) => {
    set({ isLoading: true });
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));
    
    const user = demoUsers[email];
    if (user && password === 'demo123') {
      set({ user, isAuthenticated: true, isLoading: false });
    } else {
      set({ isLoading: false });
      throw new Error('Invalid credentials');
    }
  },

  loginWithGoogle: async () => {
    set({ isLoading: true });
    await new Promise((resolve) => setTimeout(resolve, 1500));
    set({ 
      user: demoUsers['admin@javeahome.com'], 
      isAuthenticated: true, 
      isLoading: false 
    });
  },

  loginWithOTP: async (phone: string, otp: string) => {
    set({ isLoading: true });
    await new Promise((resolve) => setTimeout(resolve, 1000));
    if (otp === '123456') {
      set({ 
        user: demoUsers['client@javeahome.com'], 
        isAuthenticated: true, 
        isLoading: false 
      });
    } else {
      set({ isLoading: false });
      throw new Error('Invalid OTP');
    }
  },

  logout: () => {
    set({ user: null, isAuthenticated: false });
  },

  setUser: (user: User) => {
    set({ user, isAuthenticated: true });
  },
}));

export const getRoleDashboardPath = (role: UserRole): string => {
  const paths: Record<UserRole, string> = {
    super_admin: '/admin/dashboard',
    admin: '/admin/dashboard',
    sales: '/crm/dashboard',
    client: '/client/dashboard',
    vendor: '/vendor/dashboard',
    architect: '/architect/dashboard',
    factory_manager: '/factory/dashboard',
    finance: '/finance/dashboard',
  };
  return paths[role];
};

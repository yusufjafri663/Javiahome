'use client';
import { motion } from 'framer-motion';
import { Lock, Mail, Eye } from 'lucide-react';
import Link from 'next/link';

const demos = [
  { role: 'Super Admin', email: 'admin@javeahome.com', pass: 'admin123' },
  { role: 'CRM Manager', email: 'crm@javeahome.com', pass: 'crm123' },
  { role: 'Client Portal', email: 'client@javeahome.com', pass: 'client123' },
  { role: 'Vendor Portal', email: 'vendor@javeahome.com', pass: 'vendor123' },
];

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-[#080810] text-white flex">
      {/* Left Panel */}
      <div className="hidden lg:flex lg:w-1/2 bg-[#0d0d18] flex-col justify-center px-16 border-r border-white/5">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <Link href="/" className="flex items-center gap-3 mb-12">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#C9A96E] to-[#8B6D3F] flex items-center justify-center">
              <span className="text-white font-bold text-lg">J</span>
            </div>
            <span className="text-white font-semibold tracking-wider text-sm uppercase">Javea Home</span>
          </Link>
          <h2 className="font-serif text-3xl mb-4">Welcome Back</h2>
          <p className="text-white/50 mb-10">Access your dashboard to manage projects, leads, and operations.</p>

          <div className="space-y-3">
            <p className="text-white/40 text-xs uppercase tracking-wider mb-2">Demo Credentials</p>
            {demos.map(d => (
              <div key={d.role} className="glass rounded-xl p-4">
                <p className="text-white text-sm font-medium">{d.role}</p>
                <p className="text-white/40 text-xs mt-1">{d.email} / {d.pass}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Right Panel */}
      <div className="flex-1 flex items-center justify-center px-6">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="w-full max-w-md">
          <div className="lg:hidden mb-8">
            <Link href="/" className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#C9A96E] to-[#8B6D3F] flex items-center justify-center">
                <span className="text-white font-bold text-lg">J</span>
              </div>
              <span className="text-white font-semibold tracking-wider text-sm uppercase">Javea Home</span>
            </Link>
          </div>

          <h1 className="font-serif text-3xl mb-2">Sign In</h1>
          <p className="text-white/50 mb-8">Enter your credentials to access the portal</p>

          <div className="space-y-4">
            <div>
              <label className="text-white/40 text-sm block mb-1.5">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                <input type="email" className="input-dark w-full pl-10" placeholder="you@email.com" />
              </div>
            </div>
            <div>
              <label className="text-white/40 text-sm block mb-1.5">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                <input type="password" className="input-dark w-full pl-10 pr-10" placeholder="••••••••" />
                <Eye className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30 cursor-pointer" />
              </div>
            </div>
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="rounded border-white/20 bg-white/5" />
                <span className="text-white/50 text-sm">Remember me</span>
              </label>
              <span className="text-[#C9A96E] text-sm cursor-pointer hover:underline">Forgot password?</span>
            </div>
            <Link href="/admin/dashboard" className="btn-gold w-full justify-center mt-2">Sign In</Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

'use client';
import { motion } from 'framer-motion';
import { ArrowRight, Lock } from 'lucide-react';
import Link from 'next/link';

export default function LoginPage() {
  return (
    <div className="min-h-screen flex">
      {/* Left Panel */}
      <div className="hidden md:flex w-1/2 bg-ink flex-col justify-center items-center p-16">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="max-w-md">
          <h1 className="display-text text-[64px] text-paper mb-6">JAVEA HOME</h1>
          <p className="text-fog text-[16px] leading-[1.6] mb-8">
            Enterprise management portal. Access dashboards, analytics, CRM, and project management tools.
          </p>
          <div className="bg-smoke rounded-btn p-6">
            <p className="mono-label text-fog mb-3">Demo Credentials</p>
            <p className="text-paper text-[14px]">Email: admin@javeahome.com</p>
            <p className="text-paper text-[14px]">Password: demo123</p>
          </div>
        </motion.div>
      </div>

      {/* Right Panel */}
      <div className="flex-1 flex flex-col justify-center items-center p-8 bg-canvas">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="w-full max-w-sm">
          <div className="md:hidden mb-8">
            <h2 className="display-text text-[32px] text-ink">JAVEA HOME</h2>
          </div>
          <div className="flex items-center gap-2 mb-8">
            <Lock size={20} className="text-ash" />
            <h2 className="text-ink text-[20px] font-medium">Sign In</h2>
          </div>
          <form className="space-y-4">
            <div>
              <label className="mono-label block mb-2">Email</label>
              <input type="email" placeholder="admin@javeahome.com" className="input-field" />
            </div>
            <div>
              <label className="mono-label block mb-2">Password</label>
              <input type="password" placeholder="••••••••" className="input-field" />
            </div>
            <Link href="/admin/dashboard" className="btn-primary w-full justify-center mt-6">
              Sign In <ArrowRight size={14} />
            </Link>
          </form>
          <p className="text-fog text-[13px] text-center mt-6">
            Protected area. Authorized personnel only.
          </p>
        </motion.div>
      </div>
    </div>
  );
}

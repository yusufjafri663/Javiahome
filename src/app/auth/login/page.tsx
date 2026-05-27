'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Lock, Mail, ArrowRight } from 'lucide-react';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

export default function LoginPage() {
  return (
    <main className="bg-midnight min-h-screen flex">
      {/* Left Panel - Branding */}
      <div className="hidden lg:flex flex-1 flex-col justify-between p-12 bg-gradient-to-br from-midnight via-midnight-light to-surface relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_rgba(201,169,110,0.08)_0%,_transparent_60%)]" />
        
        <div className="relative z-10">
          <Link href="/" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-gold to-gold-dark flex items-center justify-center">
              <span className="text-midnight font-serif font-bold text-lg">J</span>
            </div>
            <span className="text-sm tracking-[0.3em] uppercase text-white">JAVEA HOME</span>
          </Link>
        </div>

        <div className="relative z-10">
          <h1 className="text-4xl font-serif font-light leading-tight">
            Welcome to the
            <br />
            <span className="text-gold">Command Center</span>
          </h1>
          <p className="mt-4 text-white/50 max-w-sm">
            Manage your projects, track leads, and oversee operations from one powerful dashboard.
          </p>

          {/* Demo Credentials */}
          <div className="mt-8 p-5 bg-surface/50 border border-surface-border rounded-xl">
            <p className="text-xs text-gold uppercase tracking-wider mb-3">Demo Credentials</p>
            <div className="space-y-2 text-sm">
              <p className="text-white/70">Email: <span className="text-white">admin@javeahome.com</span></p>
              <p className="text-white/70">Password: <span className="text-white">demo123</span></p>
            </div>
          </div>
        </div>

        <div className="relative z-10 text-sm text-white/30">
          &copy; {new Date().getFullYear()} Javea Home. All rights reserved.
        </div>
      </div>

      {/* Right Panel - Login Form */}
      <div className="flex-1 flex items-center justify-center p-8">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          transition={{ duration: 0.6 }}
          className="w-full max-w-md"
        >
          <div className="lg:hidden flex items-center gap-3 mb-12">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-gold to-gold-dark flex items-center justify-center">
              <span className="text-midnight font-serif font-bold text-lg">J</span>
            </div>
            <span className="text-sm tracking-[0.3em] uppercase text-white">JAVEA HOME</span>
          </div>

          <h2 className="text-3xl font-serif text-white mb-2">Sign In</h2>
          <p className="text-white/50 mb-8">Enter your credentials to access the admin panel.</p>

          <form className="space-y-5">
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/30" />
              <input
                type="email"
                placeholder="Email Address"
                defaultValue="admin@javeahome.com"
                className="w-full pl-12 pr-5 py-4 bg-surface border border-surface-border rounded-xl text-white placeholder:text-white/40 focus:outline-none focus:border-gold/50 transition-colors"
              />
            </div>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/30" />
              <input
                type="password"
                placeholder="Password"
                defaultValue="demo123"
                className="w-full pl-12 pr-5 py-4 bg-surface border border-surface-border rounded-xl text-white placeholder:text-white/40 focus:outline-none focus:border-gold/50 transition-colors"
              />
            </div>

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 text-white/50">
                <input type="checkbox" className="rounded" defaultChecked />
                Remember me
              </label>
              <a href="#" className="text-gold hover:text-gold-light transition-colors">Forgot password?</a>
            </div>

            <Link
              href="/admin/dashboard"
              className="w-full block text-center px-8 py-4 bg-gold text-midnight font-medium rounded-full hover:bg-gold-light transition-all duration-300"
            >
              Sign In
            </Link>
          </form>

          <p className="mt-8 text-center text-sm text-white/40">
            Back to <Link href="/" className="text-gold hover:text-gold-light">website</Link>
          </p>
        </motion.div>
      </div>
    </main>
  );
}

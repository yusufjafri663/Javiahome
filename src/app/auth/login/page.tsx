'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { useAuthStore, getRoleDashboardPath } from '@/store/authStore';
import { Mail, Lock, ArrowRight, AlertCircle, Eye, EyeOff } from 'lucide-react';

const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } };

const demoCredentials = [
  { email: 'admin@javeahome.com', role: 'Super Admin' },
  { email: 'sales@javeahome.com', role: 'Sales Manager' },
  { email: 'client@javeahome.com', role: 'Client' },
  { email: 'vendor@javeahome.com', role: 'Vendor' },
  { email: 'architect@javeahome.com', role: 'Architect' },
  { email: 'factory@javeahome.com', role: 'Factory Manager' },
  { email: 'finance@javeahome.com', role: 'Finance' },
];

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loginMode, setLoginMode] = useState<'password' | 'otp'>('password');
  const [otpSent, setOtpSent] = useState(false);

  const { login, isLoading } = useAuthStore();
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    try {
      await login(email, password);
      const user = useAuthStore.getState().user;
      if (user) {
        router.push(getRoleDashboardPath(user.role));
      }
    } catch (err: any) {
      setError('Invalid credentials. Use demo123 as password.');
    }
  };

  const handleDemoLogin = async (demoEmail: string) => {
    setEmail(demoEmail);
    setPassword('demo123');
    try {
      await login(demoEmail, 'demo123');
      const user = useAuthStore.getState().user;
      if (user) {
        router.push(getRoleDashboardPath(user.role));
      }
    } catch (err: any) {
      setError('Login failed.');
    }
  };

  return (
    <main className="bg-dark-900 min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Login Form */}
        <motion.div
          className="luxury-card"
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          transition={{ duration: 0.6 }}
        >
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-luxury-gold to-luxury-bronze flex items-center justify-center">
              <span className="text-white font-display text-lg font-bold">J</span>
            </div>
            <span className="text-xl font-display text-white">
              Javea <span className="text-luxury-gold">Home</span>
            </span>
          </Link>

          <h1 className="text-2xl font-display text-white mb-2">Welcome Back</h1>
          <p className="text-white/60 mb-8">Sign in to access your dashboard</p>

          {/* Mode Toggle */}
          <div className="flex gap-2 mb-6">
            <button
              onClick={() => setLoginMode('password')}
              className={`px-4 py-2 rounded-lg text-sm transition-all ${
                loginMode === 'password' ? 'bg-luxury-gold text-white' : 'bg-white/5 text-white/60'
              }`}
            >
              Password
            </button>
            <button
              onClick={() => setLoginMode('otp')}
              className={`px-4 py-2 rounded-lg text-sm transition-all ${
                loginMode === 'otp' ? 'bg-luxury-gold text-white' : 'bg-white/5 text-white/60'
              }`}
            >
              OTP Login
            </button>
          </div>

          {error && (
            <div className="flex items-center gap-2 p-3 bg-red-500/10 border border-red-500/20 rounded-xl mb-4">
              <AlertCircle className="w-4 h-4 text-red-400" />
              <span className="text-sm text-red-400">{error}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
              <input
                type="email"
                placeholder="Email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="luxury-input !pl-12"
                required
              />
            </div>

            {loginMode === 'password' ? (
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="luxury-input !pl-12 !pr-12"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-white/40 hover:text-white"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            ) : (
              <div>
                {!otpSent ? (
                  <button
                    type="button"
                    onClick={() => setOtpSent(true)}
                    className="luxury-button-outline w-full justify-center"
                  >
                    Send OTP
                  </button>
                ) : (
                  <input
                    type="text"
                    placeholder="Enter 6-digit OTP"
                    className="luxury-input text-center text-lg tracking-widest"
                  />
                )}
              </div>
            )}

            <button
              type="submit"
              disabled={isLoading}
              className="luxury-button w-full justify-center"
            >
              {isLoading ? 'Signing in...' : 'Sign In'} <ArrowRight className="w-5 h-5" />
            </button>
          </form>

          <p className="text-center text-white/40 text-sm mt-6">
            <Link href="/" className="text-luxury-gold hover:underline">← Back to Website</Link>
          </p>
        </motion.div>

        {/* Demo Credentials */}
        <motion.div
          className="luxury-card"
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <h2 className="text-lg font-display text-white mb-2">Demo Credentials</h2>
          <p className="text-white/50 text-sm mb-6">Password for all: <code className="text-luxury-gold">demo123</code></p>

          <div className="space-y-3">
            {demoCredentials.map((cred) => (
              <button
                key={cred.email}
                onClick={() => handleDemoLogin(cred.email)}
                className="w-full flex items-center justify-between p-4 bg-white/5 border border-white/10 rounded-xl hover:border-luxury-gold/30 hover:bg-luxury-gold/5 transition-all group"
              >
                <div className="text-left">
                  <p className="text-sm text-white">{cred.email}</p>
                  <p className="text-xs text-white/40">{cred.role}</p>
                </div>
                <ArrowRight className="w-4 h-4 text-white/30 group-hover:text-luxury-gold transition-colors" />
              </button>
            ))}
          </div>
        </motion.div>
      </div>
    </main>
  );
}

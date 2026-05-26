'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Eye, EyeOff, Mail, Lock, Phone, ArrowRight, Globe } from 'lucide-react';
import { useAuthStore, getRoleDashboardPath } from '@/store/authStore';

export default function LoginPage() {
  const router = useRouter();
  const { login, loginWithGoogle, loginWithOTP, isLoading } = useAuthStore();
  const [loginMethod, setLoginMethod] = useState<'email' | 'otp'>('email');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [error, setError] = useState('');

  const handleEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    try {
      await login(email, password);
      const user = useAuthStore.getState().user;
      if (user) {
        router.push(getRoleDashboardPath(user.role));
      }
    } catch (err) {
      setError('Invalid credentials. Try: admin@javeahome.com / demo123');
    }
  };

  const handleGoogleLogin = async () => {
    try {
      await loginWithGoogle();
      const user = useAuthStore.getState().user;
      if (user) {
        router.push(getRoleDashboardPath(user.role));
      }
    } catch (err) {
      setError('Google login failed');
    }
  };

  const handleSendOTP = () => {
    if (phone.length >= 10) {
      setOtpSent(true);
    }
  };

  const handleOTPLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    try {
      await loginWithOTP(phone, otp);
      const user = useAuthStore.getState().user;
      if (user) {
        router.push(getRoleDashboardPath(user.role));
      }
    } catch (err) {
      setError('Invalid OTP. Try: 123456');
    }
  };

  return (
    <main className="min-h-screen bg-luxury-midnight flex">
      {/* Left Panel - Branding */}
      <div className="hidden lg:flex lg:w-1/2 relative bg-gradient-to-br from-dark-700 to-luxury-midnight items-center justify-center p-12">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-20 w-64 h-64 bg-luxury-gold/5 rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-luxury-gold/3 rounded-full blur-3xl" />
        </div>
        <div className="relative z-10 max-w-lg">
          <Link href="/" className="flex items-center gap-3 mb-12">
            <div className="w-12 h-12 bg-gradient-to-br from-luxury-gold to-luxury-bronze rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">J</span>
            </div>
            <div>
              <h1 className="text-2xl font-display font-semibold text-white">Javea Home</h1>
              <p className="text-xs text-luxury-gold tracking-[0.3em] uppercase">Modular Living</p>
            </div>
          </Link>
          <h2 className="text-4xl font-display text-white leading-tight mb-6">
            Welcome to Your
            <br />
            <span className="text-gradient">Command Center</span>
          </h2>
          <p className="text-white/50 leading-relaxed">
            Access your personalized dashboard to manage projects, track progress, 
            and collaborate with our team.
          </p>

          {/* Demo Credentials */}
          <div className="mt-12 p-6 bg-white/5 border border-white/10 rounded-2xl">
            <h4 className="text-white text-sm font-semibold mb-3">Demo Accounts (password: demo123)</h4>
            <div className="space-y-2 text-xs text-white/50">
              <p><span className="text-luxury-gold">Super Admin:</span> admin@javeahome.com</p>
              <p><span className="text-luxury-gold">Sales CRM:</span> sales@javeahome.com</p>
              <p><span className="text-luxury-gold">Client:</span> client@javeahome.com</p>
              <p><span className="text-luxury-gold">Vendor:</span> vendor@javeahome.com</p>
              <p><span className="text-luxury-gold">Architect:</span> architect@javeahome.com</p>
              <p><span className="text-luxury-gold">Factory:</span> factory@javeahome.com</p>
              <p><span className="text-luxury-gold">Finance:</span> finance@javeahome.com</p>
            </div>
          </div>
        </div>
      </div>

      {/* Right Panel - Login Form */}
      <div className="flex-1 flex items-center justify-center p-6 lg:p-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md"
        >
          {/* Mobile Logo */}
          <div className="lg:hidden mb-8 text-center">
            <Link href="/" className="inline-flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-luxury-gold to-luxury-bronze rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">J</span>
              </div>
              <span className="text-xl font-display text-white">Javea Home</span>
            </Link>
          </div>

          <h2 className="text-3xl font-display text-white mb-2">Sign In</h2>
          <p className="text-white/50 mb-8">Access your dashboard and manage your account.</p>

          {/* Login Method Toggle */}
          <div className="flex gap-2 mb-6">
            <button
              onClick={() => setLoginMethod('email')}
              className={`flex-1 py-3 rounded-xl text-sm font-medium transition-all ${
                loginMethod === 'email'
                  ? 'bg-luxury-gold text-white'
                  : 'bg-white/5 text-white/60 hover:bg-white/10'
              }`}
            >
              Email & Password
            </button>
            <button
              onClick={() => setLoginMethod('otp')}
              className={`flex-1 py-3 rounded-xl text-sm font-medium transition-all ${
                loginMethod === 'otp'
                  ? 'bg-luxury-gold text-white'
                  : 'bg-white/5 text-white/60 hover:bg-white/10'
              }`}
            >
              Phone OTP
            </button>
          </div>

          {error && (
            <div className="mb-4 p-3 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 text-sm">
              {error}
            </div>
          )}

          {loginMethod === 'email' ? (
            <form onSubmit={handleEmailLogin} className="space-y-4">
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                <input
                  type="email"
                  placeholder="Email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="luxury-input pl-11"
                  required
                />
              </div>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="luxury-input pl-11 pr-11"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/60"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>

              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2 text-white/50 text-sm">
                  <input type="checkbox" className="w-4 h-4 rounded accent-luxury-gold" />
                  Remember me
                </label>
                <Link href="/auth/forgot-password" className="text-luxury-gold text-sm hover:underline">
                  Forgot password?
                </Link>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="luxury-button w-full flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {isLoading ? (
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>
                    Sign In
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          ) : (
            <form onSubmit={handleOTPLogin} className="space-y-4">
              <div className="relative">
                <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                <input
                  type="tel"
                  placeholder="Phone number"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="luxury-input pl-11"
                  required
                />
              </div>

              {!otpSent ? (
                <button
                  type="button"
                  onClick={handleSendOTP}
                  className="luxury-button w-full"
                >
                  Send OTP
                </button>
              ) : (
                <>
                  <input
                    type="text"
                    placeholder="Enter 6-digit OTP"
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                    className="luxury-input text-center text-2xl tracking-[0.5em]"
                    maxLength={6}
                    required
                  />
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="luxury-button w-full flex items-center justify-center gap-2 disabled:opacity-50"
                  >
                    {isLoading ? (
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : (
                      <>Verify & Login</>
                    )}
                  </button>
                </>
              )}
            </form>
          )}

          {/* Divider */}
          <div className="flex items-center gap-4 my-6">
            <div className="flex-1 h-px bg-white/10" />
            <span className="text-white/30 text-sm">or</span>
            <div className="flex-1 h-px bg-white/10" />
          </div>

          {/* Social Login */}
          <button
            onClick={handleGoogleLogin}
            className="w-full py-3 bg-white/5 border border-white/10 rounded-xl text-white flex items-center justify-center gap-3 hover:bg-white/10 transition-colors"
          >
            <Globe className="w-5 h-5" />
            Continue with Google
          </button>

          {/* Sign Up Link */}
          <p className="text-center text-white/40 text-sm mt-6">
            Don&apos;t have an account?{' '}
            <Link href="/auth/register" className="text-luxury-gold hover:underline">
              Create Account
            </Link>
          </p>
        </motion.div>
      </div>
    </main>
  );
}

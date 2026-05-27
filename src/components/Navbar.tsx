'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X, ArrowRight } from 'lucide-react';

const links = [
  { name: 'Models', href: '/models' },
  { name: 'Process', href: '/process' },
  { name: 'About', href: '/about' },
  { name: 'Gallery', href: '/gallery' },
  { name: 'Blog', href: '/blog' },
  { name: 'Contact', href: '/contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'bg-[#080810]/90 backdrop-blur-xl border-b border-white/5 py-4' : 'py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#C9A96E] to-[#8B6D3F] flex items-center justify-center shadow-lg shadow-[#C9A96E]/20">
              <span className="text-white font-bold text-lg">J</span>
            </div>
            <span className="text-white font-semibold tracking-wider text-sm uppercase">Javea Home</span>
          </Link>

          <div className="hidden lg:flex items-center gap-8">
            {links.map(l => (
              <Link key={l.name} href={l.href} className="text-white/60 hover:text-white text-sm transition-colors">{l.name}</Link>
            ))}
          </div>

          <div className="hidden lg:flex items-center gap-4">
            <Link href="/auth/login" className="text-white/60 hover:text-white text-sm transition-colors">Login</Link>
            <Link href="/consultation" className="btn-gold text-sm !py-3 !px-6">
              Book Consultation <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <button onClick={() => setOpen(!open)} className="lg:hidden text-white p-2">
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="fixed inset-0 z-40 bg-[#080810] flex flex-col pt-24 px-8 lg:hidden">
          {links.map(l => (
            <Link key={l.name} href={l.href} onClick={() => setOpen(false)} className="text-white text-2xl py-4 border-b border-white/5">{l.name}</Link>
          ))}
          <Link href="/consultation" onClick={() => setOpen(false)} className="btn-gold mt-8 justify-center">Book Consultation</Link>
        </div>
      )}
    </>
  );
}

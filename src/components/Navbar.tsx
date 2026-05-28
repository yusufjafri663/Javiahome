'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const links = [
  { href: '/models', label: 'Models' },
  { href: '/process', label: 'Process' },
  { href: '/about', label: 'About' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-paper/80 backdrop-blur-md' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-6 h-[72px] flex items-center justify-between">
          <Link href="/" className="font-display text-[22px] uppercase tracking-wider text-ink">
            JAVEA HOME
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {links.map((link) => (
              <Link key={link.href} href={link.href} className="text-ash text-[14px] font-medium hover:text-ink transition-colors">
                {link.label}
              </Link>
            ))}
          </div>

          <div className="hidden md:block">
            <Link href="/consultation" className="btn-primary">
              Schedule a Demo <ArrowRight size={14} />
            </Link>
          </div>

          <button className="md:hidden text-ink" onClick={() => setMobileOpen(true)}>
            <Menu size={24} />
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-paper flex flex-col items-center justify-center gap-8"
          >
            <button className="absolute top-6 right-6 text-ink" onClick={() => setMobileOpen(false)}>
              <X size={28} />
            </button>
            {links.map((link) => (
              <Link key={link.href} href={link.href} onClick={() => setMobileOpen(false)} className="display-text text-[36px] text-ink">
                {link.label}
              </Link>
            ))}
            <Link href="/consultation" className="btn-primary mt-4" onClick={() => setMobileOpen(false)}>
              Schedule a Demo <ArrowRight size={14} />
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

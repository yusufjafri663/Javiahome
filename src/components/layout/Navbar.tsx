'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronDown, Phone, ArrowRight } from 'lucide-react';

const navLinks = [
  { 
    name: 'Models', 
    href: '/models',
    submenu: [
      { name: 'Studio Homes', href: '/models/studio-homes' },
      { name: 'Tiny Homes', href: '/models/tiny-homes' },
      { name: 'Luxury Villas', href: '/models/luxury-villas' },
      { name: 'Resort Cabins', href: '/models/resort-cabins' },
      { name: 'Farm Houses', href: '/models/farm-houses' },
      { name: 'Container Homes', href: '/models/container-homes' },
      { name: 'Office Pods', href: '/models/office-pods' },
      { name: 'Smart Homes', href: '/models/smart-homes' },
    ]
  },
  { name: 'Process', href: '/process' },
  { name: 'About', href: '/about' },
  { name: 'Gallery', href: '/gallery' },
  { name: 'Blog', href: '/blog' },
  { name: 'Contact', href: '/contact' },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [activeSubmenu, setActiveSubmenu] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? 'bg-luxury-midnight/95 backdrop-blur-xl border-b border-white/5 py-4'
            : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-luxury-gold to-luxury-bronze rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">J</span>
              </div>
              <div>
                <h1 className="text-xl font-display font-semibold text-white tracking-wide">
                  Javea Home
                </h1>
                <p className="text-[10px] text-luxury-gold tracking-[0.3em] uppercase">
                  Modular Living
                </p>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <div
                  key={link.name}
                  className="relative"
                  onMouseEnter={() => link.submenu && setActiveSubmenu(link.name)}
                  onMouseLeave={() => setActiveSubmenu(null)}
                >
                  <Link
                    href={link.href}
                    className="flex items-center gap-1 px-4 py-2 text-sm text-white/80 hover:text-white transition-colors rounded-lg hover:bg-white/5"
                  >
                    {link.name}
                    {link.submenu && <ChevronDown className="w-3 h-3" />}
                  </Link>

                  {/* Dropdown */}
                  <AnimatePresence>
                    {link.submenu && activeSubmenu === link.name && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        transition={{ duration: 0.2 }}
                        className="absolute top-full left-0 mt-2 w-56 bg-dark-700/95 backdrop-blur-xl border border-white/10 rounded-xl p-2 shadow-2xl"
                      >
                        {link.submenu.map((item) => (
                          <Link
                            key={item.name}
                            href={item.href}
                            className="block px-4 py-2.5 text-sm text-white/70 hover:text-white hover:bg-white/5 rounded-lg transition-colors"
                          >
                            {item.name}
                          </Link>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="hidden lg:flex items-center gap-4">
              <Link
                href="/auth/login"
                className="text-sm text-white/70 hover:text-white transition-colors"
              >
                Login
              </Link>
              <Link
                href="/consultation"
                className="flex items-center gap-2 px-6 py-2.5 bg-luxury-gold text-white text-sm font-medium rounded-full hover:bg-luxury-bronze transition-all hover:shadow-lg hover:shadow-luxury-gold/20"
              >
                Book Consultation
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileOpen(!isMobileOpen)}
              className="lg:hidden p-2 text-white"
            >
              {isMobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="fixed inset-0 z-40 bg-luxury-midnight lg:hidden"
          >
            <div className="flex flex-col h-full pt-24 px-6">
              <div className="flex-1 space-y-1">
                {navLinks.map((link) => (
                  <div key={link.name}>
                    <Link
                      href={link.href}
                      onClick={() => setIsMobileOpen(false)}
                      className="block px-4 py-4 text-lg text-white/80 hover:text-white border-b border-white/5"
                    >
                      {link.name}
                    </Link>
                    {link.submenu && (
                      <div className="pl-6 space-y-1">
                        {link.submenu.map((item) => (
                          <Link
                            key={item.name}
                            href={item.href}
                            onClick={() => setIsMobileOpen(false)}
                            className="block px-4 py-2 text-sm text-white/50 hover:text-white"
                          >
                            {item.name}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
              <div className="pb-8 space-y-4">
                <Link
                  href="/auth/login"
                  className="block w-full text-center py-3 border border-white/20 text-white rounded-full"
                >
                  Login
                </Link>
                <Link
                  href="/consultation"
                  className="block w-full text-center py-3 bg-luxury-gold text-white rounded-full font-medium"
                >
                  Book Consultation
                </Link>
                <a
                  href="tel:+919876543210"
                  className="flex items-center justify-center gap-2 text-luxury-gold"
                >
                  <Phone className="w-4 h-4" />
                  +91 98765 43210
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

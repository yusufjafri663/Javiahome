'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X, ChevronDown, Phone } from 'lucide-react';

const navLinks = [
  {
    label: 'Models',
    href: '/models',
    dropdown: [
      { label: 'All Models', href: '/models' },
      { label: 'Luxury Villas', href: '/models?category=luxury-villas' },
      { label: 'Smart Homes', href: '/models?category=smart-homes' },
      { label: 'Tiny Homes', href: '/models?category=tiny-homes' },
      { label: 'Resort Cabins', href: '/models?category=resort-cabins' },
      { label: 'Office Pods', href: '/models?category=office-pods' },
    ],
  },
  { label: 'Process', href: '/process' },
  { label: 'About', href: '/about' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-dark-900/95 backdrop-blur-xl border-b border-white/5 py-3'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-luxury-gold to-luxury-bronze flex items-center justify-center">
            <span className="text-white font-display text-lg font-bold">J</span>
          </div>
          <span className="text-xl font-display text-white">
            Javea <span className="text-luxury-gold">Home</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) =>
            link.dropdown ? (
              <div
                key={link.label}
                className="relative"
                onMouseEnter={() => setDropdownOpen(true)}
                onMouseLeave={() => setDropdownOpen(false)}
              >
                <button className="flex items-center gap-1 text-white/70 hover:text-white transition-colors text-sm font-medium">
                  {link.label}
                  <ChevronDown className="w-4 h-4" />
                </button>
                {dropdownOpen && (
                  <div className="absolute top-full left-0 mt-2 w-56 bg-dark-800 border border-white/10 rounded-xl overflow-hidden shadow-2xl">
                    {link.dropdown.map((item) => (
                      <Link
                        key={item.label}
                        href={item.href}
                        className="block px-4 py-3 text-sm text-white/70 hover:text-white hover:bg-white/5 transition-colors"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <Link
                key={link.label}
                href={link.href}
                className="text-white/70 hover:text-white transition-colors text-sm font-medium"
              >
                {link.label}
              </Link>
            )
          )}
        </div>

        {/* Right Side */}
        <div className="hidden lg:flex items-center gap-4">
          <Link href="/auth/login" className="text-white/70 hover:text-white text-sm transition-colors">
            Login
          </Link>
          <Link href="/consultation" className="luxury-button text-sm !px-6 !py-3">
            <Phone className="w-4 h-4" />
            Book Consultation
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button className="lg:hidden text-white" onClick={() => setMobileOpen(!mobileOpen)}>
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-dark-900/98 backdrop-blur-xl border-t border-white/5 mt-3">
          <div className="max-w-7xl mx-auto px-4 py-6 space-y-4">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="block text-white/70 hover:text-white py-2 text-lg"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-4 border-t border-white/10 space-y-3">
              <Link href="/auth/login" className="block text-white/70 hover:text-white py-2">
                Login
              </Link>
              <Link href="/consultation" className="luxury-button w-full justify-center text-sm">
                <Phone className="w-4 h-4" />
                Book Consultation
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}

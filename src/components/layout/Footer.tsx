'use client';

import Link from 'next/link';
import { useState } from 'react';
import { ArrowRight, Phone, Mail, MapPin, ExternalLink, Send } from 'lucide-react';

const footerLinks = {
  models: [
    { label: 'Luxury Villas', href: '/models?category=luxury-villas' },
    { label: 'Smart Homes', href: '/models?category=smart-homes' },
    { label: 'Tiny Homes', href: '/models?category=tiny-homes' },
    { label: 'Resort Cabins', href: '/models?category=resort-cabins' },
    { label: 'Office Pods', href: '/models?category=office-pods' },
    { label: 'Container Homes', href: '/models?category=container-homes' },
  ],
  company: [
    { label: 'About Us', href: '/about' },
    { label: 'Our Founder', href: '/founder' },
    { label: 'Process', href: '/process' },
    { label: 'Sustainability', href: '/sustainability' },
    { label: 'Gallery', href: '/gallery' },
    { label: 'Blog', href: '/blog' },
  ],
  support: [
    { label: 'FAQ', href: '/faq' },
    { label: 'Contact', href: '/contact' },
    { label: 'Book Consultation', href: '/consultation' },
    { label: 'Client Portal', href: '/auth/login' },
    { label: 'Vendor Portal', href: '/auth/login' },
  ],
  legal: [
    { label: 'Privacy Policy', href: '#' },
    { label: 'Terms of Service', href: '#' },
    { label: 'Warranty Policy', href: '#' },
    { label: 'Cookie Policy', href: '#' },
  ],
};

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <footer className="bg-dark-900 border-t border-white/5">
      {/* Newsletter Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-b border-white/5">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <h3 className="text-2xl font-display text-white mb-2">Stay Inspired</h3>
            <p className="text-white/60">Get exclusive updates on new models, design insights, and offers.</p>
          </div>
          {subscribed ? (
            <p className="text-luxury-gold font-medium">Thank you for subscribing!</p>
          ) : (
            <form onSubmit={handleSubscribe} className="flex gap-3 w-full md:w-auto">
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="luxury-input !rounded-full !py-3 min-w-[280px]"
                required
              />
              <button type="submit" className="luxury-button !rounded-full !px-6 !py-3">
                <Send className="w-4 h-4" />
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Links Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8">
          {/* Brand Column */}
          <div className="col-span-2 md:col-span-4 lg:col-span-1 mb-8 lg:mb-0">
            <Link href="/" className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-luxury-gold to-luxury-bronze flex items-center justify-center">
                <span className="text-white font-display text-lg font-bold">J</span>
              </div>
              <span className="text-xl font-display text-white">
                Javea <span className="text-luxury-gold">Home</span>
              </span>
            </Link>
            <p className="text-white/50 text-sm mb-6 leading-relaxed">
              Precision-engineered luxury modular homes. Delivered in weeks, not months.
            </p>
            <div className="space-y-3">
              <a href="tel:+919876543210" className="flex items-center gap-2 text-white/60 hover:text-luxury-gold text-sm transition-colors">
                <Phone className="w-4 h-4" /> +91 98765 43210
              </a>
              <a href="mailto:hello@javeahome.com" className="flex items-center gap-2 text-white/60 hover:text-luxury-gold text-sm transition-colors">
                <Mail className="w-4 h-4" /> hello@javeahome.com
              </a>
              <div className="flex items-center gap-2 text-white/60 text-sm">
                <MapPin className="w-4 h-4 flex-shrink-0" /> Bangalore, Karnataka, India
              </div>
            </div>
          </div>

          {/* Models Column */}
          <div>
            <h4 className="text-white font-medium mb-4 text-sm uppercase tracking-wider">Models</h4>
            <ul className="space-y-3">
              {footerLinks.models.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-white/50 hover:text-luxury-gold text-sm transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Column */}
          <div>
            <h4 className="text-white font-medium mb-4 text-sm uppercase tracking-wider">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-white/50 hover:text-luxury-gold text-sm transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Column */}
          <div>
            <h4 className="text-white font-medium mb-4 text-sm uppercase tracking-wider">Support</h4>
            <ul className="space-y-3">
              {footerLinks.support.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-white/50 hover:text-luxury-gold text-sm transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Column */}
          <div>
            <h4 className="text-white font-medium mb-4 text-sm uppercase tracking-wider">Legal</h4>
            <ul className="space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-white/50 hover:text-luxury-gold text-sm transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            {/* Social Links */}
            <div className="mt-6">
              <h4 className="text-white font-medium mb-3 text-sm uppercase tracking-wider">Follow Us</h4>
              <div className="flex gap-3">
                {['Facebook', 'Twitter', 'LinkedIn', 'YouTube'].map((social) => (
                  <a
                    key={social}
                    href="#"
                    className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/60 hover:border-luxury-gold/50 hover:text-luxury-gold transition-all"
                    title={social}
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/5 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/40 text-sm">
            © {new Date().getFullYear()} Javea Home. Founded by Yusuf. All rights reserved.
          </p>
          <div className="flex items-center gap-4 text-white/40 text-sm">
            <span>Built with precision</span>
            <ArrowRight className="w-4 h-4 text-luxury-gold" />
            <span>Delivered with pride</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

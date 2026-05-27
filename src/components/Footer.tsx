'use client';

import Link from 'next/link';
import { Send, ExternalLink, ArrowRight } from 'lucide-react';

const footerLinks = {
  Models: [
    { name: 'Aurora', href: '/models/luxury/aurora' },
    { name: 'Zenith', href: '/models/luxury/zenith' },
    { name: 'Nomad', href: '/models/compact/nomad' },
    { name: 'Horizon', href: '/models/family/horizon' },
    { name: 'All Models', href: '/models' },
  ],
  Company: [
    { name: 'About Us', href: '/about' },
    { name: 'Our Founder', href: '/founder' },
    { name: 'Sustainability', href: '/sustainability' },
    { name: 'Careers', href: '#' },
  ],
  Resources: [
    { name: 'Blog', href: '/blog' },
    { name: 'Gallery', href: '/gallery' },
    { name: 'FAQ', href: '/faq' },
    { name: 'Process', href: '/process' },
  ],
  Support: [
    { name: 'Contact', href: '/contact' },
    { name: 'Consultation', href: '/consultation' },
    { name: 'Client Portal', href: '/client/dashboard' },
    { name: 'Privacy Policy', href: '#' },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-midnight-light border-t border-surface-border/30">
      {/* Newsletter */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 border-b border-surface-border/30">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <h3 className="text-2xl font-serif text-white mb-2">Stay Inspired</h3>
            <p className="text-white/60">Get updates on new models and design innovations.</p>
          </div>
          <div className="flex gap-3 w-full md:w-auto">
            <input
              type="email"
              placeholder="Your email address"
              className="flex-1 md:w-80 px-5 py-3 bg-surface border border-surface-border rounded-full text-white placeholder:text-white/40 focus:outline-none focus:border-gold/50 transition-colors"
            />
            <button className="px-6 py-3 bg-gold text-midnight rounded-full font-medium hover:bg-gold-light transition-colors flex items-center gap-2">
              <Send className="w-4 h-4" />
              <span className="hidden sm:inline">Subscribe</span>
            </button>
          </div>
        </div>
      </div>

      {/* Links */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-16">
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-sm font-medium text-gold uppercase tracking-wider mb-6">{category}</h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-sm text-white/60 hover:text-white transition-colors duration-300"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-8 border-t border-surface-border/30">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-md bg-gradient-to-br from-gold to-gold-dark flex items-center justify-center">
              <span className="text-midnight font-serif font-bold text-sm">J</span>
            </div>
            <p className="text-sm text-white/50">
              &copy; {new Date().getFullYear()} Javea Home. Founded by Yusuf. All rights reserved.
            </p>
          </div>
          <div className="flex items-center gap-6">
            <a href="#" className="text-white/50 hover:text-gold transition-colors flex items-center gap-1 text-sm">
              <ExternalLink className="w-3.5 h-3.5" /> Portfolio
            </a>
            <a href="#" className="text-white/50 hover:text-gold transition-colors flex items-center gap-1 text-sm">
              <ExternalLink className="w-3.5 h-3.5" /> Social
            </a>
            <a href="#" className="text-white/50 hover:text-gold transition-colors flex items-center gap-1 text-sm">
              <ExternalLink className="w-3.5 h-3.5" /> Media
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

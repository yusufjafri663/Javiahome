'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Mail, Phone, MapPin, ExternalLink } from 'lucide-react';

const footerLinks = {
  models: [
    { name: 'Studio Homes', href: '/models/studio-homes' },
    { name: 'Luxury Villas', href: '/models/luxury-villas' },
    { name: 'Tiny Homes', href: '/models/tiny-homes' },
    { name: 'Resort Cabins', href: '/models/resort-cabins' },
    { name: 'Office Pods', href: '/models/office-pods' },
    { name: 'Smart Homes', href: '/models/smart-homes' },
  ],
  company: [
    { name: 'About Us', href: '/about' },
    { name: 'Our Founder', href: '/founder' },
    { name: 'Our Process', href: '/process' },
    { name: 'Sustainability', href: '/sustainability' },
    { name: 'Careers', href: '/careers' },
    { name: 'Press', href: '/press' },
  ],
  resources: [
    { name: 'Blog', href: '/blog' },
    { name: 'Gallery', href: '/gallery' },
    { name: 'FAQ', href: '/faq' },
    { name: 'Download Brochure', href: '/brochure' },
    { name: 'Investors', href: '/investors' },
    { name: 'Franchise', href: '/franchise' },
  ],
  support: [
    { name: 'Contact Us', href: '/contact' },
    { name: 'Book Consultation', href: '/consultation' },
    { name: 'Client Portal', href: '/client/dashboard' },
    { name: 'Vendor Portal', href: '/vendor/dashboard' },
    { name: 'Privacy Policy', href: '/privacy' },
    { name: 'Terms of Service', href: '/terms' },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-luxury-midnight border-t border-white/5">
      {/* Newsletter Section */}
      <div className="section-padding py-20 border-b border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
            <div>
              <h3 className="text-3xl font-display text-white mb-2">
                Stay Inspired
              </h3>
              <p className="text-white/60">
                Get exclusive updates on new models, design trends, and special offers.
              </p>
            </div>
            <div className="flex w-full lg:w-auto gap-3">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 lg:w-80 px-6 py-4 bg-white/5 border border-white/10 rounded-full text-white placeholder:text-white/40 focus:outline-none focus:border-luxury-gold/50"
              />
              <button className="px-8 py-4 bg-luxury-gold text-white rounded-full font-medium hover:bg-luxury-bronze transition-all hover:shadow-lg hover:shadow-luxury-gold/20 flex items-center gap-2">
                Subscribe
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="section-padding py-16">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 lg:gap-12">
            {/* Brand Column */}
            <div className="col-span-2 md:col-span-4 lg:col-span-1">
              <Link href="/" className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-gradient-to-br from-luxury-gold to-luxury-bronze rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-lg">J</span>
                </div>
                <div>
                  <h2 className="text-xl font-display font-semibold text-white">Javea Home</h2>
                  <p className="text-[10px] text-luxury-gold tracking-[0.3em] uppercase">Modular Living</p>
                </div>
              </Link>
              <p className="text-white/50 text-sm mb-6 leading-relaxed">
                Redefining modern living through precision-engineered modular homes. 
                Where luxury meets sustainability.
              </p>
              <div className="space-y-3">
                <a href="tel:+919876543210" className="flex items-center gap-3 text-white/60 hover:text-white text-sm transition-colors">
                  <Phone className="w-4 h-4 text-luxury-gold" />
                  +91 98765 43210
                </a>
                <a href="mailto:hello@javeahome.com" className="flex items-center gap-3 text-white/60 hover:text-white text-sm transition-colors">
                  <Mail className="w-4 h-4 text-luxury-gold" />
                  hello@javeahome.com
                </a>
                <div className="flex items-start gap-3 text-white/60 text-sm">
                  <MapPin className="w-4 h-4 text-luxury-gold mt-0.5" />
                  <span>Javea Home HQ, Innovation District, Bangalore 560001</span>
                </div>
              </div>
            </div>

            {/* Links Columns */}
            <div>
              <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Models</h4>
              <ul className="space-y-3">
                {footerLinks.models.map((link) => (
                  <li key={link.name}>
                    <Link href={link.href} className="text-white/50 hover:text-luxury-gold text-sm transition-colors">
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Company</h4>
              <ul className="space-y-3">
                {footerLinks.company.map((link) => (
                  <li key={link.name}>
                    <Link href={link.href} className="text-white/50 hover:text-luxury-gold text-sm transition-colors">
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Resources</h4>
              <ul className="space-y-3">
                {footerLinks.resources.map((link) => (
                  <li key={link.name}>
                    <Link href={link.href} className="text-white/50 hover:text-luxury-gold text-sm transition-colors">
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Support</h4>
              <ul className="space-y-3">
                {footerLinks.support.map((link) => (
                  <li key={link.name}>
                    <Link href={link.href} className="text-white/50 hover:text-luxury-gold text-sm transition-colors">
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="section-padding py-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/40 text-sm">
            &copy; 2024 Javea Home. All rights reserved. Founded by Yusuf.
          </p>
          <div className="flex items-center gap-4">
            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/50 hover:text-white hover:bg-white/10 transition-all">
              <ExternalLink className="w-4 h-4" />
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/50 hover:text-white hover:bg-white/10 transition-all">
              <ExternalLink className="w-4 h-4" />
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/50 hover:text-white hover:bg-white/10 transition-all">
              <ExternalLink className="w-4 h-4" />
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/50 hover:text-white hover:bg-white/10 transition-all">
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

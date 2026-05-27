'use client';
import Link from 'next/link';
import { ArrowRight, Phone, Mail, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="flex flex-col lg:flex-row gap-16 mb-16">
          <div className="lg:w-1/3">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#C9A96E] to-[#8B6D3F] flex items-center justify-center">
                <span className="text-white font-bold">J</span>
              </div>
              <span className="text-white font-semibold tracking-wider text-sm uppercase">Javea Home</span>
            </div>
            <p className="text-white/40 text-sm leading-relaxed mb-6">Redefining modern living through precision-engineered modular homes. Where luxury meets sustainability.</p>
            <div className="space-y-3 text-sm">
              <a href="tel:+919876543210" className="flex items-center gap-3 text-white/50 hover:text-white"><Phone className="w-4 h-4 text-[#C9A96E]" />+91 98765 43210</a>
              <a href="mailto:hello@javeahome.com" className="flex items-center gap-3 text-white/50 hover:text-white"><Mail className="w-4 h-4 text-[#C9A96E]" />hello@javeahome.com</a>
              <div className="flex items-start gap-3 text-white/50"><MapPin className="w-4 h-4 text-[#C9A96E] mt-0.5" /><span>Innovation District, Bangalore 560001</span></div>
            </div>
          </div>
          <div className="lg:w-2/3 grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { title: 'Models', links: ['Luxury Villas', 'Smart Homes', 'Tiny Homes', 'Resort Cabins', 'Office Pods', 'Farm Houses'] },
              { title: 'Company', links: ['About Us', 'Founder', 'Process', 'Sustainability', 'Careers', 'Press'] },
              { title: 'Resources', links: ['Blog', 'Gallery', 'FAQ', 'Brochure', 'Investors', 'Franchise'] },
              { title: 'Portals', links: ['Admin Panel', 'Sales CRM', 'Client Portal', 'Vendor Portal', 'Factory Mgmt', 'Finance'] },
            ].map(col => (
              <div key={col.title}>
                <h4 className="text-white font-semibold text-xs uppercase tracking-wider mb-4">{col.title}</h4>
                <ul className="space-y-2.5">
                  {col.links.map(l => <li key={l}><span className="text-white/40 hover:text-[#C9A96E] text-sm cursor-pointer transition-colors">{l}</span></li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/30 text-sm">&copy; 2024 Javea Home. All rights reserved. Founded by Yusuf.</p>
          <div className="flex gap-4">
            {['IG', 'LI', 'YT', 'TW'].map(s => (
              <div key={s} className="w-9 h-9 rounded-full bg-white/5 flex items-center justify-center text-white/40 hover:text-white hover:bg-white/10 text-xs font-bold cursor-pointer transition-all">{s}</div>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

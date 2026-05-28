'use client';
import Link from 'next/link';

const columns = [
  { title: 'Models', links: [{ label: 'Villas', href: '/models' }, { label: 'Smart Homes', href: '/models' }, { label: 'Tiny Homes', href: '/models' }, { label: 'Cabins', href: '/models' }] },
  { title: 'Company', links: [{ label: 'About', href: '/about' }, { label: 'Founder', href: '/founder' }, { label: 'Process', href: '/process' }, { label: 'Sustainability', href: '/sustainability' }] },
  { title: 'Resources', links: [{ label: 'Blog', href: '/blog' }, { label: 'FAQ', href: '/faq' }, { label: 'Gallery', href: '/gallery' }, { label: 'Contact', href: '/contact' }] },
  { title: 'Legal', links: [{ label: 'Privacy Policy', href: '#' }, { label: 'Terms of Service', href: '#' }, { label: 'Cookie Policy', href: '#' }, { label: 'Warranty', href: '#' }] },
];

const socials = ['IG', 'LI', 'YT'];

export default function Footer() {
  return (
    <footer className="bg-ink text-paper py-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16">
          <h2 className="display-text text-[64px] md:text-[96px] text-paper">JAVEA HOME</h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
          {columns.map((col) => (
            <div key={col.title}>
              <p className="mono-label mb-4 text-fog">{col.title}</p>
              <ul className="space-y-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="text-fog text-[14px] hover:text-paper transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-smoke pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-fog text-[13px]">© {new Date().getFullYear()} Javea Home. All rights reserved.</p>
          <div className="flex gap-3">
            {socials.map((s) => (
              <span key={s} className="w-10 h-10 rounded-full border border-smoke flex items-center justify-center text-fog text-[12px] font-medium hover:text-paper hover:border-paper transition-colors cursor-pointer">
                {s}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

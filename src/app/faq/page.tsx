'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const faqs = [
  { q: 'How long does it take to build a modular home?', a: 'From initial consultation to handover, most homes are completed in 12-16 weeks. Factory production takes 6-10 weeks, with site assembly completed in 1-2 weeks.' },
  { q: 'Are modular homes as durable as traditional construction?', a: 'Yes, often more so. Our homes are engineered to withstand transport loads, making them structurally superior. All homes come with a 25-year structural warranty.' },
  { q: 'Can I customize the design of my home?', a: 'Absolutely. While we offer standard models, every home can be customized in layout, finishes, and features. Our architects work with you to create your ideal living space.' },
  { q: 'What about planning permission and regulations?', a: 'We handle all regulatory requirements. Our team manages permits, planning applications, and compliance documentation. All homes meet or exceed local building codes.' },
  { q: 'Do you offer financing options?', a: 'Yes, we partner with leading banks to offer competitive mortgage rates. We also provide EMI calculators and can connect you with our financial advisors for personalized plans.' },
  { q: 'What is included in the price?', a: 'Our prices include design, manufacturing, transport, assembly, all interior finishes, kitchen, bathrooms, smart home system, and connection to utilities. Land and foundation are separate.' },
];

export default function FAQPage() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <>
      <Navbar />
      <main className="pt-[72px]">
        <section className="py-24 bg-canvas">
          <div className="max-w-7xl mx-auto px-6">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
              <p className="mono-label mb-4">Common Questions</p>
              <h1 className="display-text text-[48px] md:text-[80px] text-ink">FAQ</h1>
            </motion.div>

            <div className="mt-16 max-w-3xl">
              {faqs.map((faq, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.05 }} className="border-b border-canvas">
                  <button onClick={() => setOpen(open === i ? null : i)} className="w-full py-6 flex items-center justify-between text-left">
                    <span className="text-ink text-[16px] font-medium pr-4">{faq.q}</span>
                    <ChevronDown size={20} className={`text-ash shrink-0 transition-transform ${open === i ? 'rotate-180' : ''}`} />
                  </button>
                  {open === i && (
                    <div className="pb-6">
                      <p className="text-ash text-[14px] leading-[1.6]">{faq.a}</p>
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

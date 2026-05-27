'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const faqs = [
  { q: 'How long does it take to build a modular home?', a: 'Our average build time is 12-16 weeks from design approval to handover. This includes factory manufacturing (4-6 weeks), transportation, and on-site assembly. Traditional construction typically takes 12-18 months for the same quality.' },
  { q: 'Are modular homes as durable as traditional ones?', a: 'Absolutely. Our homes are engineered to exceed IS codes and come with a 25-year structural warranty. Factory-controlled manufacturing ensures consistent quality with no weather-related construction issues.' },
  { q: 'Can I customize the design?', a: 'Yes! Every Javea Home is fully customizable. Our architects work with you through unlimited design revisions to create a home that perfectly matches your lifestyle, preferences, and plot requirements.' },
  { q: 'What about financing options?', a: 'We partner with leading banks to offer home loans at competitive rates. Modular homes qualify for the same home loan products as traditional construction. We also offer flexible payment milestone plans.' },
  { q: 'Do you handle site preparation and permits?', a: 'We offer a complete end-to-end service including soil testing, architectural permits, local authority approvals, foundation work, and utility connections. You only need to provide the plot.' },
  { q: 'What is included in the 25-year warranty?', a: 'Our warranty covers the structural integrity of the building including framing, roofing, walls, and foundation. It also covers waterproofing and insulation. Electrical and plumbing carry a 10-year warranty.' },
];

export default function FAQPage() {
  const [openId, setOpenId] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-[#080810] text-white">
      <Navbar />
      <section className="pt-32 pb-24">
        <div className="max-w-3xl mx-auto px-6">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
            <p className="text-[#C9A96E] text-sm uppercase tracking-[0.3em] mb-4">FAQ</p>
            <h1 className="font-serif text-4xl md:text-5xl">Common Questions</h1>
          </motion.div>

          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="glass rounded-2xl overflow-hidden">
                <button onClick={() => setOpenId(openId === i ? null : i)} className="w-full flex items-center justify-between p-6 text-left">
                  <span className="font-medium pr-4">{faq.q}</span>
                  <ChevronDown className={`w-5 h-5 text-[#C9A96E] shrink-0 transition-transform ${openId === i ? 'rotate-180' : ''}`} />
                </button>
                {openId === i && (
                  <div className="px-6 pb-6">
                    <p className="text-white/50 text-sm leading-relaxed">{faq.a}</p>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}

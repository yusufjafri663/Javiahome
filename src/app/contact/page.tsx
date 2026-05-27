'use client';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, MessageCircle } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const contactInfo = [
  { icon: Phone, label: 'Phone', value: '+91 98765 43210', sub: 'Mon-Sat, 9AM-7PM' },
  { icon: Mail, label: 'Email', value: 'hello@javeahome.com', sub: 'Response within 24hrs' },
  { icon: MapPin, label: 'Office', value: 'Javea Tower, Whitefield', sub: 'Bangalore, Karnataka 560066' },
  { icon: MessageCircle, label: 'WhatsApp', value: '+91 98765 43210', sub: 'Quick responses' },
];

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-[#080810] text-white">
      <Navbar />
      <section className="pt-32 pb-24">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
            <p className="text-[#C9A96E] text-sm uppercase tracking-[0.3em] mb-4">Contact</p>
            <h1 className="font-serif text-4xl md:text-5xl">Get In Touch</h1>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12">
            <div className="space-y-4">
              {contactInfo.map(c => (
                <motion.div key={c.label} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="glass rounded-2xl p-6 flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[#C9A96E]/10 flex items-center justify-center shrink-0">
                    <c.icon className="w-5 h-5 text-[#C9A96E]" />
                  </div>
                  <div>
                    <p className="text-white/40 text-xs uppercase tracking-wider">{c.label}</p>
                    <p className="text-white font-medium mt-1">{c.value}</p>
                    <p className="text-white/40 text-sm">{c.sub}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="glass rounded-2xl p-8">
              <h3 className="font-serif text-2xl mb-6">Send a Message</h3>
              <div className="space-y-4">
                <div>
                  <label className="text-white/40 text-sm block mb-1.5">Full Name</label>
                  <input type="text" className="input-dark w-full" placeholder="Your name" />
                </div>
                <div>
                  <label className="text-white/40 text-sm block mb-1.5">Email</label>
                  <input type="email" className="input-dark w-full" placeholder="you@email.com" />
                </div>
                <div>
                  <label className="text-white/40 text-sm block mb-1.5">Phone</label>
                  <input type="tel" className="input-dark w-full" placeholder="+91 98765 43210" />
                </div>
                <div>
                  <label className="text-white/40 text-sm block mb-1.5">Interested Model</label>
                  <select className="input-dark w-full">
                    <option value="">Select a model</option>
                    <option value="villa-moderna">Villa Moderna</option>
                    <option value="smart-compact">Smart Compact</option>
                    <option value="tiny-zen">Tiny Zen</option>
                    <option value="forest-cabin">Forest Cabin</option>
                    <option value="urban-pod">Urban Pod</option>
                    <option value="grand-estate">Grand Estate</option>
                  </select>
                </div>
                <div>
                  <label className="text-white/40 text-sm block mb-1.5">Message</label>
                  <textarea rows={4} className="input-dark w-full" placeholder="Tell us about your project..." />
                </div>
                <button className="btn-gold w-full justify-center">Send Message</button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}

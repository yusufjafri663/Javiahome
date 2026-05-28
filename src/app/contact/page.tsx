'use client';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Send } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const info = [
  { icon: Phone, label: 'Phone', value: '+34 965 123 456' },
  { icon: Mail, label: 'Email', value: 'hello@javeahome.com' },
  { icon: MapPin, label: 'Location', value: 'Jávea, Alicante, Spain' },
];

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main className="pt-[72px]">
        <section className="py-24 bg-canvas">
          <div className="max-w-7xl mx-auto px-6">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
              <p className="mono-label mb-4">Reach Out</p>
              <h1 className="display-text text-[48px] md:text-[80px] text-ink">GET IN TOUCH</h1>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-12 mt-16">
              <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="space-y-6">
                {info.map((item, i) => {
                  const Icon = item.icon;
                  return (
                    <div key={i} className="card-light p-6 flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-canvas flex items-center justify-center">
                        <Icon size={20} className="text-ink" />
                      </div>
                      <div>
                        <p className="mono-label">{item.label}</p>
                        <p className="text-ink text-[16px] font-medium mt-0.5">{item.value}</p>
                      </div>
                    </div>
                  );
                })}
              </motion.div>

              <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.1 }} className="card-light p-8">
                <h2 className="text-ink text-[20px] font-medium mb-6">Send a Message</h2>
                <form className="space-y-4">
                  <input type="text" placeholder="Full Name" className="input-field" />
                  <input type="email" placeholder="Email Address" className="input-field" />
                  <input type="tel" placeholder="Phone Number" className="input-field" />
                  <select className="input-field text-fog">
                    <option>Select Interest</option>
                    <option>Villa Models</option>
                    <option>Smart Homes</option>
                    <option>Tiny Homes</option>
                    <option>Custom Design</option>
                  </select>
                  <textarea placeholder="Your Message" rows={4} className="input-field resize-none" />
                  <button type="button" className="btn-primary w-full justify-center">
                    Send Message <Send size={14} />
                  </button>
                </form>
              </motion.div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

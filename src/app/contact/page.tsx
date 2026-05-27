'use client';

import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, MessageCircle, Send } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

const contactInfo = [
  { icon: Phone, title: 'Phone', value: '+91 98765 43210', subtitle: 'Mon-Sat, 9AM-7PM' },
  { icon: Mail, title: 'Email', value: 'hello@javeahome.com', subtitle: 'We reply within 24hrs' },
  { icon: MapPin, title: 'Office', value: 'Javea Home HQ, Bangalore', subtitle: 'Karnataka, India 560001' },
  { icon: MessageCircle, title: 'WhatsApp', value: '+91 98765 43210', subtitle: 'Quick responses' },
];

export default function ContactPage() {
  return (
    <main className="bg-midnight min-h-screen">
      <Navbar />

      <section className="pt-40 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h1 className="text-5xl md:text-6xl font-serif font-light">
              Get In <span className="text-gold">Touch</span>
            </h1>
            <p className="mt-4 text-white/60 max-w-xl mx-auto">
              Ready to start your journey? We would love to hear from you.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-16">
            {/* Contact Info */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-2xl font-serif text-white mb-8">Contact Information</h2>
              <div className="space-y-6">
                {contactInfo.map((item) => (
                  <div key={item.title} className="flex items-start gap-4 p-5 bg-surface border border-surface-border rounded-xl">
                    <div className="w-12 h-12 rounded-full bg-gold/10 border border-gold/20 flex items-center justify-center flex-shrink-0">
                      <item.icon className="w-5 h-5 text-gold" />
                    </div>
                    <div>
                      <h3 className="text-white font-medium">{item.title}</h3>
                      <p className="text-gold mt-1">{item.value}</p>
                      <p className="text-xs text-white/40 mt-1">{item.subtitle}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Form */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h2 className="text-2xl font-serif text-white mb-8">Send a Message</h2>
              <form className="space-y-5">
                <div>
                  <input
                    type="text"
                    placeholder="Your Name"
                    className="w-full px-5 py-4 bg-surface border border-surface-border rounded-xl text-white placeholder:text-white/40 focus:outline-none focus:border-gold/50 transition-colors"
                  />
                </div>
                <div>
                  <input
                    type="email"
                    placeholder="Email Address"
                    className="w-full px-5 py-4 bg-surface border border-surface-border rounded-xl text-white placeholder:text-white/40 focus:outline-none focus:border-gold/50 transition-colors"
                  />
                </div>
                <div>
                  <input
                    type="tel"
                    placeholder="Phone Number"
                    className="w-full px-5 py-4 bg-surface border border-surface-border rounded-xl text-white placeholder:text-white/40 focus:outline-none focus:border-gold/50 transition-colors"
                  />
                </div>
                <div>
                  <select
                    className="w-full px-5 py-4 bg-surface border border-surface-border rounded-xl text-white/40 focus:outline-none focus:border-gold/50 transition-colors"
                  >
                    <option value="">Interested Model</option>
                    <option value="aurora">Aurora</option>
                    <option value="zenith">Zenith</option>
                    <option value="nomad">Nomad</option>
                    <option value="horizon">Horizon</option>
                    <option value="vertex">Vertex</option>
                    <option value="terra">Terra</option>
                  </select>
                </div>
                <div>
                  <textarea
                    placeholder="Your Message"
                    rows={5}
                    className="w-full px-5 py-4 bg-surface border border-surface-border rounded-xl text-white placeholder:text-white/40 focus:outline-none focus:border-gold/50 transition-colors resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full px-8 py-4 bg-gold text-midnight font-medium rounded-full hover:bg-gold-light transition-all duration-300 flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  Send Message
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

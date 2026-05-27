'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { Phone, Mail, MapPin, Clock, Send, CheckCircle } from 'lucide-react';

const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } };

export default function ContactPage() {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <main className="bg-dark-900 min-h-screen">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-16 section-padding">
        <div className="max-w-7xl mx-auto">
          <motion.div initial="hidden" animate="visible" variants={fadeUp} transition={{ duration: 0.8 }}>
            <span className="text-luxury-gold text-sm uppercase tracking-widest">Contact</span>
            <h1 className="heading-lg text-white mt-4">
              Get In <span className="text-gradient">Touch</span>
            </h1>
            <p className="text-xl text-white/60 mt-4 max-w-2xl">
              Ready to start your modular home journey? We&apos;re here to answer every question.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Content */}
      <section className="pb-24 section-padding">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Contact Info Cards */}
            <div className="space-y-6">
              {[
                { icon: Phone, title: 'Call Us', detail: '+91 98765 43210', sub: 'Mon-Sat, 9AM-7PM IST' },
                { icon: Mail, title: 'Email Us', detail: 'hello@javeahome.com', sub: 'We reply within 24 hours' },
                { icon: MapPin, title: 'Visit Us', detail: 'Bangalore, Karnataka', sub: 'By appointment only' },
                { icon: Clock, title: 'Working Hours', detail: 'Mon-Sat: 9AM-7PM', sub: 'Sunday: By appointment' },
              ].map((item, index) => (
                <motion.div
                  key={item.title}
                  className="luxury-card !p-6"
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={fadeUp}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                >
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-luxury-gold/10 rounded-xl flex items-center justify-center flex-shrink-0">
                      <item.icon className="w-5 h-5 text-luxury-gold" />
                    </div>
                    <div>
                      <h3 className="text-white font-medium">{item.title}</h3>
                      <p className="text-white/70 text-sm mt-1">{item.detail}</p>
                      <p className="text-white/40 text-xs mt-1">{item.sub}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <motion.div
                className="luxury-card"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                transition={{ duration: 0.6 }}
              >
                {submitted ? (
                  <div className="text-center py-12">
                    <CheckCircle className="w-16 h-16 text-luxury-gold mx-auto mb-4" />
                    <h3 className="text-2xl font-display text-white mb-2">Message Sent!</h3>
                    <p className="text-white/60">We&apos;ll get back to you within 24 hours.</p>
                    <button onClick={() => setSubmitted(false)} className="luxury-button-outline mt-6 text-sm !px-6 !py-3">
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <h3 className="text-xl font-display text-white mb-2">Send Us a Message</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <input
                        type="text"
                        placeholder="Your Name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="luxury-input"
                        required
                      />
                      <input
                        type="email"
                        placeholder="Email Address"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="luxury-input"
                        required
                      />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <input
                        type="tel"
                        placeholder="Phone Number"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="luxury-input"
                      />
                      <select
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        className="luxury-input"
                      >
                        <option value="">Select Subject</option>
                        <option value="general">General Inquiry</option>
                        <option value="models">Model Information</option>
                        <option value="pricing">Pricing & EMI</option>
                        <option value="consultation">Book Consultation</option>
                        <option value="support">Support</option>
                      </select>
                    </div>
                    <textarea
                      placeholder="Your Message..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      rows={5}
                      className="luxury-input resize-none"
                      required
                    />
                    <button type="submit" className="luxury-button">
                      <Send className="w-5 h-5" /> Send Message
                    </button>
                  </form>
                )}
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

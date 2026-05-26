'use client';

import { motion } from 'framer-motion';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { Phone, Mail, MapPin, Clock, Send, MessageCircle } from 'lucide-react';
import { useState } from 'react';

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
};

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '', email: '', phone: '', subject: '', model: '', message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <main className="bg-luxury-midnight min-h-screen">
      <Navbar />

      <section className="pt-32 pb-20 section-padding">
        <div className="max-w-7xl mx-auto">
          <motion.div initial="hidden" animate="visible" variants={fadeUp} className="text-center mb-16">
            <span className="text-luxury-gold text-sm uppercase tracking-[0.3em]">Get In Touch</span>
            <h1 className="heading-xl text-white mt-4">
              Let&apos;s Build Your
              <br />
              <span className="text-gradient">Dream Home</span>
            </h1>
            <p className="text-white/60 text-lg mt-4 max-w-2xl mx-auto">
              Have questions? Ready to start your project? Our team is here to help.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-12">
            {/* Contact Info */}
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="space-y-6">
              <div className="luxury-card">
                <Phone className="w-6 h-6 text-luxury-gold mb-3" />
                <h3 className="text-white font-semibold mb-2">Call Us</h3>
                <p className="text-white/50 text-sm">Mon-Sat, 9AM - 7PM IST</p>
                <a href="tel:+919876543210" className="text-luxury-gold text-lg font-semibold mt-2 block">+91 98765 43210</a>
              </div>

              <div className="luxury-card">
                <Mail className="w-6 h-6 text-luxury-gold mb-3" />
                <h3 className="text-white font-semibold mb-2">Email Us</h3>
                <p className="text-white/50 text-sm">We reply within 24 hours</p>
                <a href="mailto:hello@javeahome.com" className="text-luxury-gold mt-2 block">hello@javeahome.com</a>
              </div>

              <div className="luxury-card">
                <MapPin className="w-6 h-6 text-luxury-gold mb-3" />
                <h3 className="text-white font-semibold mb-2">Visit Us</h3>
                <p className="text-white/50 text-sm">Javea Home Experience Center</p>
                <p className="text-white/70 text-sm mt-2">Innovation District, Whitefield,<br />Bangalore 560066</p>
              </div>

              <div className="luxury-card">
                <MessageCircle className="w-6 h-6 text-luxury-gold mb-3" />
                <h3 className="text-white font-semibold mb-2">WhatsApp</h3>
                <p className="text-white/50 text-sm">Quick responses guaranteed</p>
                <a href="https://wa.me/919876543210" className="text-luxury-gold mt-2 block">Chat on WhatsApp</a>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="lg:col-span-2">
              <div className="luxury-card">
                {submitted ? (
                  <div className="text-center py-12">
                    <div className="text-5xl mb-4">✅</div>
                    <h3 className="text-2xl font-display text-white mb-2">Message Sent!</h3>
                    <p className="text-white/50">We&apos;ll get back to you within 24 hours.</p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="text-white/50 text-xs uppercase tracking-wider mb-2 block">Full Name *</label>
                        <input
                          type="text"
                          value={formData.name}
                          onChange={(e) => setFormData({...formData, name: e.target.value})}
                          className="luxury-input"
                          placeholder="Your name"
                          required
                        />
                      </div>
                      <div>
                        <label className="text-white/50 text-xs uppercase tracking-wider mb-2 block">Email *</label>
                        <input
                          type="email"
                          value={formData.email}
                          onChange={(e) => setFormData({...formData, email: e.target.value})}
                          className="luxury-input"
                          placeholder="your@email.com"
                          required
                        />
                      </div>
                    </div>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="text-white/50 text-xs uppercase tracking-wider mb-2 block">Phone</label>
                        <input
                          type="tel"
                          value={formData.phone}
                          onChange={(e) => setFormData({...formData, phone: e.target.value})}
                          className="luxury-input"
                          placeholder="+91 XXXXX XXXXX"
                        />
                      </div>
                      <div>
                        <label className="text-white/50 text-xs uppercase tracking-wider mb-2 block">Interested Model</label>
                        <select
                          value={formData.model}
                          onChange={(e) => setFormData({...formData, model: e.target.value})}
                          className="luxury-input"
                        >
                          <option value="">Select a model</option>
                          <option value="aurora">Aurora - Luxury Villa</option>
                          <option value="zenith">Zenith - Smart Home</option>
                          <option value="nomad">Nomad - Tiny Home</option>
                          <option value="horizon">Horizon - Resort Cabin</option>
                          <option value="vertex">Vertex - Office Pod</option>
                          <option value="terra">Terra - Farm House</option>
                          <option value="custom">Custom Design</option>
                        </select>
                      </div>
                    </div>
                    <div>
                      <label className="text-white/50 text-xs uppercase tracking-wider mb-2 block">Subject</label>
                      <input
                        type="text"
                        value={formData.subject}
                        onChange={(e) => setFormData({...formData, subject: e.target.value})}
                        className="luxury-input"
                        placeholder="How can we help?"
                      />
                    </div>
                    <div>
                      <label className="text-white/50 text-xs uppercase tracking-wider mb-2 block">Message *</label>
                      <textarea
                        value={formData.message}
                        onChange={(e) => setFormData({...formData, message: e.target.value})}
                        className="luxury-input min-h-[150px] resize-none"
                        placeholder="Tell us about your dream home..."
                        required
                      />
                    </div>
                    <button type="submit" className="luxury-button flex items-center gap-2">
                      Send Message
                      <Send className="w-4 h-4" />
                    </button>
                  </form>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

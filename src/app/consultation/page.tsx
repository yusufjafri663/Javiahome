'use client';

import { motion } from 'framer-motion';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { Calendar, Clock, Video, MapPin, CheckCircle } from 'lucide-react';
import { useState } from 'react';

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
};

export default function ConsultationPage() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '', email: '', phone: '', budget: '', location: '',
    modelInterest: '', timeline: '', consultationType: 'video', date: '', time: ''
  });

  return (
    <main className="bg-luxury-midnight min-h-screen">
      <Navbar />

      <section className="pt-32 pb-20 section-padding">
        <div className="max-w-4xl mx-auto">
          <motion.div initial="hidden" animate="visible" variants={fadeUp} className="text-center mb-12">
            <span className="text-luxury-gold text-sm uppercase tracking-[0.3em]">Free Consultation</span>
            <h1 className="heading-lg text-white mt-4 mb-4">
              Book Your Free
              <br />
              <span className="text-gradient">Consultation</span>
            </h1>
            <p className="text-white/60">
              Speak with our design experts. No obligations, just possibilities.
            </p>
          </motion.div>

          {/* Progress Steps */}
          <div className="flex items-center justify-center gap-4 mb-12">
            {[1, 2, 3].map((s) => (
              <div key={s} className="flex items-center gap-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  s <= step ? 'bg-luxury-gold text-white' : 'bg-white/5 text-white/30'
                }`}>
                  {s < step ? <CheckCircle className="w-4 h-4" /> : s}
                </div>
                {s < 3 && <div className={`w-12 h-0.5 ${s < step ? 'bg-luxury-gold' : 'bg-white/10'}`} />}
              </div>
            ))}
          </div>

          <motion.div initial="hidden" animate="visible" variants={fadeUp} className="luxury-card">
            {step === 1 && (
              <div className="space-y-6">
                <h3 className="text-xl font-display text-white mb-4">Your Details</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-white/50 text-xs uppercase tracking-wider mb-2 block">Full Name *</label>
                    <input type="text" className="luxury-input" placeholder="Your name" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} />
                  </div>
                  <div>
                    <label className="text-white/50 text-xs uppercase tracking-wider mb-2 block">Email *</label>
                    <input type="email" className="luxury-input" placeholder="your@email.com" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} />
                  </div>
                  <div>
                    <label className="text-white/50 text-xs uppercase tracking-wider mb-2 block">Phone *</label>
                    <input type="tel" className="luxury-input" placeholder="+91 XXXXX XXXXX" value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} />
                  </div>
                  <div>
                    <label className="text-white/50 text-xs uppercase tracking-wider mb-2 block">Budget Range</label>
                    <select className="luxury-input" value={formData.budget} onChange={(e) => setFormData({...formData, budget: e.target.value})}>
                      <option value="">Select budget</option>
                      <option value="10-25L">₹10L - ₹25L</option>
                      <option value="25-50L">₹25L - ₹50L</option>
                      <option value="50L-1Cr">₹50L - ₹1Cr</option>
                      <option value="1Cr+">₹1Cr+</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-white/50 text-xs uppercase tracking-wider mb-2 block">Location</label>
                    <input type="text" className="luxury-input" placeholder="City / Area" value={formData.location} onChange={(e) => setFormData({...formData, location: e.target.value})} />
                  </div>
                  <div>
                    <label className="text-white/50 text-xs uppercase tracking-wider mb-2 block">Interested Model</label>
                    <select className="luxury-input" value={formData.modelInterest} onChange={(e) => setFormData({...formData, modelInterest: e.target.value})}>
                      <option value="">Select model</option>
                      <option value="aurora">Aurora - Luxury Villa</option>
                      <option value="zenith">Zenith - Smart Home</option>
                      <option value="nomad">Nomad - Tiny Home</option>
                      <option value="horizon">Horizon - Resort Cabin</option>
                      <option value="vertex">Vertex - Office Pod</option>
                      <option value="terra">Terra - Farm House</option>
                      <option value="custom">Custom Design</option>
                      <option value="unsure">Not sure yet</option>
                    </select>
                  </div>
                </div>
                <button onClick={() => setStep(2)} className="luxury-button w-full md:w-auto">
                  Continue
                </button>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-6">
                <h3 className="text-xl font-display text-white mb-4">Consultation Type</h3>
                <div className="grid md:grid-cols-3 gap-4">
                  {[
                    { type: 'video', icon: Video, label: 'Video Call', desc: 'Google Meet / Zoom' },
                    { type: 'phone', icon: Clock, label: 'Phone Call', desc: '30-minute call' },
                    { type: 'visit', icon: MapPin, label: 'Site Visit', desc: 'Our experience center' },
                  ].map((option) => (
                    <button
                      key={option.type}
                      onClick={() => setFormData({...formData, consultationType: option.type})}
                      className={`p-6 rounded-xl border text-center transition-all ${
                        formData.consultationType === option.type
                          ? 'border-luxury-gold bg-luxury-gold/10'
                          : 'border-white/10 bg-white/5 hover:bg-white/10'
                      }`}
                    >
                      <option.icon className={`w-8 h-8 mx-auto mb-3 ${
                        formData.consultationType === option.type ? 'text-luxury-gold' : 'text-white/40'
                      }`} />
                      <p className="text-white font-medium text-sm">{option.label}</p>
                      <p className="text-white/40 text-xs mt-1">{option.desc}</p>
                    </button>
                  ))}
                </div>

                <div className="grid md:grid-cols-2 gap-4 mt-6">
                  <div>
                    <label className="text-white/50 text-xs uppercase tracking-wider mb-2 block">Preferred Date</label>
                    <input type="date" className="luxury-input" value={formData.date} onChange={(e) => setFormData({...formData, date: e.target.value})} />
                  </div>
                  <div>
                    <label className="text-white/50 text-xs uppercase tracking-wider mb-2 block">Preferred Time</label>
                    <select className="luxury-input" value={formData.time} onChange={(e) => setFormData({...formData, time: e.target.value})}>
                      <option value="">Select time</option>
                      <option value="10:00">10:00 AM</option>
                      <option value="11:00">11:00 AM</option>
                      <option value="14:00">2:00 PM</option>
                      <option value="15:00">3:00 PM</option>
                      <option value="16:00">4:00 PM</option>
                      <option value="17:00">5:00 PM</option>
                    </select>
                  </div>
                </div>

                <div className="flex gap-4">
                  <button onClick={() => setStep(1)} className="luxury-button-outline">Back</button>
                  <button onClick={() => setStep(3)} className="luxury-button flex-1 md:flex-initial">
                    Confirm Booking
                  </button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="text-center py-12">
                <div className="w-20 h-20 rounded-full bg-emerald-500/20 flex items-center justify-center mx-auto mb-6">
                  <CheckCircle className="w-10 h-10 text-emerald-400" />
                </div>
                <h3 className="text-2xl font-display text-white mb-3">Consultation Booked!</h3>
                <p className="text-white/50 mb-6">
                  We&apos;ll send you a confirmation email shortly. Our design team 
                  is excited to discuss your vision.
                </p>
                <div className="p-4 bg-white/5 rounded-xl inline-block">
                  <p className="text-white/40 text-xs">Your Reference ID</p>
                  <p className="text-luxury-gold text-lg font-mono">JH-CONS-{Math.random().toString(36).substr(2, 6).toUpperCase()}</p>
                </div>
              </div>
            )}
          </motion.div>

          {/* What to expect */}
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="mt-16">
            <h3 className="text-xl font-display text-white text-center mb-8">What To Expect</h3>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                { icon: '💬', title: 'Discuss Your Vision', desc: 'Share your requirements, preferences, and budget with our team.' },
                { icon: '🎨', title: 'Design Options', desc: 'We\'ll suggest models and customization options that fit your needs.' },
                { icon: '📋', title: 'Clear Next Steps', desc: 'Get a timeline, cost estimate, and clear path to your dream home.' },
              ].map((item) => (
                <div key={item.title} className="luxury-card text-center">
                  <div className="text-3xl mb-3">{item.icon}</div>
                  <h4 className="text-white font-medium mb-2">{item.title}</h4>
                  <p className="text-white/50 text-sm">{item.desc}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, Video, Phone, Building2, ArrowRight, ArrowLeft } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

export default function ConsultationPage() {
  const [step, setStep] = useState(1);
  const [consultType, setConsultType] = useState('video');

  const refId = 'JH-' + Math.random().toString(36).substring(2, 8).toUpperCase();

  return (
    <main className="bg-midnight min-h-screen">
      <Navbar />

      <section className="pt-40 pb-20 px-6">
        <div className="max-w-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h1 className="text-4xl md:text-5xl font-serif font-light">
              Book <span className="text-gold">Consultation</span>
            </h1>
            <p className="mt-4 text-white/60">
              Take the first step towards your dream home.
            </p>
          </motion.div>

          {/* Progress */}
          <div className="flex items-center justify-center gap-4 mb-12">
            {[1, 2, 3].map((s) => (
              <div key={s} className="flex items-center gap-2">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium transition-all ${
                  step >= s ? 'bg-gold text-midnight' : 'bg-surface border border-surface-border text-white/40'
                }`}>
                  {step > s ? <CheckCircle className="w-5 h-5" /> : s}
                </div>
                {s < 3 && <div className={`w-12 h-px ${step > s ? 'bg-gold' : 'bg-surface-border'}`} />}
              </div>
            ))}
          </div>

          {/* Step 1 */}
          {step === 1 && (
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              transition={{ duration: 0.5 }}
              className="bg-surface border border-surface-border rounded-3xl p-8 md:p-10"
            >
              <h2 className="text-2xl font-serif text-white mb-6">Personal Information</h2>
              <div className="space-y-5">
                <input
                  type="text"
                  placeholder="Full Name"
                  className="w-full px-5 py-4 bg-midnight border border-surface-border rounded-xl text-white placeholder:text-white/40 focus:outline-none focus:border-gold/50"
                />
                <input
                  type="email"
                  placeholder="Email Address"
                  className="w-full px-5 py-4 bg-midnight border border-surface-border rounded-xl text-white placeholder:text-white/40 focus:outline-none focus:border-gold/50"
                />
                <input
                  type="tel"
                  placeholder="Phone Number"
                  className="w-full px-5 py-4 bg-midnight border border-surface-border rounded-xl text-white placeholder:text-white/40 focus:outline-none focus:border-gold/50"
                />
                <select className="w-full px-5 py-4 bg-midnight border border-surface-border rounded-xl text-white/40 focus:outline-none focus:border-gold/50">
                  <option value="">Select Budget Range</option>
                  <option value="30-50">₹30L - ₹50L</option>
                  <option value="50-80">₹50L - ₹80L</option>
                  <option value="80-120">₹80L - ₹1.2Cr</option>
                  <option value="120+">₹1.2Cr+</option>
                </select>
                <input
                  type="text"
                  placeholder="Preferred Location / City"
                  className="w-full px-5 py-4 bg-midnight border border-surface-border rounded-xl text-white placeholder:text-white/40 focus:outline-none focus:border-gold/50"
                />
              </div>
              <button
                onClick={() => setStep(2)}
                className="mt-8 w-full px-8 py-4 bg-gold text-midnight font-medium rounded-full hover:bg-gold-light transition-all flex items-center justify-center gap-2"
              >
                Continue <ArrowRight className="w-4 h-4" />
              </button>
            </motion.div>
          )}

          {/* Step 2 */}
          {step === 2 && (
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              transition={{ duration: 0.5 }}
              className="bg-surface border border-surface-border rounded-3xl p-8 md:p-10"
            >
              <h2 className="text-2xl font-serif text-white mb-6">Consultation Preferences</h2>

              <p className="text-white/60 mb-4">Choose your preferred consultation type:</p>
              <div className="grid grid-cols-3 gap-4 mb-8">
                {[
                  { id: 'video', icon: Video, label: 'Video Call' },
                  { id: 'phone', icon: Phone, label: 'Phone Call' },
                  { id: 'visit', icon: Building2, label: 'Site Visit' },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    onClick={() => setConsultType(opt.id)}
                    className={`p-4 rounded-xl border text-center transition-all ${
                      consultType === opt.id
                        ? 'bg-gold/10 border-gold/50 text-gold'
                        : 'bg-midnight border-surface-border text-white/60 hover:border-gold/30'
                    }`}
                  >
                    <opt.icon className="w-6 h-6 mx-auto mb-2" />
                    <span className="text-sm">{opt.label}</span>
                  </button>
                ))}
              </div>

              <div className="space-y-5">
                <input
                  type="date"
                  className="w-full px-5 py-4 bg-midnight border border-surface-border rounded-xl text-white/40 focus:outline-none focus:border-gold/50"
                />
                <select className="w-full px-5 py-4 bg-midnight border border-surface-border rounded-xl text-white/40 focus:outline-none focus:border-gold/50">
                  <option value="">Preferred Time</option>
                  <option value="morning">Morning (9AM - 12PM)</option>
                  <option value="afternoon">Afternoon (12PM - 4PM)</option>
                  <option value="evening">Evening (4PM - 7PM)</option>
                </select>
              </div>

              <div className="mt-8 flex gap-4">
                <button
                  onClick={() => setStep(1)}
                  className="flex-1 px-8 py-4 border border-surface-border text-white rounded-full hover:border-gold/50 transition-all flex items-center justify-center gap-2"
                >
                  <ArrowLeft className="w-4 h-4" /> Back
                </button>
                <button
                  onClick={() => setStep(3)}
                  className="flex-1 px-8 py-4 bg-gold text-midnight font-medium rounded-full hover:bg-gold-light transition-all flex items-center justify-center gap-2"
                >
                  Confirm <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          )}

          {/* Step 3 - Success */}
          {step === 3 && (
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              transition={{ duration: 0.5 }}
              className="bg-surface border border-gold/20 rounded-3xl p-8 md:p-12 text-center"
            >
              <div className="w-20 h-20 mx-auto rounded-full bg-gold/10 border border-gold/20 flex items-center justify-center mb-6">
                <CheckCircle className="w-10 h-10 text-gold" />
              </div>
              <h2 className="text-3xl font-serif text-white mb-4">Consultation Booked!</h2>
              <p className="text-white/60 mb-8">
                We have received your request and will contact you within 24 hours to confirm your appointment.
              </p>
              <div className="p-4 bg-midnight rounded-xl border border-surface-border inline-block">
                <p className="text-sm text-white/50">Reference ID</p>
                <p className="text-xl font-mono text-gold">{refId}</p>
              </div>
              <p className="mt-8 text-sm text-white/40">
                Please save your reference ID for future correspondence.
              </p>
            </motion.div>
          )}
        </div>
      </section>

      <Footer />
    </main>
  );
}

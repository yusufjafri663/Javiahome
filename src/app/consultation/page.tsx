'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, Video, Phone, MapPin } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const types = [
  { icon: Video, label: 'Video Call', desc: 'Online consultation via Zoom or Google Meet' },
  { icon: Phone, label: 'Phone Call', desc: '30-minute discovery call with our team' },
  { icon: MapPin, label: 'Site Visit', desc: 'We visit your plot for assessment' },
];

export default function ConsultationPage() {
  const [step, setStep] = useState(1);
  const [selectedType, setSelectedType] = useState('');

  return (
    <div className="min-h-screen bg-[#080810] text-white">
      <Navbar />
      <section className="pt-32 pb-24">
        <div className="max-w-2xl mx-auto px-6">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
            <p className="text-[#C9A96E] text-sm uppercase tracking-[0.3em] mb-4">Book Consultation</p>
            <h1 className="font-serif text-4xl md:text-5xl">Start Your Journey</h1>
          </motion.div>

          {/* Progress */}
          <div className="flex items-center justify-center gap-4 mb-12">
            {[1, 2, 3].map(s => (
              <div key={s} className="flex items-center gap-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm ${step >= s ? 'bg-[#C9A96E] text-black' : 'bg-white/10 text-white/40'}`}>{s}</div>
                {s < 3 && <div className={`w-12 h-px ${step > s ? 'bg-[#C9A96E]' : 'bg-white/10'}`} />}
              </div>
            ))}
          </div>

          <div className="glass rounded-2xl p-8">
            {step === 1 && (
              <div className="space-y-4">
                <h3 className="font-serif text-xl mb-4">Your Details</h3>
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
                  <label className="text-white/40 text-sm block mb-1.5">Budget Range</label>
                  <select className="input-dark w-full">
                    <option value="">Select budget range</option>
                    <option value="20-40L">₹20L - ₹40L</option>
                    <option value="40-80L">₹40L - ₹80L</option>
                    <option value="80L-1.5Cr">₹80L - ₹1.5Cr</option>
                    <option value="1.5Cr+">₹1.5Cr+</option>
                  </select>
                </div>
                <div>
                  <label className="text-white/40 text-sm block mb-1.5">Plot Location (City/Area)</label>
                  <input type="text" className="input-dark w-full" placeholder="e.g. Whitefield, Bangalore" />
                </div>
                <button onClick={() => setStep(2)} className="btn-gold w-full justify-center mt-4">Continue</button>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-4">
                <h3 className="font-serif text-xl mb-4">Consultation Type</h3>
                <div className="space-y-3">
                  {types.map(t => (
                    <button key={t.label} onClick={() => setSelectedType(t.label)} className={`w-full flex items-center gap-4 p-4 rounded-xl border transition-all ${selectedType === t.label ? 'border-[#C9A96E] bg-[#C9A96E]/5' : 'border-white/5 hover:border-white/10'}`}>
                      <div className="w-10 h-10 rounded-lg bg-[#C9A96E]/10 flex items-center justify-center">
                        <t.icon className="w-5 h-5 text-[#C9A96E]" />
                      </div>
                      <div className="text-left">
                        <p className="text-white font-medium text-sm">{t.label}</p>
                        <p className="text-white/40 text-xs">{t.desc}</p>
                      </div>
                    </button>
                  ))}
                </div>
                <div className="mt-4">
                  <label className="text-white/40 text-sm block mb-1.5">Preferred Date</label>
                  <input type="date" className="input-dark w-full" />
                </div>
                <div className="flex gap-3 mt-4">
                  <button onClick={() => setStep(1)} className="btn-outline flex-1 justify-center">Back</button>
                  <button onClick={() => setStep(3)} className="btn-gold flex-1 justify-center">Confirm</button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="text-center py-8">
                <div className="w-16 h-16 rounded-full bg-green-500/10 flex items-center justify-center mx-auto mb-6">
                  <CheckCircle className="w-8 h-8 text-green-400" />
                </div>
                <h3 className="font-serif text-2xl mb-2">Booking Confirmed!</h3>
                <p className="text-white/50 mb-6">We&apos;ll reach out within 24 hours to finalize your consultation.</p>
                <div className="glass rounded-xl p-4 inline-block">
                  <p className="text-white/40 text-xs">Reference ID</p>
                  <p className="text-[#C9A96E] font-mono text-lg">JH-2024-{Math.floor(1000 + Math.random() * 9000)}</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}

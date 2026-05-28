'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, ArrowRight, ArrowLeft } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const types = ['Villa', 'Smart Home', 'Tiny Home', 'Cabin', 'Pod', 'Custom'];

export default function ConsultationPage() {
  const [step, setStep] = useState(1);

  return (
    <>
      <Navbar />
      <main className="pt-[72px]">
        <section className="py-24 bg-canvas">
          <div className="max-w-7xl mx-auto px-6">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
              <p className="mono-label mb-4">Free Consultation</p>
              <h1 className="display-text text-[48px] md:text-[80px] text-ink">BOOK A CONSULTATION</h1>
            </motion.div>

            {/* Step indicators */}
            <div className="flex items-center gap-4 mt-12 mb-12">
              {[1, 2, 3].map((s) => (
                <div key={s} className="flex items-center gap-2">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-[13px] font-medium ${step >= s ? 'bg-ink text-paper' : 'bg-canvas border border-fog text-fog'}`}>
                    {step > s ? <CheckCircle size={16} /> : s}
                  </div>
                  {s < 3 && <div className={`w-12 h-[2px] ${step > s ? 'bg-ink' : 'bg-canvas'}`} />}
                </div>
              ))}
            </div>

            <div className="card-light p-8 md:p-12 max-w-2xl">
              {step === 1 && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}>
                  <h2 className="text-ink text-[20px] font-medium mb-6">Your Details</h2>
                  <div className="space-y-4">
                    <input type="text" placeholder="Full Name" className="input-field" />
                    <input type="email" placeholder="Email Address" className="input-field" />
                    <input type="tel" placeholder="Phone Number" className="input-field" />
                    <input type="text" placeholder="Location / City" className="input-field" />
                  </div>
                  <button onClick={() => setStep(2)} className="btn-primary mt-8">
                    Next Step <ArrowRight size={14} />
                  </button>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}>
                  <h2 className="text-ink text-[20px] font-medium mb-6">Project Preferences</h2>
                  <p className="mono-label mb-3">Home Type</p>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-6">
                    {types.map((t) => (
                      <button key={t} className="btn-ghost text-[13px] justify-center">{t}</button>
                    ))}
                  </div>
                  <p className="mono-label mb-3">Preferred Date</p>
                  <input type="date" className="input-field" />
                  <p className="mono-label mb-3 mt-4">Budget Range</p>
                  <select className="input-field text-fog">
                    <option>Select budget</option>
                    <option>€50k - €100k</option>
                    <option>€100k - €200k</option>
                    <option>€200k - €400k</option>
                    <option>€400k+</option>
                  </select>
                  <div className="flex gap-4 mt-8">
                    <button onClick={() => setStep(1)} className="btn-ghost"><ArrowLeft size={14} /> Back</button>
                    <button onClick={() => setStep(3)} className="btn-primary">Submit <ArrowRight size={14} /></button>
                  </div>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }} className="text-center py-8">
                  <div className="w-16 h-16 rounded-full bg-accent mx-auto flex items-center justify-center mb-6">
                    <CheckCircle size={32} className="text-ink" />
                  </div>
                  <h2 className="display-text text-[36px] text-ink mb-4">CONFIRMED</h2>
                  <p className="text-ash text-[16px] max-w-[400px] mx-auto">Your consultation request has been received. Our team will contact you within 24 hours to confirm your appointment.</p>
                </motion.div>
              )}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

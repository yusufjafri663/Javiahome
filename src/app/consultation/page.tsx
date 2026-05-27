'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { ArrowRight, ArrowLeft, CheckCircle, Calendar, Phone, Video } from 'lucide-react';

const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } };

const steps = ['Your Needs', 'Budget & Timeline', 'Contact Info', 'Schedule'];

const homeTypes = ['Luxury Villa', 'Smart Home', 'Tiny Home', 'Resort Cabin', 'Farm House', 'Container Home', 'Office Pod', 'Custom'];
const budgetRanges = ['Under ₹20L', '₹20L - ₹50L', '₹50L - ₹1Cr', '₹1Cr - ₹2Cr', 'Above ₹2Cr'];
const timelines = ['Immediate (1-3 months)', 'Soon (3-6 months)', 'Planning (6-12 months)', 'Just Exploring'];
const consultTypes = [
  { type: 'video', icon: Video, label: 'Video Call', desc: '30 min virtual meeting' },
  { type: 'phone', icon: Phone, label: 'Phone Call', desc: '20 min phone consultation' },
  { type: 'visit', icon: Calendar, label: 'Factory Visit', desc: 'In-person tour & meeting' },
];

export default function ConsultationPage() {
  const [currentStep, setCurrentStep] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    homeType: '',
    budget: '',
    timeline: '',
    name: '',
    email: '',
    phone: '',
    city: '',
    consultType: '',
    preferredDate: '',
    notes: '',
  });

  const handleNext = () => {
    if (currentStep < steps.length - 1) setCurrentStep(currentStep + 1);
    else setSubmitted(true);
  };
  const handleBack = () => {
    if (currentStep > 0) setCurrentStep(currentStep - 1);
  };

  return (
    <main className="bg-dark-900 min-h-screen">
      <Navbar />

      <section className="pt-32 pb-24 section-padding">
        <div className="max-w-3xl mx-auto">
          <motion.div initial="hidden" animate="visible" variants={fadeUp} transition={{ duration: 0.8 }}>
            <span className="text-luxury-gold text-sm uppercase tracking-widest">Book Consultation</span>
            <h1 className="heading-md text-white mt-4">
              Let&apos;s Build Your <span className="text-gradient">Dream Home</span>
            </h1>
            <p className="text-white/60 mt-4">Fill in a few details and we&apos;ll match you with the right expert.</p>
          </motion.div>

          {submitted ? (
            <motion.div
              className="luxury-card text-center mt-12 !py-16"
              initial="hidden"
              animate="visible"
              variants={fadeUp}
            >
              <CheckCircle className="w-20 h-20 text-luxury-gold mx-auto mb-6" />
              <h2 className="text-2xl font-display text-white mb-4">Booking Confirmed!</h2>
              <p className="text-white/60 max-w-md mx-auto">
                Our team will reach out within 24 hours to confirm your consultation time. Check your email for details.
              </p>
            </motion.div>
          ) : (
            <div className="mt-12">
              {/* Progress */}
              <div className="flex items-center gap-2 mb-10">
                {steps.map((step, index) => (
                  <div key={step} className="flex items-center gap-2 flex-1">
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center text-sm transition-all ${
                        index <= currentStep
                          ? 'bg-luxury-gold text-white'
                          : 'bg-white/5 border border-white/10 text-white/40'
                      }`}
                    >
                      {index < currentStep ? <CheckCircle className="w-4 h-4" /> : index + 1}
                    </div>
                    <span className={`text-xs hidden sm:block ${index <= currentStep ? 'text-white' : 'text-white/40'}`}>
                      {step}
                    </span>
                    {index < steps.length - 1 && (
                      <div className={`flex-1 h-px ${index < currentStep ? 'bg-luxury-gold' : 'bg-white/10'}`} />
                    )}
                  </div>
                ))}
              </div>

              {/* Step Content */}
              <motion.div
                key={currentStep}
                className="luxury-card"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3 }}
              >
                {currentStep === 0 && (
                  <div>
                    <h3 className="text-lg font-display text-white mb-6">What type of home are you looking for?</h3>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                      {homeTypes.map((type) => (
                        <button
                          key={type}
                          onClick={() => setFormData({ ...formData, homeType: type })}
                          className={`p-4 rounded-xl text-sm text-center transition-all ${
                            formData.homeType === type
                              ? 'bg-luxury-gold/10 border-2 border-luxury-gold text-luxury-gold'
                              : 'bg-white/5 border border-white/10 text-white/60 hover:border-white/30'
                          }`}
                        >
                          {type}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {currentStep === 1 && (
                  <div className="space-y-8">
                    <div>
                      <h3 className="text-lg font-display text-white mb-4">What&apos;s your budget range?</h3>
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                        {budgetRanges.map((range) => (
                          <button
                            key={range}
                            onClick={() => setFormData({ ...formData, budget: range })}
                            className={`p-4 rounded-xl text-sm text-center transition-all ${
                              formData.budget === range
                                ? 'bg-luxury-gold/10 border-2 border-luxury-gold text-luxury-gold'
                                : 'bg-white/5 border border-white/10 text-white/60 hover:border-white/30'
                            }`}
                          >
                            {range}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div>
                      <h3 className="text-lg font-display text-white mb-4">When do you plan to build?</h3>
                      <div className="grid grid-cols-2 gap-3">
                        {timelines.map((tl) => (
                          <button
                            key={tl}
                            onClick={() => setFormData({ ...formData, timeline: tl })}
                            className={`p-4 rounded-xl text-sm text-center transition-all ${
                              formData.timeline === tl
                                ? 'bg-luxury-gold/10 border-2 border-luxury-gold text-luxury-gold'
                                : 'bg-white/5 border border-white/10 text-white/60 hover:border-white/30'
                            }`}
                          >
                            {tl}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {currentStep === 2 && (
                  <div className="space-y-4">
                    <h3 className="text-lg font-display text-white mb-4">Your Contact Details</h3>
                    <input
                      type="text"
                      placeholder="Full Name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="luxury-input"
                    />
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <input
                        type="email"
                        placeholder="Email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="luxury-input"
                      />
                      <input
                        type="tel"
                        placeholder="Phone"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="luxury-input"
                      />
                    </div>
                    <input
                      type="text"
                      placeholder="City"
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      className="luxury-input"
                    />
                  </div>
                )}

                {currentStep === 3 && (
                  <div className="space-y-6">
                    <h3 className="text-lg font-display text-white mb-4">How would you like to consult?</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {consultTypes.map((ct) => (
                        <button
                          key={ct.type}
                          onClick={() => setFormData({ ...formData, consultType: ct.type })}
                          className={`p-6 rounded-xl text-center transition-all ${
                            formData.consultType === ct.type
                              ? 'bg-luxury-gold/10 border-2 border-luxury-gold'
                              : 'bg-white/5 border border-white/10 hover:border-white/30'
                          }`}
                        >
                          <ct.icon className={`w-8 h-8 mx-auto mb-3 ${formData.consultType === ct.type ? 'text-luxury-gold' : 'text-white/40'}`} />
                          <p className={`font-medium ${formData.consultType === ct.type ? 'text-luxury-gold' : 'text-white'}`}>{ct.label}</p>
                          <p className="text-xs text-white/40 mt-1">{ct.desc}</p>
                        </button>
                      ))}
                    </div>
                    <input
                      type="date"
                      value={formData.preferredDate}
                      onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                      className="luxury-input"
                    />
                    <textarea
                      placeholder="Any additional notes or questions..."
                      value={formData.notes}
                      onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                      rows={3}
                      className="luxury-input resize-none"
                    />
                  </div>
                )}

                {/* Navigation */}
                <div className="flex items-center justify-between mt-8 pt-6 border-t border-white/5">
                  <button
                    onClick={handleBack}
                    className={`flex items-center gap-2 text-white/60 hover:text-white transition-colors ${currentStep === 0 ? 'invisible' : ''}`}
                  >
                    <ArrowLeft className="w-4 h-4" /> Back
                  </button>
                  <button onClick={handleNext} className="luxury-button">
                    {currentStep === steps.length - 1 ? 'Submit Booking' : 'Continue'} <ArrowRight className="w-5 h-5" />
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </main>
  );
}

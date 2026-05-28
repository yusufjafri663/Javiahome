'use client';
import { motion } from 'framer-motion';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const steps = [
  { num: '01', title: 'Initial Consultation', desc: 'We discuss your vision, requirements, budget, and timeline. Understanding your lifestyle drives every design decision.', duration: '1-2 Days' },
  { num: '02', title: 'Site Assessment', desc: 'Our engineers evaluate your land for foundation, utilities, access, and environmental factors.', duration: '3-5 Days' },
  { num: '03', title: 'Design & Architecture', desc: 'Custom blueprints created by our in-house architects with full 3D visualization and VR walkthrough.', duration: '2-3 Weeks' },
  { num: '04', title: 'Regulatory Approvals', desc: 'We handle all permits, planning applications, and compliance documentation on your behalf.', duration: '2-4 Weeks' },
  { num: '05', title: 'Factory Production', desc: 'Your home is precision-manufactured in our climate-controlled facility with real-time progress updates.', duration: '6-10 Weeks' },
  { num: '06', title: 'Quality Assurance', desc: 'Every module undergoes 200+ quality checkpoints before leaving the factory floor.', duration: '3-5 Days' },
  { num: '07', title: 'Site Assembly', desc: 'Rapid on-site assembly with minimal disruption. Foundation to weathertight in days, not months.', duration: '1-2 Weeks' },
  { num: '08', title: 'Handover & Support', desc: 'Complete walkthrough, smart home setup, documentation, and the start of your 25-year warranty.', duration: '1 Day' },
];

export default function ProcessPage() {
  return (
    <>
      <Navbar />
      <main className="pt-[72px]">
        <section className="py-24 bg-canvas">
          <div className="max-w-7xl mx-auto px-6">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
              <p className="mono-label mb-4">Step by Step</p>
              <h1 className="display-text text-[48px] md:text-[80px] text-ink">OUR PROCESS</h1>
            </motion.div>

            <div className="mt-16 space-y-6">
              {steps.map((step, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.05 }}
                  className={i % 2 === 0 ? 'card-light p-8' : 'card-dark p-8'}
                >
                  <div className="flex flex-col md:flex-row md:items-center gap-6">
                    <span className={`display-text text-[48px] ${i % 2 === 0 ? 'text-ink/10' : 'text-paper/20'}`}>{step.num}</span>
                    <div className="flex-1">
                      <h3 className={`text-[18px] font-medium mb-1 ${i % 2 === 0 ? 'text-ink' : 'text-paper'}`}>{step.title}</h3>
                      <p className={`text-[14px] leading-[1.5] ${i % 2 === 0 ? 'text-ash' : 'text-fog'}`}>{step.desc}</p>
                    </div>
                    <span className="mono-label shrink-0">{step.duration}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

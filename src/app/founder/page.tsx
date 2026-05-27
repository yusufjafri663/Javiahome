'use client';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const visionStats = [
  { val: '1000+', label: 'Homes by 2030' },
  { val: '15', label: 'States Target' },
  { val: 'Net Zero', label: 'Carbon Goal' },
];

export default function FounderPage() {
  return (
    <div className="min-h-screen bg-[#080810] text-white">
      <Navbar />
      <section className="pt-32 pb-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <div className="w-32 h-32 rounded-full bg-gradient-to-br from-[#C9A96E] to-[#8B6D3F] flex items-center justify-center mb-8">
                <span className="text-white font-serif text-5xl">Y</span>
              </div>
              <p className="text-[#C9A96E] text-sm uppercase tracking-[0.3em] mb-2">Founder & CEO</p>
              <h1 className="font-serif text-4xl md:text-5xl mb-2">Yusuf</h1>
              <p className="text-white/40 mb-8">Visionary Entrepreneur & Construction Innovator</p>
              <div className="space-y-4 text-white/60 leading-relaxed">
                <p>With over 15 years of experience in construction and architecture, Yusuf recognized that the traditional building industry was fundamentally broken—too slow, too wasteful, and too unpredictable for modern families.</p>
                <p>His journey began with a radical question: what if we could build homes with the same precision and efficiency as manufacturing luxury automobiles? This led to the founding of Javea Home, where factory-controlled environments produce components with millimeter accuracy.</p>
                <p>Under his leadership, Javea Home has delivered over 200 homes across India, pioneering a construction methodology that is 60% faster, produces 90% less waste, and maintains quality standards that exceed traditional builds.</p>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="space-y-8">
              <div className="glass rounded-2xl p-8 border-l-4 border-[#C9A96E]">
                <Quote className="w-8 h-8 text-[#C9A96E] mb-4" />
                <p className="text-white/70 text-lg italic leading-relaxed">&ldquo;I believe every family deserves a home that is not just a shelter, but a precision-engineered sanctuary that enhances their life, respects our planet, and appreciates in value for generations.&rdquo;</p>
                <p className="text-[#C9A96E] mt-4 font-medium">— Yusuf, Founder</p>
              </div>

              <div>
                <h3 className="font-serif text-2xl mb-6">Vision 2030</h3>
                <p className="text-white/50 mb-6">Our roadmap to becoming India&apos;s largest sustainable modular home builder.</p>
                <div className="grid gap-4">
                  {visionStats.map(s => (
                    <div key={s.label} className="glass rounded-xl p-5 flex items-center justify-between">
                      <span className="text-white/60 text-sm">{s.label}</span>
                      <span className="text-[#C9A96E] font-serif text-xl">{s.val}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}

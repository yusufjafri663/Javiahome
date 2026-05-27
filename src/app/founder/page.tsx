'use client';

import { motion } from 'framer-motion';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { Quote, Award, Globe, TrendingUp, Users } from 'lucide-react';

const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } };

export default function FounderPage() {
  return (
    <main className="bg-dark-900 min-h-screen">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-20 section-padding">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div initial="hidden" animate="visible" variants={fadeUp} transition={{ duration: 0.8 }}>
              <span className="text-luxury-gold text-sm uppercase tracking-widest">The Visionary</span>
              <h1 className="heading-lg text-white mt-4">
                Meet <span className="text-gradient">Yusuf</span>
              </h1>
              <p className="text-lg text-white/60 mt-6">
                Founder & CEO, Javea Home
              </p>
              <p className="text-white/70 mt-6 leading-relaxed">
                Yusuf founded Javea Home with a singular mission: to prove that luxury and sustainability aren&apos;t mutually exclusive. With a background in architecture and manufacturing engineering, he saw an opportunity to revolutionize India&apos;s housing sector through factory-built precision homes.
              </p>
              <p className="text-white/70 mt-4 leading-relaxed">
                His journey began with studying modular construction techniques across Europe and Japan, then adapting them for India&apos;s unique climate, culture, and aspirations. Today, under his leadership, Javea Home has become synonymous with luxury prefabrication in India.
              </p>
            </motion.div>

            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              {/* Photo Placeholder */}
              <div className="aspect-[3/4] bg-gradient-to-br from-dark-600 to-dark-700 rounded-2xl border border-white/10 flex items-center justify-center relative overflow-hidden">
                <div className="text-center">
                  <div className="w-32 h-32 mx-auto rounded-full bg-luxury-gold/10 border-2 border-luxury-gold/30 flex items-center justify-center mb-4">
                    <span className="text-luxury-gold font-display text-5xl">Y</span>
                  </div>
                  <p className="text-white/40 text-sm">Founder Photo</p>
                </div>
                <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-dark-900/80 to-transparent" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Quote */}
      <section className="py-20 section-padding bg-dark-800/50">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            transition={{ duration: 0.6 }}
          >
            <Quote className="w-12 h-12 text-luxury-gold/30 mx-auto mb-6" />
            <blockquote className="text-2xl md:text-3xl font-display text-white italic leading-relaxed">
              &quot;The future of housing isn&apos;t about building slower with more waste. It&apos;s about engineering precision, designing for life, and delivering dreams — on time, every time.&quot;
            </blockquote>
            <p className="text-luxury-gold mt-6 font-medium">— Yusuf, Founder</p>
          </motion.div>
        </div>
      </section>

      {/* Bio Details */}
      <section className="py-24 section-padding">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <motion.div
              className="luxury-card"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              transition={{ duration: 0.5 }}
            >
              <h3 className="text-xl font-display text-white mb-4">Background</h3>
              <ul className="space-y-3 text-white/70">
                <li className="flex items-start gap-3">
                  <Award className="w-5 h-5 text-luxury-gold mt-0.5 flex-shrink-0" />
                  <span>B.Arch from IIT, specializing in sustainable design</span>
                </li>
                <li className="flex items-start gap-3">
                  <Globe className="w-5 h-5 text-luxury-gold mt-0.5 flex-shrink-0" />
                  <span>Studied modular construction across 12 countries</span>
                </li>
                <li className="flex items-start gap-3">
                  <TrendingUp className="w-5 h-5 text-luxury-gold mt-0.5 flex-shrink-0" />
                  <span>10+ years in architecture and manufacturing</span>
                </li>
                <li className="flex items-start gap-3">
                  <Users className="w-5 h-5 text-luxury-gold mt-0.5 flex-shrink-0" />
                  <span>Built and leads a team of 200+ professionals</span>
                </li>
              </ul>
            </motion.div>

            <motion.div
              className="luxury-card"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <h3 className="text-xl font-display text-white mb-4">Vision for 2030</h3>
              <div className="space-y-4 text-white/70">
                <p>
                  Yusuf&apos;s 2030 roadmap is ambitious: deliver 10,000 homes annually, achieve zero waste to landfill, and make Javea Home a household name across South Asia.
                </p>
                <p>
                  Key milestones include opening 5 additional smart factories, launching an AI-powered home design platform, and establishing partnerships with 500+ vendors for sustainable materials sourcing.
                </p>
                <p>
                  His ultimate goal: prove that factory-built homes are not just an alternative — they are the future of premium housing.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

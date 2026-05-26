'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { ArrowRight, Quote, ExternalLink } from 'lucide-react';

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
};

export default function FounderPage() {
  return (
    <main className="bg-luxury-midnight min-h-screen">
      <Navbar />

      <section className="pt-32 pb-20 section-padding">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Photo */}
            <motion.div initial="hidden" animate="visible" variants={fadeUp}>
              <div className="relative">
                <div className="aspect-[3/4] rounded-3xl bg-gradient-to-br from-dark-600 to-dark-800 border border-white/5 flex items-center justify-center overflow-hidden">
                  <div className="text-center">
                    <div className="w-32 h-32 rounded-full bg-luxury-gold/20 mx-auto flex items-center justify-center mb-4">
                      <span className="text-5xl font-display text-luxury-gold">Y</span>
                    </div>
                    <p className="text-white/30 text-sm">Yusuf</p>
                    <p className="text-white/20 text-xs">Founder & CEO</p>
                  </div>
                </div>
                {/* Decorative elements */}
                <div className="absolute -top-4 -right-4 w-24 h-24 border border-luxury-gold/20 rounded-2xl" />
                <div className="absolute -bottom-4 -left-4 w-32 h-32 border border-luxury-gold/10 rounded-full" />
              </div>
            </motion.div>

            {/* Content */}
            <motion.div initial="hidden" animate="visible" variants={fadeUp}>
              <span className="text-luxury-gold text-sm uppercase tracking-[0.3em]">Our Founder</span>
              <h1 className="text-5xl md:text-6xl font-display text-white mt-4 mb-6">Yusuf</h1>
              <p className="text-luxury-gold text-lg mb-8">Founder & Chief Executive Officer</p>

              <div className="space-y-6 text-white/60 leading-relaxed">
                <p>
                  Yusuf is a visionary entrepreneur who founded Javea Home with a singular 
                  purpose: to revolutionize how India builds homes. With a deep understanding 
                  of both technology and design, he has positioned Javea Home at the forefront 
                  of the modular construction revolution.
                </p>
                <p>
                  His philosophy is simple yet powerful — luxury should be accessible, 
                  sustainability shouldn&apos;t be optional, and no family should wait years 
                  for their dream home. Under his leadership, Javea Home has grown from a 
                  concept to a full-scale operation delivering homes across India.
                </p>
                <p>
                  Yusuf personally oversees the design philosophy of every Javea Home model, 
                  ensuring that each home reflects the company&apos;s commitment to architectural 
                  excellence and engineering precision.
                </p>
              </div>

              {/* Quote */}
              <div className="mt-8 p-6 bg-luxury-gold/5 border border-luxury-gold/20 rounded-2xl">
                <Quote className="w-8 h-8 text-luxury-gold/40 mb-3" />
                <p className="text-white/80 italic text-lg font-display">
                  &ldquo;The future of housing isn&apos;t about building slower and bigger — 
                  it&apos;s about building smarter, faster, and more beautifully than 
                  anyone thought possible.&rdquo;
                </p>
                <p className="text-luxury-gold text-sm mt-3">— Yusuf, Founder of Javea Home</p>
              </div>

              {/* Social Links */}
              <div className="flex items-center gap-4 mt-8">
                <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/50 hover:text-luxury-gold hover:bg-luxury-gold/10 transition-all">
                  <ExternalLink className="w-4 h-4" />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/50 hover:text-luxury-gold hover:bg-luxury-gold/10 transition-all">
                  <ExternalLink className="w-4 h-4" />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/50 hover:text-luxury-gold hover:bg-luxury-gold/10 transition-all">
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Vision Section */}
      <section className="py-20 section-padding bg-dark-800/50">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
            <h2 className="heading-md text-white mb-6">Yusuf&apos;s Vision for 2030</h2>
            <div className="grid md:grid-cols-3 gap-8 mt-12">
              {[
                { number: '10,000', label: 'Homes Annually', desc: 'Scaling to deliver 10,000 homes per year across India' },
                { number: '100+', label: 'Cities', desc: 'Expanding our presence to over 100 cities nationwide' },
                { number: 'Net Zero', label: 'Carbon', desc: 'Achieving net-zero carbon in all manufacturing operations' },
              ].map((item) => (
                <div key={item.label} className="luxury-card">
                  <div className="text-3xl font-display text-luxury-gold mb-2">{item.number}</div>
                  <div className="text-white font-semibold text-sm mb-2">{item.label}</div>
                  <p className="text-white/40 text-xs">{item.desc}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 section-padding">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
            <h2 className="heading-md text-white mb-6">Connect With Yusuf</h2>
            <p className="text-white/50 mb-8">
              Interested in partnering, investing, or just want to share your story? 
              Yusuf loves connecting with people who share the vision of better homes.
            </p>
            <Link href="/contact" className="luxury-button inline-flex items-center gap-2">
              Get In Touch <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

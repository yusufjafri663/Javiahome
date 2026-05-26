'use client';

import { motion } from 'framer-motion';
import AdminLayout from '@/components/layout/AdminLayout';
import { 
  Building2, DollarSign, FileText, Clock, Camera, 
  MessageCircle, Download, CheckCircle, AlertCircle, ArrowRight
} from 'lucide-react';

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const stagger = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const projectTimeline = [
  { phase: 'Design Approved', status: 'completed', date: 'Jan 15, 2024' },
  { phase: 'Engineering Complete', status: 'completed', date: 'Feb 01, 2024' },
  { phase: 'Manufacturing Started', status: 'completed', date: 'Feb 10, 2024' },
  { phase: 'Module 1 Complete', status: 'completed', date: 'Mar 01, 2024' },
  { phase: 'Module 2 In Progress', status: 'in_progress', date: 'Mar 15, 2024' },
  { phase: 'Quality Check', status: 'upcoming', date: 'Apr 01, 2024 (est.)' },
  { phase: 'Transportation', status: 'upcoming', date: 'Apr 05, 2024 (est.)' },
  { phase: 'Site Installation', status: 'upcoming', date: 'Apr 10, 2024 (est.)' },
  { phase: 'Handover', status: 'upcoming', date: 'Apr 15, 2024 (est.)' },
];

const payments = [
  { description: 'Booking Amount', amount: '₹5,00,000', status: 'paid', date: 'Jan 10, 2024' },
  { description: 'Design Approval (20%)', amount: '₹17,00,000', status: 'paid', date: 'Jan 20, 2024' },
  { description: 'Manufacturing Start (30%)', amount: '₹25,50,000', status: 'paid', date: 'Feb 10, 2024' },
  { description: 'Module Completion (25%)', amount: '₹21,25,000', status: 'due', date: 'Apr 01, 2024' },
  { description: 'Final Handover (25%)', amount: '₹21,25,000', status: 'upcoming', date: 'Apr 15, 2024' },
];

export default function ClientDashboard() {
  const progress = 62;

  return (
    <AdminLayout>
      <motion.div initial="hidden" animate="visible" variants={stagger}>
        <motion.div variants={fadeUp} className="mb-8">
          <h1 className="text-3xl font-display text-white mb-2">My Project Dashboard</h1>
          <p className="text-white/50">Track your Javea Home construction in real-time.</p>
        </motion.div>

        {/* Project Overview Card */}
        <motion.div variants={fadeUp} className="luxury-card mb-8">
          <div className="flex flex-col lg:flex-row gap-8">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-xl bg-luxury-gold/10 flex items-center justify-center">
                  <Building2 className="w-6 h-6 text-luxury-gold" />
                </div>
                <div>
                  <h2 className="text-xl text-white font-semibold">Aurora Villa - Custom</h2>
                  <p className="text-white/40 text-sm">Project #JH-2024-047</p>
                </div>
              </div>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                <div>
                  <p className="text-white/40 text-xs">Status</p>
                  <p className="text-emerald-400 text-sm font-medium">Manufacturing</p>
                </div>
                <div>
                  <p className="text-white/40 text-xs">Start Date</p>
                  <p className="text-white text-sm">Jan 15, 2024</p>
                </div>
                <div>
                  <p className="text-white/40 text-xs">Est. Completion</p>
                  <p className="text-white text-sm">Apr 15, 2024</p>
                </div>
                <div>
                  <p className="text-white/40 text-xs">Total Value</p>
                  <p className="text-luxury-gold text-sm font-semibold">₹85,00,000</p>
                </div>
              </div>

              {/* Progress Bar */}
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-white/60">Overall Progress</span>
                  <span className="text-luxury-gold font-semibold">{progress}%</span>
                </div>
                <div className="h-3 bg-white/5 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 1.5, ease: 'easeOut' }}
                    className="h-full bg-gradient-to-r from-luxury-gold to-luxury-bronze rounded-full"
                  />
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="lg:w-64 space-y-3">
              <button className="w-full py-3 bg-luxury-gold/10 border border-luxury-gold/20 rounded-xl text-luxury-gold text-sm hover:bg-luxury-gold/20 transition-colors flex items-center justify-center gap-2">
                <Camera className="w-4 h-4" />
                View Live Photos
              </button>
              <button className="w-full py-3 bg-white/5 border border-white/10 rounded-xl text-white/60 text-sm hover:bg-white/10 transition-colors flex items-center justify-center gap-2">
                <MessageCircle className="w-4 h-4" />
                Chat with Manager
              </button>
              <button className="w-full py-3 bg-white/5 border border-white/10 rounded-xl text-white/60 text-sm hover:bg-white/10 transition-colors flex items-center justify-center gap-2">
                <Download className="w-4 h-4" />
                Download Documents
              </button>
            </div>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Timeline */}
          <motion.div variants={fadeUp}>
            <div className="luxury-card">
              <h3 className="text-lg font-semibold text-white mb-6">Construction Timeline</h3>
              <div className="space-y-4">
                {projectTimeline.map((item, i) => (
                  <div key={i} className="flex items-start gap-4">
                    <div className="flex flex-col items-center">
                      <div className={`w-6 h-6 rounded-full flex items-center justify-center ${
                        item.status === 'completed' ? 'bg-emerald-500' :
                        item.status === 'in_progress' ? 'bg-luxury-gold animate-pulse' :
                        'bg-white/10'
                      }`}>
                        {item.status === 'completed' ? (
                          <CheckCircle className="w-3 h-3 text-white" />
                        ) : item.status === 'in_progress' ? (
                          <Clock className="w-3 h-3 text-white" />
                        ) : (
                          <div className="w-2 h-2 rounded-full bg-white/30" />
                        )}
                      </div>
                      {i < projectTimeline.length - 1 && (
                        <div className={`w-0.5 h-8 mt-1 ${
                          item.status === 'completed' ? 'bg-emerald-500/50' : 'bg-white/10'
                        }`} />
                      )}
                    </div>
                    <div>
                      <p className={`text-sm ${
                        item.status === 'completed' ? 'text-white' :
                        item.status === 'in_progress' ? 'text-luxury-gold font-medium' :
                        'text-white/40'
                      }`}>
                        {item.phase}
                      </p>
                      <p className="text-white/30 text-xs">{item.date}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Payments */}
          <motion.div variants={fadeUp}>
            <div className="luxury-card">
              <h3 className="text-lg font-semibold text-white mb-6">Payment Schedule</h3>
              <div className="space-y-3">
                {payments.map((payment, i) => (
                  <div key={i} className={`p-4 rounded-xl border ${
                    payment.status === 'paid' ? 'bg-emerald-500/5 border-emerald-500/20' :
                    payment.status === 'due' ? 'bg-orange-500/5 border-orange-500/20' :
                    'bg-white/5 border-white/5'
                  }`}>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-white text-sm">{payment.description}</p>
                        <p className="text-white/40 text-xs mt-1">{payment.date}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-white font-semibold text-sm">{payment.amount}</p>
                        <span className={`text-xs ${
                          payment.status === 'paid' ? 'text-emerald-400' :
                          payment.status === 'due' ? 'text-orange-400' :
                          'text-white/40'
                        }`}>
                          {payment.status === 'paid' ? '✓ Paid' : 
                           payment.status === 'due' ? '⚠ Due Now' : 'Upcoming'}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="mt-6 p-4 bg-luxury-gold/5 border border-luxury-gold/20 rounded-xl">
                <div className="flex justify-between items-center">
                  <div>
                    <p className="text-white/60 text-xs">Total Paid</p>
                    <p className="text-luxury-gold font-bold">₹47,50,000</p>
                  </div>
                  <div>
                    <p className="text-white/60 text-xs">Remaining</p>
                    <p className="text-white font-bold">₹37,50,000</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </AdminLayout>
  );
}

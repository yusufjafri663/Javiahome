'use client';

import { motion } from 'framer-motion';
import AdminLayout from '@/components/layout/AdminLayout';
import { Building2, Clock, DollarSign, FileText, CheckCircle, Calendar, Download, MessageCircle } from 'lucide-react';

const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } };

const projectProgress = {
  name: 'Aurora Villa',
  status: 'Manufacturing',
  progress: 45,
  startDate: '2024-10-15',
  estimatedDelivery: '2025-02-15',
  currentPhase: 'Module Fabrication',
};

const timeline = [
  { step: 'Consultation', status: 'completed', date: '2024-10-15' },
  { step: 'Design Approval', status: 'completed', date: '2024-10-28' },
  { step: 'Engineering', status: 'completed', date: '2024-11-10' },
  { step: 'Manufacturing', status: 'in-progress', date: '2024-11-20' },
  { step: 'Quality Check', status: 'upcoming', date: '2025-01-15' },
  { step: 'Transport', status: 'upcoming', date: '2025-01-25' },
  { step: 'Installation', status: 'upcoming', date: '2025-02-01' },
  { step: 'Handover', status: 'upcoming', date: '2025-02-15' },
];

const payments = [
  { id: 1, description: 'Booking Advance', amount: '₹15,00,000', status: 'Paid', date: '2024-10-15' },
  { id: 2, description: 'Design Milestone', amount: '₹30,00,000', status: 'Paid', date: '2024-11-01' },
  { id: 3, description: 'Manufacturing Start', amount: '₹45,00,000', status: 'Due', date: '2024-12-20' },
  { id: 4, description: 'Pre-Delivery', amount: '₹30,00,000', status: 'Upcoming', date: '2025-01-25' },
  { id: 5, description: 'Final Payment', amount: '₹30,00,000', status: 'Upcoming', date: '2025-02-15' },
];

export default function ClientDashboardPage() {
  return (
    <AdminLayout>
      <div className="space-y-8">
        {/* Header */}
        <motion.div initial="hidden" animate="visible" variants={fadeUp}>
          <h1 className="text-2xl font-display text-white">My Dashboard</h1>
          <p className="text-white/50 mt-1">Track your home project progress</p>
        </motion.div>

        {/* Project Card */}
        <motion.div
          className="luxury-card"
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          transition={{ delay: 0.1 }}
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-6">
            <div>
              <h3 className="text-xl font-display text-white">{projectProgress.name}</h3>
              <p className="text-white/50 text-sm mt-1">Status: <span className="text-luxury-gold">{projectProgress.status}</span></p>
            </div>
            <div className="mt-4 md:mt-0 flex items-center gap-2 text-sm text-white/50">
              <Calendar className="w-4 h-4" />
              Est. Delivery: {projectProgress.estimatedDelivery}
            </div>
          </div>

          {/* Progress Bar */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-white/60">Overall Progress</span>
              <span className="text-sm text-luxury-gold font-medium">{projectProgress.progress}%</span>
            </div>
            <div className="h-3 bg-white/5 rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-luxury-gold to-luxury-bronze rounded-full transition-all" style={{ width: `${projectProgress.progress}%` }} />
            </div>
            <p className="text-xs text-white/40 mt-2">Current: {projectProgress.currentPhase}</p>
          </div>
        </motion.div>

        {/* Quick Stats */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-4"
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          transition={{ delay: 0.2 }}
        >
          {[
            { label: 'Phase', value: '4 of 8', icon: Building2 },
            { label: 'Days Left', value: '62', icon: Clock },
            { label: 'Paid', value: '₹45L', icon: DollarSign },
            { label: 'Documents', value: '12', icon: FileText },
          ].map((stat) => (
            <div key={stat.label} className="luxury-card !p-5 text-center">
              <stat.icon className="w-5 h-5 text-luxury-gold mx-auto mb-2" />
              <p className="text-lg font-display text-white">{stat.value}</p>
              <p className="text-xs text-white/50 mt-1">{stat.label}</p>
            </div>
          ))}
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Timeline */}
          <motion.div
            className="luxury-card"
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            transition={{ delay: 0.3 }}
          >
            <h3 className="text-lg font-display text-white mb-6">Project Timeline</h3>
            <div className="space-y-4">
              {timeline.map((item, index) => (
                <div key={item.step} className="flex items-start gap-4">
                  <div className="flex flex-col items-center">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                      item.status === 'completed' ? 'bg-green-500/20 text-green-400' :
                      item.status === 'in-progress' ? 'bg-luxury-gold/20 text-luxury-gold' :
                      'bg-white/5 text-white/30'
                    }`}>
                      {item.status === 'completed' ? (
                        <CheckCircle className="w-4 h-4" />
                      ) : (
                        <span className="text-xs">{index + 1}</span>
                      )}
                    </div>
                    {index < timeline.length - 1 && (
                      <div className={`w-px h-8 mt-1 ${item.status === 'completed' ? 'bg-green-500/30' : 'bg-white/10'}`} />
                    )}
                  </div>
                  <div className="pb-4">
                    <p className={`text-sm ${item.status === 'upcoming' ? 'text-white/50' : 'text-white'}`}>{item.step}</p>
                    <p className="text-xs text-white/40 mt-0.5">{item.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Payments */}
          <motion.div
            className="luxury-card"
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            transition={{ delay: 0.4 }}
          >
            <h3 className="text-lg font-display text-white mb-6">Payment Schedule</h3>
            <div className="space-y-3">
              {payments.map((payment) => (
                <div key={payment.id} className="flex items-center justify-between p-4 bg-white/[0.02] rounded-xl">
                  <div>
                    <p className="text-sm text-white">{payment.description}</p>
                    <p className="text-xs text-white/40 mt-0.5">{payment.date}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-white font-medium">{payment.amount}</p>
                    <span className={`text-xs ${
                      payment.status === 'Paid' ? 'text-green-400' :
                      payment.status === 'Due' ? 'text-red-400' :
                      'text-white/40'
                    }`}>{payment.status}</span>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between">
              <span className="text-sm text-white/60">Total Project Cost</span>
              <span className="text-lg font-display text-luxury-gold">₹1,50,00,000</span>
            </div>
          </motion.div>
        </div>

        {/* Actions */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-4"
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          transition={{ delay: 0.5 }}
        >
          {[
            { label: 'View Documents', icon: FileText },
            { label: 'Download Invoice', icon: Download },
            { label: 'Message Team', icon: MessageCircle },
            { label: 'Schedule Visit', icon: Calendar },
          ].map((action) => (
            <button key={action.label} className="luxury-card !p-4 text-center hover:border-luxury-gold/50 cursor-pointer">
              <action.icon className="w-5 h-5 text-luxury-gold mx-auto mb-2" />
              <p className="text-xs text-white">{action.label}</p>
            </button>
          ))}
        </motion.div>
      </div>
    </AdminLayout>
  );
}

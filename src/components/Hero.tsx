import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Terminal, Award, Users, Code, Activity, Star } from 'lucide-react';
import { ZURICH_STATS } from '../data/mockData';

interface HeroProps {
  onOpenEstimator: () => void;
  onOpenRfp: () => void;
}

export default function Hero({ onOpenEstimator, onOpenRfp }: HeroProps) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  };

  return (
    <section id="hero-section" className="relative min-h-screen bg-slate-50 pt-32 pb-16 overflow-hidden flex items-center justify-center">
      {/* Background Tech Network Effect */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,rgba(37,99,235,0.06)_0%,transparent_60%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.02)_1px,transparent_1px)] bg-[size:32px_32px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Main Hero Content - Left side */}
          <motion.div 
            className="lg:col-span-7 space-y-8 text-left"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {/* Live Abuja Status Ticker */}
            <motion.div 
              variants={itemVariants} 
              className="inline-flex items-center space-x-2 bg-blue-50 border border-blue-100 rounded-full py-1.5 px-3.5"
            >
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-600"></span>
              </span>
              <span className="text-xs font-mono font-bold tracking-wider text-blue-700 uppercase">
                Enterprise Proposals Open Series 2026
              </span>
            </motion.div>

            {/* Title / Catch Phrase */}
            <motion.div variants={itemVariants} className="space-y-4">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-none">
                Global IT Solutions <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-indigo-500">
                  Accelerating Your
                </span> <br />
                Digital Transformation
              </h1>
              <p className="text-lg text-slate-600 font-normal leading-relaxed max-w-2xl font-sans">
                Since 2007, Zurich Technologies has combined deep business strategy, custom multi-cloud system orchestration, and AI automation design to build world-class systems with bulletproof security.
              </p>
            </motion.div>

            {/* Feature Badges / Specialisms */}
            <motion.div variants={itemVariants} className="flex flex-wrap gap-2">
              {['Custom Software', 'Kubernetes/Cloud Native', 'Cybersecurity Audit', 'Gemini AI Automation'].map((tag) => (
                <span 
                  key={tag} 
                  className="bg-white border border-slate-200 text-slate-600 text-xs py-1 px-3 rounded-md font-mono hover:border-blue-500/30 transition-colors shadow-sm"
                >
                  {tag}
                </span>
              ))}
            </motion.div>

            {/* Action Buttons */}
            <motion.div variants={itemVariants} className="flex flex-wrap gap-4 pt-2">
              <button
                id="hero-estimator-cta"
                onClick={onOpenEstimator}
                className="px-6 py-3 rounded-lg bg-blue-600 text-white font-semibold text-sm hover:bg-blue-700 transition-all shadow-lg shadow-blue-200 hover:translate-y-[-1px] active:translate-y-0 cursor-pointer flex items-center space-x-2"
              >
                <span>Launch Interactive Blueprint Estimator</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              
              <button
                id="hero-rfp-cta"
                onClick={onOpenRfp}
                className="px-6 py-3 rounded-lg bg-white border border-slate-200 text-slate-700 font-semibold text-sm hover:bg-slate-50 hover:text-slate-900 transition-all cursor-pointer flex items-center space-x-2 shadow-sm"
              >
                <span>Request Custom RFP Proposal</span>
                <Terminal className="w-4 h-4 text-blue-600" />
              </button>
            </motion.div>

            {/* Local Stats Row */}
            <motion.div 
              variants={itemVariants}
              className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-8 border-t border-slate-200"
            >
              {ZURICH_STATS.map((stat, idx) => (
                <div key={idx} className="space-y-1">
                  <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">{stat.value}</div>
                  <div className="text-[10px] uppercase font-mono tracking-widest text-slate-400 leading-tight">
                    {stat.label.split('(')[0]}
                  </div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Interactive Reference Terminal Mockup - Right side */}
          <motion.div 
            className="lg:col-span-5 relative"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
          >
            {/* Soft decorative background glow */}
            <div className="absolute -inset-4 rounded-2xl bg-gradient-to-tr from-blue-600/10 to-transparent blur-2xl" />

            {/* Terminal Card */}
            <div className="relative rounded-2xl border border-slate-200 bg-white shadow-2xl overflow-hidden font-mono text-xs text-slate-700">
              {/* Terminal Titlebar */}
              <div className="bg-slate-50 border-b border-slate-200 py-3 px-4 flex justify-between items-center select-none">
                <div className="flex space-x-2">
                  <span className="w-3 h-3 rounded-full bg-slate-300 inline-block"></span>
                  <span className="w-3 h-3 rounded-full bg-slate-300 inline-block"></span>
                  <span className="w-3 h-3 rounded-full bg-emerald-400 inline-block"></span>
                </div>
                <div className="text-[10px] text-slate-400 font-mono">zurichtech_diagnostic.sh</div>
                <div className="w-4"></div>
              </div>

              {/* Terminal Code Content */}
              <div className="p-5 space-y-4 leading-relaxed overflow-x-auto text-left">
                <div>
                  <span className="text-blue-600 font-bold">$</span> <span className="text-indigo-600">curl -s</span> https://api.zurichtechnologies.com.ng/status
                </div>
                
                <div className="text-slate-500 space-y-1 pl-4 border-l border-slate-200">
                  <p>{"{"}</p>
                  <p className="pl-4">"company": "Zurich Technologies Ltd",</p>
                  <p className="pl-4">"established": 2007,</p>
                  <p className="pl-4">"active_operations": "West Africa / Abuja HQ",</p>
                  <p className="pl-4">"compliance": ["NDPR", "ISO-27001", "OWASP-compliant"],</p>
                  <p className="pl-4">"core_pillars": ["Custom Dev", "DevOps Cloud", "AI Automation"],</p>
                  <p className="pl-4">"status": "OPERATIONAL_EXCELLENCE"</p>
                  <p>{"}"}</p>
                </div>

                <div className="pt-2">
                  <span className="text-blue-600 font-bold">$</span> <span className="text-indigo-600">npm run</span> test:delivery-quality
                </div>

                <div className="bg-slate-50 border border-slate-100 rounded p-3 text-slate-600 text-[11px] leading-relaxed space-y-1 shadow-inner">
                  <div className="flex justify-between items-center text-emerald-600 font-medium">
                    <span>✓ Dangote Cloud Integration</span>
                    <span>PASS [0.4s telemetry]</span>
                  </div>
                  <div className="flex justify-between items-center text-emerald-600 font-medium">
                    <span>✓ Adira DevOps Deployment Pip</span>
                    <span>PASS [0ms downtime]</span>
                  </div>
                  <div className="flex justify-between items-center text-emerald-600 font-medium">
                    <span>✓ Federal Housing Citizens Diagnostic</span>
                    <span>PASS [99% speedup]</span>
                  </div>
                  <div className="h-px bg-slate-200 my-1" />
                  <div className="flex justify-between items-center text-slate-900 font-bold">
                    <span>Total Checks: 3 passed, 0 failed</span>
                    <span className="text-emerald-650 text-emerald-600">100% SUCCESS RATE</span>
                  </div>
                </div>

                <div className="pt-2 flex items-center justify-between text-[11px] text-slate-600 bg-slate-50 p-2.5 rounded border border-slate-200 shadow-sm">
                  <div className="flex items-center space-x-2">
                    <Award className="w-3.5 h-3.5 text-amber-500" />
                    <span className="font-sans font-medium">Contractor Recommendation</span>
                  </div>
                  <button 
                    onClick={onOpenRfp}
                    className="text-blue-600 hover:text-blue-700 underline font-mono cursor-pointer font-bold"
                  >
                    View Bid Details →
                  </button>
                </div>
              </div>
            </div>

            {/* Small floating badge */}
            <div className="absolute -bottom-6 -right-4 bg-white border border-slate-200 p-3 rounded-xl shadow-xl hidden md:flex items-center space-x-2.5">
              <div className="w-8 h-8 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center border border-blue-100">
                <Activity className="w-4 h-4" />
              </div>
              <div className="flex flex-col text-left">
                <span className="text-[10px] text-slate-400 leading-none font-semibold">Security Posture</span>
                <span className="text-xs font-bold text-slate-800 leading-tight">Tier-1 Hardened</span>
              </div>
            </div>

          </motion.div>

        </div>
      </div>
    </section>
  );
}

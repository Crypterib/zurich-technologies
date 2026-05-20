import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShieldAlert, BookOpen, Send, CheckCircle, RefreshCw, Star, Layers, Settings, FileText, Smartphone } from 'lucide-react';

interface ConsultationRFPProps {
  onClose?: () => void;
}

export default function ConsultationRFP({ onClose }: ConsultationRFPProps) {
  const [step, setStep] = useState<number>(1);
  const [painPoints, setPainPoints] = useState<string[]>([]);
  const [budget, setBudget] = useState<string>('Enterprise Scope (Above ₦10M)');
  const [timeline, setTimeline] = useState<string>('1 - 3 Months Optimal');
  const [fullName, setFullName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [briefDescription, setBriefDescription] = useState<string>('');
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [submitted, setSubmitted] = useState<boolean>(false);

  // Pain points constant items list
  const PAIN_POINT_ITEMS = [
    { id: 'latency', label: 'Slow Database Query / System Network Latency', category: 'Software Development' },
    { id: 'manual', label: 'Manual Release Overheads / CI-CD pipeline bottlenecks', category: 'DevOps Cloud' },
    { id: 'vulnerabilities', label: 'Threat Compliance Exposures / Lack of System Encryption', category: 'Cybersecurity' },
    { id: 'overhead', label: 'Heavy Human Workflow Overheads / Need for AI Automation', category: 'AI Automation' },
    { id: 'responsive', label: 'Outdated Client Mobile Experience / Layout Glitches', category: 'Web Mobile' }
  ];

  const handleTogglePainPoint = (id: string) => {
    if (painPoints.includes(id)) {
      setPainPoints(painPoints.filter(p => p !== id));
    } else {
      setPainPoints([...painPoints, id]);
    }
  };

  const handleNextStep = () => {
    if (step < 3) setStep(step + 1);
  };

  const handlePrevStep = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleSubmitBrief = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 1200);
  };

  const handleResetForm = () => {
    setStep(1);
    setPainPoints([]);
    setBudget('Enterprise Scope (Above ₦10M)');
    setTimeline('1 - 3 Months Optimal');
    setFullName('');
    setEmail('');
    setPhone('');
    setBriefDescription('');
    setSubmitted(false);
  };

  // Generate automated diagnostic insights based on selected pain points
  const getDiagnosticInsights = () => {
    const insights: string[] = [];
    if (painPoints.includes('latency')) {
      insights.push('Query speedups: We configure distributed Redis caches and optimized master-replica PostgreSQL schemas to reduce database lookup lags to less than 180ms.');
    }
    if (painPoints.includes('manual')) {
      insights.push('Deployments strategy: We introduce fully automated Blue/Green Kubernetes pipeline scripts with 100% automated integrity verification tests to eliminate downtime.');
    }
    if (painPoints.includes('vulnerabilities')) {
      insights.push('Security auditing: We enforce NDPR/ISO zero-trust protocols, run robust OWASP penetrations, and configure multi-tenant secret isolations through Vault.');
    }
    if (painPoints.includes('overhead')) {
      insights.push('Intelligent Process Sync: We deploy Gemini SDK summarizers and AI ticket parsers to streamline customer queues automatically, cutting labor overhead counters by 14,000+ hours yearly.');
    }
    if (painPoints.includes('responsive')) {
      insights.push('Interactive Mobile Client: We design tailored, responsive React solutions with streamlined touch actions and high contrast styles that load instantly on low-frequency local regions.');
    }
    if (insights.length === 0) {
      insights.push('Overall optimization: Zurich Technologies operates with standard delivery frameworks since 2007. We will architect modern cloud architectures tailored directly to your specific industrial category.');
    }
    return insights;
  };

  return (
    <div id="contact-us-details" className="p-1 rounded-2xl bg-slate-100 border border-slate-200/80 text-left shadow-xl font-sans">
      <div className="bg-white rounded-xl p-6 sm:p-8 space-y-6">
        
        {/* Contact/RFP Top Title Banner */}
        <div className="flex justify-between items-start border-b border-slate-100 pb-5">
          <div className="space-y-1">
            <span className="bg-blue-50 text-blue-600 border border-blue-100 text-[10px] font-mono font-bold px-2.5 py-1 rounded-md uppercase tracking-wider inline-block">
              Procurement & Inquiry
            </span>
            <h3 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
              Get in Touch & Request Quotation
            </h3>
            <p className="text-xs text-slate-500">
              Submit your corporate blueprint requirements. Let our certified specialists analyze your pain points and propose optimal timelines.
            </p>
          </div>
          {onClose && (
            <button
              onClick={onClose}
              className="text-slate-505 text-slate-600 hover:text-slate-900 border border-slate-200 hover:border-slate-350 bg-slate-50 p-1.5 rounded-lg text-xs cursor-pointer transition-colors font-mono"
            >
              [Close]
            </button>
          )}
        </div>

        {/* If Submitted Success Screen */}
        {submitted ? (
          <div className="space-y-6 text-center py-8">
            <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-650 text-emerald-600 flex items-center justify-center mx-auto border border-emerald-100">
              <CheckCircle className="w-8 h-8 font-light" />
            </div>

            <div className="space-y-2">
              <h4 className="text-slate-900 font-bold text-lg">Detailed Project Brief Submitted!</h4>
              <p className="text-sm text-slate-600 leading-relaxed max-w-md mx-auto">
                Thank you, <strong className="text-slate-800">{fullName}</strong>. Your technical parameters have been registered. A certified project manager in Abuja will review your brief in detail.
              </p>
            </div>

            {/* Simulated Live Diagnostic Output Box */}
            <div className="bg-slate-50 border border-slate-200 p-5 rounded-xl text-left max-w-lg mx-auto space-y-3.5 shadow-inner">
              <span className="text-[10px] text-blue-600 font-mono tracking-wider font-bold uppercase block">
                Immediate Diagnostic Solution
              </span>
              <ul className="space-y-2.5">
                {getDiagnosticInsights().map((insight, idx) => (
                  <li key={idx} className="text-xs text-slate-650 leading-relaxed pl-4 border-l-2 border-blue-600 font-light font-sans text-slate-650 text-slate-600">
                    {insight}
                  </li>
                ))}
              </ul>
              <div className="pt-2 text-[10px] text-slate-400 font-mono">
                TELEMETRY PREP: Ticket #{Math.floor(Math.random() * 89999 + 10000)} generated • Expected SLA response within 4 hours.
              </div>
            </div>

            <button
              onClick={handleResetForm}
              className="px-6 py-2.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-xs font-mono font-bold uppercase tracking-wider text-white transition-colors mx-auto cursor-pointer"
            >
              Submit Another Inquiry / Reset Form
            </button>
          </div>
        ) : (
          // Main RFP Wizard Form
          <form onSubmit={handleSubmitBrief} className="space-y-6">
            
            {/* Step 1: Diagnose Pain points */}
            {step === 1 && (
              <div className="space-y-4">
                <div className="flex justify-between items-center text-xs text-slate-500 font-mono border-b border-slate-100 pb-2 mb-2">
                  <span className="uppercase tracking-wider font-bold">Step 1: System Diagnostic Indicators</span>
                  <span>(Multi-select)</span>
                </div>
                
                <p className="text-xs text-slate-600">Select any operational bottlenecks or technical objectives your company is currently matching:</p>
                
                <div className="space-y-2.5 pt-1">
                  {PAIN_POINT_ITEMS.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleTogglePainPoint(item.id)}
                      className={`w-full p-3.5 rounded-xl border text-left transition-all flex items-center justify-between cursor-pointer ${
                        painPoints.includes(item.id)
                          ? 'bg-blue-50/50 border-blue-500 text-blue-900'
                          : 'bg-slate-50/30 border-slate-200 text-slate-500 hover:border-slate-350 hover:text-slate-700'
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        <div className={`w-4 h-4 rounded border flex items-center justify-center ${painPoints.includes(item.id) ? 'border-blue-500 bg-blue-50' : 'border-slate-300'}`}>
                          {painPoints.includes(item.id) && <div className="w-2 h-2 bg-blue-600 rounded-sm" />}
                        </div>
                        <span className="text-xs font-semibold">{item.label}</span>
                      </div>
                      <span className="text-[9px] font-mono uppercase text-slate-500 px-1.5 py-0.5 rounded bg-white border border-slate-200 shadow-sm">
                        {item.category}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Step 2: Project Scope Parameters */}
            {step === 2 && (
              <div className="space-y-5">
                <div className="flex justify-between items-center text-xs text-slate-500 font-mono border-b border-slate-100 pb-2 mb-2">
                  <span className="uppercase tracking-wider font-bold">Step 2: Parameters & Schedules</span>
                  <span>Standard metrics</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-left">
                  {/* Budget Ranges */}
                  <div className="space-y-2">
                    <label className="text-[10px] text-slate-400 uppercase font-mono tracking-wider font-semibold block">Target Project Budget Range</label>
                    <div className="space-y-2">
                      {[
                        'Enterprise Scope (Above ₦10M)',
                        'Mid-Scale Framework (₦3M - ₦10M)',
                        'Standard Pilot (Below ₦3M)'
                      ].map((b) => (
                        <button
                          key={b}
                          type="button"
                          onClick={() => setBudget(b)}
                          className={`w-full p-3 rounded-xl border text-xs text-left transition-colors cursor-pointer ${
                            budget === b
                              ? 'bg-blue-50 border-blue-500 text-blue-900 font-semibold'
                              : 'bg-slate-50/50 border-slate-200 text-slate-500 hover:border-slate-350'
                          }`}
                        >
                          {b}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Timelines selection */}
                  <div className="space-y-2">
                    <label className="text-[10px] text-slate-400 uppercase font-mono tracking-wider font-semibold block">Desired Launch Timeline</label>
                    <div className="space-y-2">
                      {[
                        'Immediate (Under 1 Month)',
                        '1 - 3 Months Optimal',
                        'Flexible / Enterprise Roadmap'
                      ].map((t) => (
                        <button
                          key={t}
                          type="button"
                          onClick={() => setTimeline(t)}
                          className={`w-full p-3 rounded-xl border text-xs text-left transition-colors cursor-pointer ${
                            timeline === t
                              ? 'bg-blue-50 border-blue-500 text-blue-900 font-semibold'
                              : 'bg-slate-50/50 border-slate-200 text-slate-500 hover:border-slate-350'
                          }`}
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

              </div>
            )}

            {/* Step 3: Lead Diagnostics & Text details */}
            {step === 3 && (
              <div className="space-y-4">
                <div className="flex justify-between items-center text-xs text-slate-500 font-mono border-b border-slate-100 pb-2 mb-2">
                  <span className="uppercase tracking-wider font-bold">Step 3: Lead Credentials & Notes</span>
                  <span>Secure Submission</span>
                </div>

                {/* Input Fields Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-left">
                   <div className="space-y-1">
                    <label className="text-[10px] text-slate-400 uppercase font-mono tracking-wider font-semibold block">Your Name</label>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="e.g. Chief Chinedu"
                      className="w-full bg-slate-50 border border-slate-200 text-xs text-slate-800 rounded-lg p-3 outline-none focus:border-blue-500 transition-colors"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] text-slate-400 uppercase font-mono tracking-wider font-semibold block">Corporate Email</label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="chin@company.com"
                      className="w-full bg-slate-50 border border-slate-200 text-xs text-slate-800 rounded-lg p-3 outline-none focus:border-blue-500 transition-colors"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] text-slate-400 uppercase font-mono tracking-wider font-semibold block">Active Phone Number</label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+234..."
                      className="w-full bg-slate-50 border border-slate-200 text-xs text-slate-800 rounded-lg p-3 outline-none focus:border-blue-500 transition-colors"
                    />
                  </div>
                </div>

                {/* Text Description brief */}
                <div className="space-y-1 text-left">
                  <label className="text-[10px] text-slate-400 uppercase font-mono tracking-wider font-semibold block">Tell us about your project brief or custom bottlenecks...</label>
                  <textarea
                    rows={4}
                    value={briefDescription}
                    onChange={(e) => setBriefDescription(e.target.value)}
                    placeholder="Describe specific features needed, integrations required, or legacy problems to solve..."
                    className="w-full bg-slate-50 border border-slate-200 text-xs text-slate-800 rounded-lg p-3 outline-none focus:border-blue-500 transition-colors resize-none"
                  />
                </div>

              </div>
            )}

            {/* Bottom Actions Menu Row */}
            <div className="flex justify-between items-center pt-4 border-t border-slate-100 text-xs font-mono">
              <div>
                {step > 1 ? (
                  <button
                    type="button"
                    onClick={handlePrevStep}
                    className="px-4 py-2 border border-slate-200 rounded-lg bg-white text-slate-600 hover:text-slate-900 hover:bg-slate-50 cursor-pointer transition-colors"
                  >
                    Back
                  </button>
                ) : (
                  <span className="text-slate-400">Scope Step 1 of 3</span>
                )}
              </div>

              <div className="flex space-x-2">
                {step < 3 ? (
                  <button
                    type="button"
                    onClick={handleNextStep}
                    className="px-5 py-2 rounded-lg bg-slate-900 border border-slate-950 text-white cursor-pointer transition-all hover:bg-slate-800"
                  >
                    Next Step
                  </button>
                ) : (
                  <button
                    type="submit"
                    disabled={submitting}
                    className="px-5 py-2.5 rounded-lg bg-blue-600 font-bold hover:bg-blue-700 text-white cursor-pointer transition-colors flex items-center space-x-2 active:scale-95 shadow-lg shadow-blue-200"
                  >
                    {submitting ? (
                      <>
                        <RefreshCw className="w-3.5 h-3.5 text-white animate-spin" />
                        <span>Analyzing Brief...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-3.5 h-3.5 text-white" />
                        <span>Send RFP Requirements</span>
                      </>
                    )}
                  </button>
                )}
              </div>
            </div>

          </form>
        )}

      </div>
    </div>
  );
}

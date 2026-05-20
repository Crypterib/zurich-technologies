import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Cpu, Copy, Check, Users, ShieldAlert, Award, FileText, Download, Play, HelpCircle, Briefcase, RefreshCw, Layers } from 'lucide-react';

interface InteractiveEstimatorProps {
  initialService?: string;
  onClose?: () => void;
}

export default function InteractiveEstimator({ initialService, onClose }: InteractiveEstimatorProps) {
  // Config States
  const [industry, setIndustry] = useState('Financial Services / FinTech');
  const [service, setService] = useState(initialService || 'Custom Software & Application Development');
  const [cloudProvider, setCloudProvider] = useState('GCP (Google Cloud)');
  const [securityLevel, setSecurityLevel] = useState('Enterprise Zero-Trust (OWASP + ISO 27001)');
  const [userScale, setUserScale] = useState(50000); // custom slider
  const [slaTier, setSlaTier] = useState('Tier-1 Express (24/7 with 1hr SLA)');
  
  // Presentation Dynamic Values computed reactive
  const [timeline, setTimeline] = useState('8-12 Weeks');
  const [roiStat, setRoiStat] = useState('3.4x faster releases');
  const [assignedTeam, setAssignedTeam] = useState<string[]>([]);
  const [copied, setCopied] = useState(false);

  // Auto-allocate calculations on configuration change
  useEffect(() => {
    // Timeline calculation based on services & user constraints
    let minWeeks = 6;
    let maxWeeks = 10;

    if (service.includes('AI') || service.includes('Custom Software')) {
      minWeeks += 3;
      maxWeeks += 4;
    }
    if (userScale > 200000) {
      minWeeks += 2;
      maxWeeks += 2;
    }
    if (securityLevel.includes('Enterprise')) {
      minWeeks += 1;
      maxWeeks += 2;
    }
    setTimeline(`${minWeeks}-${maxWeeks} Weeks`);

    // ROI Dynamic label
    if (service.includes('AI')) {
      setRoiStat('14,000+ Human Hours saved annually');
    } else if (service.includes('DevOps') || service.includes('Cloud')) {
      setRoiStat('42% reduction in Multi-Cloud Hosting cost');
    } else if (service.includes('Cybersecurity')) {
      setRoiStat('0 Core vulnerability exposures verified');
    } else if (service.includes('Web & Mobile')) {
      setRoiStat('45% increase in citizens task submission rate');
    } else {
      setRoiStat('3.4x faster business operations cycles');
    }

    // Assign team dynamically
    const engineers = ['Ahmad Musa (Sr. Backend Specialist)'];
    if (service.includes('DevOps') || service.includes('Cloud') || userScale > 100000) {
      engineers.push('Emmanuel David (Sr. Infrastructure Lead)');
    }
    if (service.includes('Web & Mobile') || service.includes('AI') || industry.includes('FinTech')) {
      engineers.push('Khalid Mahmud (UI/UX Expert Architect)');
    }
    setAssignedTeam(engineers);

  }, [industry, service, cloudProvider, securityLevel, userScale, slaTier]);

  // Generate markdown client proposal
  const generateProposalMarkdown = () => {
    return `# ZURICH TECHNOLOGIES LTD - PROPOSAL OUTLINE
Prepared for: Lead Sponsor / Client Diagnostic Portal
Reference Sector: ${industry}
Current Date: 2026-05-19
--------------------------------------------------

1. EXECUTIVE SYSTEM SUMMARY
We recommend implementing a custom technical strategy targeting "${service}" optimized for ${industry} demands. The server environments will rely on ${cloudProvider} with an target scalability ceiling representing over ${userScale.toLocaleString()} active concurrent users.

2. SECURITY & COMPLIANCE ARCHITECTURE
- Core Standard: ${securityLevel}
- Deployment Region: Abuja Municipal Network & Global Host Sync
- Audit readiness: ISO-27001 zero-trust verification pipelines

3. CORE DELIVERABLE MILESTONES
- Phase 1 (Weeks 1-2): High-fidelity architectural mapping, UX prototyping, database schema draft.
- Phase 2 (Weeks 3-6): Core high-concurrency engine build, microservices deployment.
- Phase 3 (Weeks 7-9): Penetration security audit, high load performance tuning, user accepts framework.
- Phase 4 (Weeks 10+): Abuja local network deployment, live rollout, post-release active diagnostics.

4. TASK FORCE ALLOCATION
Your specialized project will be engineered by:
${assignedTeam.map(t => `- ${t}`).join('\n')}

5. SLA & ACTIVE MAINTENANCE
- SLA Level: ${slaTier}
- Projected System Growth Improvement: ${roiStat}
- Target Platform Core Uptime: 99.99% active runtime guaranteed

Generated autonomously by Zurich Technologies Reference Board. Abiding strictly by local NDPR regulations since 2007.`;
  };

  const handleCopyText = () => {
    navigator.clipboard.writeText(generateProposalMarkdown());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div id="blueprint-estimator" className="p-1 rounded-2xl bg-slate-100 border border-slate-200/80 text-left shadow-xl font-sans">
      <div className="bg-white rounded-xl p-6 sm:p-8 space-y-8">
        
        {/* Estimator Header */}
        <div className="flex justify-between items-start border-b border-slate-100 pb-6">
          <div className="space-y-1">
            <span className="bg-blue-50 text-blue-600 border border-blue-100 text-[10px] font-mono font-bold px-2.5 py-1 rounded-md uppercase tracking-wider inline-block">
              Interactive Diagnostic Tool
            </span>
            <h3 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
              Project Blueprint & Estimator
            </h3>
            <p className="text-xs text-slate-500">
              Select parameters to design your optimized architecture, see dynamic timelines, and generate a customized procurement outline instantly.
            </p>
          </div>
          {onClose && (
            <button
              onClick={onClose}
              className="text-slate-600 hover:text-slate-900 border border-slate-200 hover:border-slate-300 bg-slate-50 p-1.5 rounded-lg text-xs cursor-pointer transition-colors font-mono"
            >
              [Close]
            </button>
          )}
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Controls - Left (7 columns) */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Row 1: Industry & Service Type */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2 text-left">
                <label className="text-xs text-slate-500 font-mono tracking-wider font-semibold block uppercase">
                  Industry / Sector
                </label>
                <select
                  value={industry}
                  onChange={(e) => setIndustry(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 text-xs text-slate-800 rounded-xl p-3 outline-none focus:border-blue-500 transition-colors cursor-pointer"
                >
                  <option>Financial Services / FinTech</option>
                  <option>Logistics & Manufacturing</option>
                  <option>Oil & Gas Operations</option>
                  <option>Public Sector / Abuja Municipal Area Agency</option>
                  <option>Retail & Premium E-Commerce</option>
                </select>
              </div>

              <div className="space-y-2 text-left">
                <label className="text-xs text-slate-500 font-mono tracking-wider font-semibold block uppercase">
                  Primary Technology Specialism
                </label>
                <select
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 text-xs text-slate-800 rounded-xl p-3 outline-none focus:border-blue-500 transition-colors cursor-pointer"
                >
                  <option>Custom Software & Application Development</option>
                  <option>Cloud Solutions & DevOps Transformation</option>
                  <option>Web & Mobile Application Development</option>
                  <option>Cybersecurity & Advanced IT Audit</option>
                  <option>AI, Data Science & Process Automation</option>
                  <option>IT Consulting & Digital Strategy Architecture</option>
                </select>
              </div>
            </div>

            {/* Row 2: Cloud Host & Security Compliance */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2 text-left">
                <label className="text-xs text-slate-500 font-mono tracking-wider font-semibold block uppercase">
                  Target Infrastructure Provider
                </label>
                <select
                  value={cloudProvider}
                  onChange={(e) => setCloudProvider(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 text-xs text-slate-800 rounded-xl p-3 outline-none focus:border-blue-500 transition-colors cursor-pointer"
                >
                  <option>GCP (Google Cloud)</option>
                  <option>AWS (Amazon Web Services)</option>
                  <option>Private Secure On-Premises Server</option>
                  <option>Hybrid Multi-Cloud Cluster</option>
                </select>
              </div>

              <div className="space-y-2 text-left">
                <label className="text-xs text-slate-500 font-mono tracking-wider font-semibold block uppercase">
                  Security Compliance Level
                </label>
                <select
                  value={securityLevel}
                  onChange={(e) => setSecurityLevel(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 text-xs text-slate-800 rounded-xl p-3 outline-none focus:border-blue-500 transition-colors cursor-pointer"
                >
                  <option>Enterprise Zero-Trust (OWASP + ISO 27001)</option>
                  <option>NDPR / Local Compliance Focus (Abuja/Nigeria Audit)</option>
                  <option>Standard Cloud Hardened Security Policy</option>
                </select>
              </div>
            </div>

            {/* Scale Slider */}
            <div className="space-y-3 bg-slate-50 p-4 rounded-xl border border-slate-250/60 border-slate-200 text-left">
              <div className="flex justify-between text-xs text-slate-500 font-mono">
                <span className="uppercase font-semibold tracking-wider">Estimated System User Scale</span>
                <span className="text-blue-600 font-extrabold">{userScale.toLocaleString()} users</span>
              </div>
              <input
                type="range"
                min="1000"
                max="1000000"
                step="5000"
                value={userScale}
                onChange={(e) => setUserScale(Number(e.target.value))}
                className="w-full accent-blue-600 cursor-pointer h-1.5 bg-slate-200 rounded-lg appearance-none"
              />
              <div className="flex justify-between text-[10px] text-slate-400 font-mono">
                <span>1,000 users</span>
                <span>500,000 users</span>
                <span>1,000,000+ (Maitama Core Hub Node)</span>
              </div>
            </div>

            {/* SLA Tiers */}
            <div className="space-y-2 text-left">
              <label className="text-xs text-slate-500 font-mono tracking-wider font-bold block uppercase">
                Assurance & Custom Maintenance SLA
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  'Tier-1 Express (24/7 with 1hr SLA)',
                  'Standard Technical Support SLAs (Business Hours)'
                ].map((tier) => (
                  <button
                    key={tier}
                    type="button"
                    onClick={() => setSlaTier(tier)}
                    className={`p-3 rounded-xl text-xs font-semibold text-left transition-all border cursor-pointer ${
                      slaTier === tier
                        ? 'bg-blue-50/50 border-blue-500 text-blue-700'
                        : 'bg-slate-50/50 border-slate-200 text-slate-500 hover:border-slate-350 hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-center space-x-2">
                      <div className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center ${slaTier === tier ? 'border-blue-500' : 'border-slate-300'}`}>
                        {slaTier === tier && <div className="w-1.5 h-1.5 rounded-full bg-blue-600" />}
                      </div>
                      <span className="font-sans font-semibold">{tier.split('(')[0]}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

          </div>

          {/* Results Analytics - Right (5 columns) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Metric Board Card */}
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-5">
              
              <div className="flex items-center space-x-2 text-left">
                <Layers className="w-4 h-4 text-blue-600" />
                <span className="text-xs uppercase font-mono tracking-wider text-slate-500 font-bold">
                  ZurichTech Recommendations
                </span>
              </div>

              {/* Stat 1: Build Duration */}
              <div className="flex justify-between items-center py-2.5 border-b border-slate-200">
                <span className="text-xs text-slate-500 font-mono">Build Duration</span>
                <span className="text-xs font-extrabold text-slate-800 bg-white px-3 py-1 rounded-md border border-slate-200/80 shadow-sm font-mono">
                  {timeline}
                </span>
              </div>

              {/* Stat 2: Allocated Engineers */}
              <div className="space-y-2 py-2.5 border-b border-slate-200 text-xs text-left">
                <span className="text-slate-500 font-mono font-semibold block">Specialized Project Personnel</span>
                <div className="space-y-1.5">
                  {assignedTeam.map((eng, idx) => (
                    <div key={idx} className="flex items-center justify-between text-slate-700 bg-white p-2.5 rounded-lg border border-slate-150 border-slate-100 shadow-sm">
                      <div className="flex items-center space-x-2">
                        <Users className="w-3.5 h-3.5 text-blue-600" />
                        <span className="text-[11px] font-semibold">{eng.split('(')[0]}</span>
                      </div>
                      <span className="text-[9px] font-mono text-slate-500 bg-slate-50 px-1.5 py-0.5 rounded border border-slate-200 shadow-inner">
                        {eng.includes('Backend') ? 'Leader' : eng.includes('Infrastructure') ? 'Infra' : 'Design'}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Stat 3: Guaranteed ROI projection */}
              <div className="space-y-1 py-1 text-left">
                <span className="text-[9px] text-slate-400 uppercase font-mono tracking-widest block font-bold">Projected Efficiency SLA Gain</span>
                <span className="text-sm font-bold text-emerald-600 font-mono block">
                  {roiStat}
                </span>
              </div>

            </div>

            {/* Instant Proposal Document Header Card */}
            <div className="bg-slate-50/50 border border-slate-200 rounded-xl p-4 space-y-4">
              <div className="flex justify-between items-center text-xs text-left">
                <div className="flex items-center space-x-2">
                  <FileText className="w-4 h-4 text-blue-650 text-blue-600" />
                  <span className="text-slate-700 font-bold font-sans">Proposal Generated</span>
                </div>
                <button
                  onClick={handleCopyText}
                  className="flex items-center space-x-1.5 py-1 px-2.5 rounded-lg text-[10px] bg-white hover:bg-slate-50 text-slate-650 text-slate-700 hover:text-slate-900 border border-slate-200 cursor-pointer transition-colors shadow-sm"
                >
                  {copied ? (
                    <>
                      <Check className="w-3 h-3 text-emerald-500" />
                      <span className="text-emerald-500 font-bold font-mono">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3 text-blue-600" />
                      <span className="font-mono">Copy Outline</span>
                    </>
                  )}
                </button>
              </div>

              {/* Preview block code */}
              <div className="bg-slate-900 border border-slate-950 rounded-xl p-3.5 h-40 overflow-y-auto text-[10px] font-mono whitespace-pre-wrap text-slate-300 text-left leading-relaxed shadow-inner">
                {generateProposalMarkdown()}
              </div>

              {/* Tender helper advice */}
              <div className="text-[10px] text-slate-400 italic text-left leading-relaxed">
                *Zurich Technologies standard templates have delivered over 250 verified project specifications under similar parameter ranges. Feel free to copy this structural outline to include in your internal technical bidding guidelines.
              </div>

            </div>

          </div>

        </div>

      </div>
    </div>
  );
}

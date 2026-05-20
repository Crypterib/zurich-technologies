import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Award, Check, BarChart, HardDrive, Shield } from 'lucide-react';
import { CASE_STUDIES } from '../data/mockData';

export default function CaseStudies() {
  const [activeId, setActiveId] = useState('case-dangote');
  const activeCase = CASE_STUDIES.find(cs => cs.id === activeId) || CASE_STUDIES[0];

  return (
    <section id="testimonials" className="py-24 bg-white border-t border-slate-200/60 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center space-x-2 text-blue-600 bg-blue-50 border border-blue-100 rounded-full px-3 py-1 text-xs font-mono font-bold tracking-widest uppercase">
            <Award className="w-4 h-4 text-blue-600 animate-spin-slow" />
            <span>Success Indicators & Case Studies</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight text-center">
            Our Proven Local and National Track Record
          </h2>
          <p className="text-slate-500 font-sans leading-relaxed text-sm sm:text-base text-center">
            Exploring core digital migrations and enterprise products successfully architected and audited by our executive developers.
          </p>
        </div>

        {/* Master Details Content Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch text-left">
          
          {/* Index Selector Column - Left (4 Columns) */}
          <div className="lg:col-span-4 space-y-3">
            {CASE_STUDIES.map((study) => (
              <button
                key={study.id}
                onClick={() => setActiveId(study.id)}
                className={`w-full p-4.5 rounded-xl border text-left flex flex-col justify-between transition-all cursor-pointer relative ${
                  activeId === study.id
                    ? 'bg-slate-50 border-blue-500 border-l-4 text-slate-900 shadow-md'
                    : 'bg-white border-slate-200 border-l-4 border-l-transparent text-slate-500 hover:text-slate-800 hover:bg-slate-50/50 hover:shadow-sm'
                }`}
              >
                <div className="text-[10px] font-mono uppercase tracking-widest text-slate-400 mb-1 leading-none">
                  {study.industry}
                </div>
                <h4 className="font-bold text-sm text-slate-800 leading-snug">
                  {study.client}
                </h4>
                <div className="flex justify-between items-center mt-3 text-[10px] font-mono text-blue-600 leading-none">
                  <span>DEPLOYED SUCCESS</span>
                  <span className="font-bold">{study.results[0].stat} Improvement</span>
                </div>
              </button>
            ))}
          </div>

          {/* Active Study Showcase Display Card - Right (8 Columns) */}
          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeId}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="bg-slate-50 border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6 flex flex-col justify-between shadow-sm h-full text-left"
              >
                
                {/* Subject Details Header */}
                <div className="space-y-3.5 text-left">
                  <div className="flex flex-wrap justify-between items-center gap-2">
                    <span className="bg-blue-50 text-blue-600 border border-blue-100 text-[10px] font-mono font-bold px-2.5 py-1 rounded-md uppercase tracking-wider">
                      {activeCase.industry}
                    </span>
                    <span className="text-[10px] font-mono text-slate-400 block h-full">Client Ref Code: #{activeId.toUpperCase()}</span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight leading-snug">
                    {activeCase.title}
                  </h3>
                  <div className="h-0.5 bg-gradient-to-r from-blue-500 to-slate-200 w-24" />
                </div>

                {/* Scope of deployment description */}
                <div className="space-y-4 text-left">
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase font-mono tracking-widest block font-bold mb-1">The Challenge</span>
                    <p className="text-slate-600 text-sm leading-relaxed font-light font-sans">
                      {activeCase.challenge}
                    </p>
                  </div>

                  <div>
                    <span className="text-[10px] text-slate-400 uppercase font-mono tracking-widest block font-bold mb-1">Our Solution</span>
                    <p className="text-slate-600 text-sm leading-relaxed font-light font-sans">
                      {activeCase.solution}
                    </p>
                  </div>

                  {/* Tech specs list */}
                  <div className="space-y-2">
                    <span className="text-[10px] text-slate-400 uppercase font-mono tracking-widest block font-bold">Delivered Environment Stack</span>
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {activeCase.techTags.map((tag) => (
                        <span key={tag} className="text-xs bg-white text-slate-600 font-mono border border-slate-200 py-1 px-3 rounded-md shadow-sm">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Before vs After stats bar */}
                  <div className="p-4 bg-white border border-slate-200 rounded-xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 shadow-inner text-left">
                    <div className="space-y-0.5">
                      <span className="text-[9px] uppercase font-mono tracking-wider text-slate-400 block font-bold">Telemetry Improvement Target</span>
                      <span className="text-xs font-bold text-slate-850 text-slate-800 font-sans block">{activeCase.beforeVsAfter.metric}</span>
                    </div>
                    <div className="flex gap-4 text-xs font-mono">
                      <div>
                        <span className="text-slate-400 block text-[9px] uppercase leading-none">Before</span>
                        <span className="text-red-500 line-through font-bold">{activeCase.beforeVsAfter.before}</span>
                      </div>
                      <div className="w-px h-8 bg-slate-200" />
                      <div>
                        <span className="text-slate-400 block text-[9px] uppercase leading-none">After</span>
                        <span className="text-emerald-600 font-bold">{activeCase.beforeVsAfter.after}</span>
                      </div>
                      <div className="w-px h-8 bg-slate-200" />
                      <div>
                        <span className="text-slate-400 block text-[9px] uppercase leading-none">Gain</span>
                        <span className="text-blue-600 font-bold">+{activeCase.beforeVsAfter.percentImprovement}%</span>
                      </div>
                    </div>
                  </div>

                </div>

                {/* Metrics Grid Block */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-slate-200 text-left">
                  {activeCase.results.map((met, idx) => (
                    <div key={idx} className="bg-white border border-slate-200 p-4 rounded-xl text-center shadow-inner space-y-1">
                      <span className="text-blue-600 font-extrabold text-xl sm:text-2xl tracking-tight block font-mono">
                        {met.stat}
                      </span>
                      <span className="text-slate-400 font-mono text-[9px] uppercase tracking-wider block leading-tight font-medium">
                        {met.label}
                      </span>
                    </div>
                  ))}
                </div>

              </motion.div>
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}

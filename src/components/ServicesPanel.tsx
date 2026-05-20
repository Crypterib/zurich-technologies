import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Code, Cloud, Laptop, ShieldAlert, Cpu, HardDrive, ArrowRight, Sparkles, Check } from 'lucide-react';
import { SERVICES } from '../data/mockData';

interface ServicesPanelProps {
  onSelectService: (serviceTitle: string) => void;
  onOpenEstimator: () => void;
}

export default function ServicesPanel({ onSelectService, onOpenEstimator }: ServicesPanelProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', 'Software Development', 'Cloud Solutions & DevOps', 'Web & Mobile App Development', 'Cybersecurity & IT Audit', 'AI, Data Science & Automation'];

  const filteredServices = selectedCategory === 'All' 
    ? SERVICES 
    : SERVICES.filter(s => s.category.toLowerCase().includes(selectedCategory.split(' & ')[0].split(' ')[0].toLowerCase()));

  // Map service IDs to decorative icons using the premium theme blue accent
  const getServiceIcon = (id: string) => {
    switch (id) {
      case 'srv-1': return <Code className="w-6 h-6 text-blue-600" />;
      case 'srv-2': return <Cloud className="w-6 h-6 text-blue-600" />;
      case 'srv-3': return <Laptop className="w-6 h-6 text-blue-600" />;
      case 'srv-4': return <ShieldAlert className="w-6 h-6 text-blue-600" />;
      case 'srv-5': return <Cpu className="w-6 h-6 text-blue-600" />;
      default: return <HardDrive className="w-6 h-6 text-blue-600" />;
    }
  };

  return (
    <section id="services" className="py-24 bg-white border-t border-slate-200/60 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center space-x-2 text-blue-600 bg-blue-50 border border-blue-100 rounded-full px-3 py-1 text-xs font-mono font-bold tracking-widest uppercase">
            <Sparkles className="w-4 h-4 text-blue-600 animate-spin-slow" />
            <span>Core Competencies</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Innovative IT Solutions & Digital Services
          </h2>
          <p className="text-slate-500 text-sm sm:text-base font-sans leading-relaxed">
            We solve global technology challenges with enterprise-grade solutions designed for performance, built with bulletproof security, and optimized for speed.
          </p>
        </div>

        {/* Filter Category Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-lg text-xs font-semibold tracking-wide font-mono transition-all cursor-pointer border ${
                selectedCategory === cat
                  ? 'bg-blue-600 text-white border-blue-600 shadow-md shadow-blue-200/50'
                  : 'bg-slate-50 text-slate-600 border-slate-200 hover:text-blue-600 hover:bg-slate-100'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Services Showcase Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 text-left">
          <AnimatePresence mode="popLayout">
            {filteredServices.map((service, idx) => (
              <motion.div
                key={service.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="bg-white border border-slate-100 rounded-2xl p-6.5 flex flex-col justify-between hover:border-blue-500/25 hover:shadow-xl hover:shadow-slate-100/80 transition-all relative group shadow-sm"
              >
                {/* Visual Accent Corner */}
                <span className="absolute top-0 right-0 w-8 h-8 rounded-tr-2xl bg-slate-50 border-b border-l border-slate-100 text-[10px] font-mono font-black text-slate-400 flex items-center justify-center select-none group-hover:text-blue-600 group-hover:border-blue-500/20 transition-colors">
                  {`0${idx + 1}`}
                </span>

                <div className="space-y-5">
                  {/* Icon & Category */}
                  <div className="flex items-center space-x-3.5">
                    <div className="w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center border border-slate-100/80 group-hover:bg-blue-50 group-hover:border-blue-100 transition-colors shadow-inner">
                      {getServiceIcon(service.id)}
                    </div>
                    <div>
                      <span className="text-[10px] uppercase font-mono tracking-widest text-blue-600 block font-bold">
                        {service.complexity} Level
                      </span>
                      <span className="text-[11px] text-slate-400 font-mono block truncate max-w-[200px]">
                        {service.category}
                      </span>
                    </div>
                  </div>

                  {/* Title & Description */}
                  <div className="space-y-2">
                    <h3 className="text-lg font-bold text-slate-900 group-hover:text-blue-600 transition-colors leading-snug">
                      {service.title}
                    </h3>
                    <p className="text-slate-500 text-sm leading-relaxed font-light">
                      {service.description}
                    </p>
                  </div>

                  {/* Bullet Highlights */}
                  <ul className="space-y-1.5 pt-2">
                    {service.features.map((feat, i) => (
                      <li key={i} className="flex items-start text-xs text-slate-600">
                        <Check className="w-3.5 h-3.5 text-emerald-500 mr-2 mt-0.5 shrink-0" />
                        <span className="leading-tight font-medium">{feat}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Technology Tech Tags */}
                  <div className="flex flex-wrap gap-1.5 pt-3">
                    {service.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="bg-slate-50 text-slate-500 text-[10px] font-mono px-2 py-0.5 rounded border border-slate-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Bottom Stats & Trigger Action */}
                <div className="mt-8 pt-4 border-t border-slate-150 border-slate-100 flex justify-between items-center text-xs">
                  <div className="flex flex-col text-left font-sans">
                    <span className="text-[9px] font-mono text-slate-400 uppercase tracking-wider">Verified Metric</span>
                    <span className="text-xs font-bold font-mono text-emerald-600">{service.successMetric}</span>
                  </div>
                  
                  <button
                    onClick={() => {
                      onSelectService(service.title);
                      onOpenEstimator();
                    }}
                    className="flex items-center space-x-1.5 py-1.5 px-3 rounded-lg bg-slate-50 text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors border border-slate-200 group-hover:border-blue-500/30 cursor-pointer shadow-sm"
                  >
                    <span>Configure App</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>

              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Lead Generation Bottom Ticker */}
        <div className="mt-16 p-8 rounded-2xl bg-gradient-to-r from-slate-900 to-slate-800 border border-slate-800 flex flex-col md:flex-row justify-between items-center gap-6 shadow-xl">
          <div className="text-left space-y-1 max-w-2xl">
            <h4 className="text-white font-bold text-lg">Looking for a custom tailor-made technology solution?</h4>
            <p className="text-slate-300 text-sm">
              Launch our interactive estimator to select customized server stacks, safety levels, and get your instant proposal outline immediately.
            </p>
          </div>
          <button
            onClick={onOpenEstimator}
            className="w-full md:w-auto px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs font-mono uppercase tracking-wider transition-all cursor-pointer shrink-0 shadow-lg shadow-blue-900/40"
          >
            Configure My Project Stack
          </button>
        </div>

      </div>
    </section>
  );
}

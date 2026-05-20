import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, 
  UserCheck, 
  Cpu, 
  ShieldCheck, 
  ArrowRight, 
  Mail, 
  Phone, 
  MapPin, 
  BookOpen, 
  Terminal, 
  Star, 
  ChevronRight, 
  Briefcase, 
  ChevronDown 
} from 'lucide-react';

// Subcomponents
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ServicesPanel from './components/ServicesPanel';
import InteractiveEstimator from './components/InteractiveEstimator';
import ArchitectureSandbox from './components/ArchitectureSandbox';
import CaseStudies from './components/CaseStudies';
import TeamDashboard from './components/TeamDashboard';
import ConsultationRFP from './components/ConsultationRFP';
import Footer from './components/Footer';

// Data
import { PILLARS, TESTIMONIALS, BLOG_POSTS } from './data/mockData';

export default function App() {
  const [isEstimatorOpen, setIsEstimatorOpen] = useState(false);
  const [isRfpOpen, setIsRfpOpen] = useState(false);
  const [selectedServiceForEstimator, setSelectedServiceForEstimator] = useState('');

  const handleOpenEstimatorWithService = (serviceTitle: string) => {
    setSelectedServiceForEstimator(serviceTitle);
    setIsEstimatorOpen(true);
  };

  const scrollToId = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Helper mapping for pillar icons
  const getPillarIcon = (name: string) => {
    switch (name) {
      case 'Sparkles': return <Sparkles className="w-6 h-6 text-blue-600" />;
      case 'UserCheck': return <UserCheck className="w-6 h-6 text-blue-600" />;
      case 'Cpu': return <Cpu className="w-6 h-6 text-blue-600" />;
      default: return <ShieldCheck className="w-6 h-6 text-blue-600" />;
    }
  };

  return (
    <div id="zurichtech-portal-root" className="bg-slate-50 min-h-screen text-slate-705 text-slate-700 overflow-x-hidden selection:bg-blue-600 selection:text-white relative font-sans">
      
      {/* Global Navbar Frame */}
      <Navbar 
        onOpenEstimator={() => {
          setSelectedServiceForEstimator('');
          setIsEstimatorOpen(true);
        }} 
        onOpenRfp={() => setIsRfpOpen(true)} 
      />

      {/* Main Hero Showcase */}
      <Hero 
        onOpenEstimator={() => {
          setSelectedServiceForEstimator('');
          setIsEstimatorOpen(true);
        }} 
        onOpenRfp={() => setIsRfpOpen(true)} 
      />

      {/* About Us section */}
      <section id="about" className="py-24 bg-white border-t border-slate-200/60 text-left relative overflow-hidden">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-600/5 rounded-full blur-[120px] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Context Left (5 Columns) */}
            <div className="lg:col-span-5 space-y-6">
              <div className="inline-flex items-center space-x-2 text-blue-600 bg-blue-50 border border-blue-100 rounded-full px-3 py-1 text-xs font-mono font-bold tracking-widest uppercase">
                <Briefcase className="w-3.5 h-3.5 text-blue-600" />
                <span>ABOUT US</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
                Your Trusted Technical Bidding Partner
              </h2>
              <p className="text-slate-500 font-light leading-relaxed font-sans">
                We have empowered West African organizations and global corporations with strategic IT consulting, robust tailored software development, and future-forward cloud native DevOps orchestration. 
              </p>
              <p className="text-slate-500 font-light leading-relaxed font-sans">
                We help modern enterprise groups modernize critical systems, eliminate technical infrastructure debt, boost citizen/customer delivery speeds, and remain highly competitive in an evolving security landscape through reliable, auditable, and production-tested systems.
              </p>

              <div className="pt-4">
                <button
                  onClick={() => setIsRfpOpen(true)}
                  className="inline-flex items-center space-x-2 text-sm text-blue-650 text-blue-600 font-bold hover:text-blue-700 transition-colors group cursor-pointer font-mono"
                >
                  <span>Discover More Bidding Details</span>
                  <ArrowRight className="w-4 h-4 text-blue-600 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>

            {/* Core Pillars Cards grid - Right (7 Columns) */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {PILLARS.map((pillar) => (
                <div 
                  key={pillar.id}
                  className="bg-slate-50 border border-slate-200/80 p-5 rounded-2xl hover:border-blue-500/30 transition-all text-left relative overflow-hidden group hover:shadow-lg shadow-sm"
                >
                  {/* Watermark identifier */}
                  <span className="absolute bottom-[-10px] right-2 font-black font-mono text-5xl text-slate-200/50 tracking-tighter select-none group-hover:text-blue-100/30 transition-colors">
                    {pillar.id.split('-')[1]}
                  </span>

                  <div className="space-y-4 relative z-10">
                    <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center border border-slate-200/80 shadow-inner">
                      {getPillarIcon(pillar.iconName)}
                    </div>
                    <div className="space-y-1.5">
                      <h3 className="text-base font-bold text-slate-900 group-hover:text-blue-605 group-hover:text-blue-600 transition-colors">
                        {pillar.title}
                      </h3>
                      <p className="text-xs text-slate-500 font-light leading-relaxed font-sans">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* Core Specialties & Competencies */}
      <ServicesPanel 
        onSelectService={(serviceTitle) => handleOpenEstimatorWithService(serviceTitle)} 
        onOpenEstimator={() => {
          setSelectedServiceForEstimator('');
          setIsEstimatorOpen(true);
          setTimeout(() => scrollToId('dynamic-calculator-anchor'), 150);
        }}
      />

      {/* Embedded Calculator Section anchor (Dynamic Bidding Blueprint tool) */}
      <div id="dynamic-calculator-anchor" className="scroll-mt-24 bg-white py-12 border-t border-slate-250/30 border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <InteractiveEstimator initialService={selectedServiceForEstimator} />
        </div>
      </div>

      {/* Reference Interactive Architecture Playgrounds */}
      <ArchitectureSandbox />

      {/* Verified Success Stories */}
      <CaseStudies />

      {/* Real Testimonial sliders */}
      <section className="py-24 bg-slate-50 border-y border-slate-200 text-left relative overflow-hidden">
        <div className="absolute top-1/2 left-3/4 w-96 h-96 bg-blue-600/5 rounded-full blur-[100px] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <span className="inline-flex items-center space-x-2 text-blue-600 bg-blue-50 border border-blue-100 rounded-full px-3 py-1 text-xs font-mono font-bold tracking-widest uppercase">
              Client Success Verification
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900">What Clients Say About ZurichTech</h2>
            <p className="text-xs text-slate-500 font-sans">Verifiably proven performance and support outcomes representing standard delivery SLAs.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {TESTIMONIALS.map((test) => (
              <div 
                key={test.id} 
                className="bg-white border border-slate-200 p-6.5 rounded-2xl space-y-4 text-left relative shadow-sm"
              >
                {/* Visual quote mark */}
                <span className="absolute top-2 right-4 font-serif text-6xl text-slate-100 leading-none select-none">“</span>
                
                {/* Rating stars */}
                <div className="flex space-x-1.5 text-amber-500">
                  {[...Array(test.rating)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-current" />
                  ))}
                </div>

                <p className="text-sm text-slate-600 leading-relaxed font-light italic font-sans">
                  "{test.content}"
                </p>

                <div className="pt-3 border-t border-slate-100 flex justify-between items-center text-xs">
                  <div className="space-y-0.5">
                    <span className="text-slate-900 block font-bold">{test.name}</span>
                    <span className="text-[11px] text-slate-400 block font-mono">
                      {test.role} at {test.company}
                    </span>
                  </div>
                  
                  {/* Verified badge */}
                  <span className="text-[9px] font-mono tracking-wider bg-emerald-50 border border-emerald-100 text-emerald-600 px-2 py-0.5 rounded font-bold uppercase">
                    Verified Stakeholder
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tech Team profiles & Calendars booking */}
      <TeamDashboard />

      {/* Dynamic Blog insights panel */}
      <section className="py-24 bg-white border-t border-slate-200 text-left">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col md:flex-row justify-between md:items-end gap-6 mb-16">
            <div className="space-y-3 max-w-2xl text-left">
              <span className="inline-flex items-center space-x-2 text-blue-600 bg-blue-50 border border-blue-100 rounded-full px-2.5 py-0.5 text-[10px] font-mono font-bold tracking-widest block w-fit mb-3">
                INSIGHTS BLOG
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900">Articles & Blog Posts With Useful Information</h2>
              <p className="text-xs text-slate-500 font-sans">Read modern tech viewpoints drafted by our system leads covering security, automation and microservices models.</p>
            </div>
            
            <button
              onClick={() => setIsRfpOpen(true)}
              className="py-2.5 px-5 shrink-0 bg-white border border-slate-200 hover:border-blue-500/40 text-xs text-slate-600 hover:text-slate-900 font-mono rounded-xl cursor-pointer transition-all uppercase tracking-wide font-bold shadow-sm"
            >
              View All Posts
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {BLOG_POSTS.map((post) => (
              <div 
                key={post.id} 
                className="bg-slate-50 border border-slate-200 p-6 rounded-2xl flex flex-col justify-between hover:border-blue-500/25 transition-all cursor-pointer text-left group shadow-sm hover:shadow-lg hover:shadow-slate-100/50"
              >
                <div className="space-y-4">
                  {/* Meta tag */}
                  <div className="flex justify-between items-center text-[10px] uppercase font-mono tracking-wider text-slate-400">
                    <span>{post.category}</span>
                    <span>{post.date}</span>
                  </div>

                  {/* Title & snippet */}
                  <div className="space-y-1.5 text-left">
                    <h3 className="text-base font-bold text-slate-900 group-hover:text-blue-600 transition-colors leading-snug">
                      {post.title}
                    </h3>
                    <p className="text-xs text-slate-550 text-slate-500 font-light leading-relaxed font-sans">
                      {post.excerpt}
                    </p>
                  </div>
                </div>

                <div className="pt-6 mt-6 border-t border-slate-150 border-slate-205 border-slate-200 flex justify-between items-center text-[10px] font-mono text-slate-400 group-hover:text-slate-800 transition-colors">
                  <span>Written by {post.author}</span>
                  <span className="underline underline-offset-2 decoration-blue-500">Read Article</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Global Inquiries / Custom Briefing Diagnostics */}
      <section className="py-24 bg-slate-50 border-t border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <ConsultationRFP />
        </div>
      </section>

      {/* Global Footer Specifications */}
      <Footer />

      {/* Universal Floating Modals with Transition Overlay */}
      <AnimatePresence>
        {isEstimatorOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          >
            <motion.div 
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              className="w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl shadow-2xl relative"
            >
              <InteractiveEstimator 
                initialService={selectedServiceForEstimator} 
                onClose={() => setIsEstimatorOpen(false)} 
              />
            </motion.div>
          </motion.div>
        )}

        {isRfpOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          >
            <motion.div 
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl shadow-2xl relative"
            >
              <ConsultationRFP onClose={() => setIsRfpOpen(false)} />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}

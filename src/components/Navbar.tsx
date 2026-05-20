import React, { useState, useEffect } from 'react';
import { Shield, Phone, Mail, Clock, LayoutGrid, Cpu, ArrowUpRight, HelpCircle } from 'lucide-react';

interface NavbarProps {
  onOpenEstimator: () => void;
  onOpenRfp: () => void;
}

export default function Navbar({ onOpenEstimator, onOpenRfp }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // height of navbar
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
      {/* Top Bar with Contacts & Location info */}
      <div className="bg-slate-50 text-slate-600 text-xs border-b border-slate-200/60 py-2 px-4 sm:px-6 lg:px-8 hidden md:block">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-6">
            <a href="tel:+2348055053800" className="flex items-center space-x-2 hover:text-blue-600 transition-colors">
              <Phone className="w-3.5 h-3.5 text-blue-600" />
              <span>+234 805 505 3800</span>
            </a>
            <a href="mailto:support@zurichtechnologies.com.ng" className="flex items-center space-x-2 hover:text-blue-600 transition-colors">
              <Mail className="w-3.5 h-3.5 text-blue-600" />
              <span>support@zurichtechnologies.com.ng</span>
            </a>
          </div>
          <div className="flex items-center space-x-6">
            <div className="flex items-center space-x-2">
              <Clock className="w-3.5 h-3.5 text-blue-600" />
              <span>Mon - Fri: 09am - 07pm</span>
            </div>
            <div className="flex items-center space-x-2 text-slate-700">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <span>Abuja, Nigeria Support Active</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <nav
        id="main-nav-bar"
        className={`w-full transition-all duration-300 px-4 sm:px-6 lg:px-8 ${
          scrolled
            ? 'bg-white/95 backdrop-blur-md py-3 shadow-md border-b border-slate-200/80'
            : 'bg-white/90 backdrop-blur-sm py-4 border-b border-slate-100'
        }`}
      >
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          {/* Logo Brand */}
          <div 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} 
            className="flex items-center space-x-3 cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-600 to-indigo-700 flex items-center justify-center text-white font-black text-xl shadow-md shadow-blue-500/20 group-hover:scale-105 transition-transform">
              Z
            </div>
            <div className="flex flex-col">
              <div className="flex items-baseline">
                <span className="font-extrabold text-lg text-slate-900 tracking-wider">ZURICH</span>
                <span className="text-blue-600 font-extrabold text-sm tracking-wide ml-0.5">TECH</span>
              </div>
              <span className="text-[9px] text-slate-500 uppercase tracking-[0.2em] -mt-1 font-mono">Technologies</span>
            </div>
          </div>

          {/* Nav Links */}
          <div className="hidden lg:flex items-center space-x-8 text-sm font-medium">
            <button
              onClick={() => scrollToSection('about')}
              className="text-slate-600 hover:text-blue-600 hover:underline decoration-blue-600 underline-offset-4 transition-all cursor-pointer"
            >
              About
            </button>
            <button
              onClick={() => scrollToSection('services')}
              className="text-slate-600 hover:text-blue-600 hover:underline decoration-blue-600 underline-offset-4 transition-all cursor-pointer"
            >
              Services
            </button>
            <button
              onClick={() => scrollToSection('architecture')}
              className="text-slate-600 hover:text-blue-600 hover:underline decoration-blue-600 underline-offset-4 transition-all cursor-pointer"
            >
              Live Architecture
            </button>
            <button
              onClick={() => scrollToSection('testimonials')}
              className="text-slate-600 hover:text-blue-600 hover:underline decoration-blue-600 underline-offset-4 transition-all cursor-pointer"
            >
              Results
            </button>
            <button
              onClick={() => scrollToSection('team')}
              className="text-slate-600 hover:text-blue-600 hover:underline decoration-blue-600 underline-offset-4 transition-all cursor-pointer"
            >
              Dev Team
            </button>
            <button
              onClick={() => scrollToSection('contact-us-details')}
              className="text-slate-600 hover:text-blue-600 hover:underline decoration-blue-600 underline-offset-4 transition-all cursor-pointer"
            >
              Contact
            </button>
          </div>

          {/* Actions Block */}
          <div className="flex items-center space-x-4">
            {/* Interactive Tool Button */}
            <button
              id="action-estimator-btn"
              onClick={onOpenEstimator}
              className="hidden sm:inline-flex items-center space-x-2 px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 text-xs text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-all cursor-pointer hover:border-blue-500/50"
            >
              <Cpu className="w-3.5 h-3.5 text-blue-600 animate-pulse" />
              <span>Project Blueprint Estimator</span>
            </button>

            {/* Main CTA */}
            <button
              id="action-get-touch-btn"
              onClick={onOpenRfp}
              className="inline-flex items-center space-x-2 px-4.5 py-2 rounded-lg bg-blue-600 text-sm text-white font-semibold hover:bg-blue-700 transition-all shadow-md shadow-blue-500/25 active:scale-95 cursor-pointer"
            >
              <span>Get In Touch</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </nav>
    </header>
  );
}

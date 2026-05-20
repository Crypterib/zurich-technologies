import React, { useState } from 'react';
import { Mail, Phone, MapPin, Compass, Shield, Clock, Send, ArrowUp, ArrowUpRight } from 'lucide-react';

export default function Footer() {
  const [subEmail, setSubEmail] = useState('');
  const [subSuccess, setSubSuccess] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subEmail) return;
    setSubSuccess(true);
    setSubEmail('');
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-900 text-slate-300 border-t border-slate-850 pt-16 pb-8 text-left font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top footer row */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-800">
          
          {/* Col 1 Brand detail (5 columns) */}
          <div className="lg:col-span-5 space-y-5">
            <div className="flex items-center space-x-3 cursor-pointer select-none" onClick={scrollToTop}>
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-600 to-indigo-700 flex items-center justify-center text-white font-black text-xl shadow-md shadow-blue-500/20">
                Z
              </div>
              <div className="flex flex-col">
                <span className="font-extrabold text-base text-white tracking-wider">ZURICH<span className="text-blue-500">TECH</span></span>
                <span className="text-[9px] uppercase tracking-[0.2em] font-mono text-slate-400">Technologies Limited</span>
              </div>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed font-light">
              We deliver innovative IT solutions that empower enterprise-grade operations to achieve faster releases, robust microservices routing, and bulletproof security structures. Since 2007, serving West Africa and global partners with high engineering integrity.
            </p>

            {/* Micro details from screen footer */}
            <div className="text-[10px] font-mono text-slate-400 uppercase tracking-widest pt-1.5 flex flex-col space-y-0.5">
              <span>Incorporation Status: Active Since 2007</span>
              <span>Headquarters Location: Maitama District, Abuja</span>
            </div>
          </div>

          {/* Col 2 Quick links (3 Columns) */}
          <div className="lg:col-span-3 space-y-4 text-left">
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-white">
              Useful Directory Links
            </h4>
            <ul className="space-y-2 text-xs">
              {['About', 'Services', 'Live Architecture', 'Results / Case Studies', 'Dev Team', 'Contact'].map((link) => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase().split(' ')[0]}`}
                    className="hover:text-blue-400 hover:underline decoration-blue-500/50 underline-offset-4 transition-all inline-flex items-center space-x-1"
                  >
                    <span>{link}</span>
                    <ArrowUpRight className="w-2.5 h-2.5 text-slate-500" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3 Newsletter Subscribe (4 Columns) */}
          <div className="lg:col-span-4 space-y-4 text-left">
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-white">
              Newsletter Subscription
            </h4>
            <p className="text-xs text-slate-400 leading-relaxed font-light">
              Subscribe to get the latest updates on technology innovations, local NDPR cybersecurity compliance audits, and digital transformation insights.
            </p>

            {subSuccess ? (
              <div className="bg-emerald-950/25 border border-emerald-500/20 rounded p-3 text-xs text-emerald-400 font-medium">
                Successfully subscribed to updates!
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex space-x-2">
                <input
                  type="email"
                  required
                  placeholder="Enter Corporate Email"
                  value={subEmail}
                  onChange={(e) => setSubEmail(e.target.value)}
                  className="bg-slate-800 border border-slate-705 border-slate-700 text-xs text-slate-100 placeholder-slate-450 placeholder:text-slate-450 placeholder:text-slate-500 rounded p-2.5 outline-none focus:border-blue-500 flex-grow font-mono"
                />
                <button
                  type="submit"
                  className="bg-blue-600 hover:bg-blue-700 text-white p-2.5 rounded transition-colors cursor-pointer shrink-0"
                >
                  <Send className="w-4 h-4 text-white" />
                </button>
              </form>
            )}
          </div>

        </div>

        {/* Contact info section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6.5 py-10 border-b border-slate-800 text-xs text-left">
          
          {/* Abuja Address */}
          <div className="flex items-start space-x-3.5">
            <MapPin className="w-4 h-4 text-blue-500 shrink-0 mt-0.5" />
            <div className="space-y-0.5">
              <span className="text-white block font-semibold">Federal Capital Territory Office</span>
              <p className="text-slate-400 font-light text-[11px] leading-relaxed">
                No 12, Rhine Street, Maitama, Abuja, Nigeria
              </p>
            </div>
          </div>

          {/* Phone contacts */}
          <div className="flex items-start space-x-3.5">
            <Phone className="w-4 h-4 text-blue-500 shrink-0 mt-0.5" />
            <div className="space-y-0.5">
              <span className="text-white block font-semibold">Abuja Operations Phone</span>
              <p className="text-slate-400 font-mono tracking-wide text-[11px] leading-relaxed">
                +234 805 505 3800 <br />
                +234 805 505 3800
              </p>
            </div>
          </div>

          {/* Email Support */}
          <div className="flex items-start space-x-3.5">
            <Mail className="w-4 h-4 text-blue-500 shrink-0 mt-0.5" />
            <div className="space-y-0.5">
              <span className="text-white block font-semibold">Corporate Communications</span>
              <p className="text-slate-400 font-light text-[11px] leading-relaxed underline decoration-slate-800">
                support@zurichtechnologies.com.ng
              </p>
            </div>
          </div>

          {/* Working hours */}
          <div className="flex items-start space-x-3.5">
            <Clock className="w-4 h-4 text-blue-500 shrink-0 mt-0.5" />
            <div className="space-y-0.5">
              <span className="text-white block font-semibold">Abuja Business Hours</span>
              <p className="text-slate-400 font-light text-[11px] leading-relaxed">
                Monday - Friday: 09am - 07pm
              </p>
            </div>
          </div>

        </div>

        {/* Bottom copyright row */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-8 text-slate-400 text-[11px] font-mono">
          <div>
            © {new Date().getFullYear()} Zurich Technologies Limited. All Rights Reserved.
          </div>
          <div className="flex space-x-4">
            <a href="#privacy" className="hover:text-white transition-colors">Cybersecurity Policy</a>
            <span>•</span>
            <a href="#terms" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
          <div>
            <button
              onClick={scrollToTop}
              className="p-2 border border-slate-800 rounded bg-slate-850 hover:bg-slate-800 text-slate-300 hover:text-white transition-all cursor-pointer inline-flex items-center space-x-1.5"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}

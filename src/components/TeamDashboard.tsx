import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Users, Mail, Calendar, Check, Award, Compass, Clock, Terminal, AlertCircle, Sparkles } from 'lucide-react';
import { TEAM_MEMBERS } from '../data/mockData';
import { TeamMember } from '../types';

export default function TeamDashboard() {
  const [selectedEng, setSelectedEng] = useState<TeamMember | null>(null);
  
  // Booking Form States
  const [bookingDate, setBookingDate] = useState<string>('');
  const [bookingTime, setBookingTime] = useState<string>('10:00 AM');
  const [clientName, setClientName] = useState<string>('');
  const [clientEmail, setClientEmail] = useState<string>('');
  const [bookingSuccess, setBookingSuccess] = useState<boolean>(false);

  // Available Time slots
  const timeSlots = ['09:00 AM', '10:00 AM', '11:30 AM', '02:00 PM', '04:05 PM'];

  const handleBookSession = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookingDate || !clientName || !clientEmail) return;
    setBookingSuccess(true);
  };

  const handleResetBooking = () => {
    setBookingSuccess(false);
    setBookingDate('');
    setBookingTime('10:00 AM');
    setClientName('');
    setClientEmail('');
    setSelectedEng(null);
  };

  return (
    <section id="team" className="py-24 bg-slate-50 border-t border-slate-200/60 text-left relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center space-x-2 text-blue-600 bg-blue-50 border border-blue-100 rounded-full px-3 py-1 text-xs font-mono font-bold tracking-widest uppercase">
            <Users className="w-4 h-4 text-blue-600" />
            <span>Technical Leadership Team</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight text-center">
            Meet Our Exceptional Tech Professionals
          </h2>
          <p className="text-slate-500 text-center text-sm sm:text-base font-sans">
            Certified technical leads, infrastructure engineers, and UX architects available to design and scale your software application.
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {TEAM_MEMBERS.map((member) => (
            <div
              key={member.id}
              className="bg-white border border-slate-150 rounded-2xl p-6.5 flex flex-col justify-between hover:border-blue-500/25 transition-all relative group shadow-sm hover:shadow-lg hover:shadow-slate-100/50"
            >
              {/* Profile Top header */}
              <div className="space-y-4">
                <div className="flex justify-between items-start">
                  <div className="space-y-0.5">
                    <h3 className="text-lg font-bold text-slate-900 group-hover:text-blue-600 transition-colors leading-tight">
                      {member.name}
                    </h3>
                    <span className="text-xs text-blue-600 font-mono font-bold block">
                      {member.role}
                    </span>
                  </div>
                  
                  {/* Availability badge */}
                  <span className={`text-[9px] font-mono tracking-wide px-2 py-0.5 rounded border font-semibold ${
                    member.availability === 'Available'
                      ? 'border-emerald-500/30 bg-emerald-50 text-emerald-600'
                      : 'border-amber-500/30 bg-amber-55 bg-amber-50 text-amber-600'
                  }`}>
                    {member.availability}
                  </span>
                </div>

                <p className="text-slate-500 text-sm leading-relaxed font-light font-sans">
                  {member.bio}
                </p>

                {/* Scope area tags */}
                <div className="space-y-2 pt-2 text-left">
                  <span className="text-[10px] text-slate-400 font-mono uppercase tracking-wider block font-semibold">Specialization</span>
                  <div className="flex flex-wrap gap-1.5">
                    {member.specialization.map((spec) => (
                      <span key={spec} className="bg-slate-50 text-slate-550 text-slate-600 font-mono text-[9px] px-2 py-0.5 rounded border border-slate-200">
                        {spec}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Certifications list */}
                <div className="space-y-2 pt-2 text-left">
                  <span className="text-[10px] text-slate-400 font-mono uppercase tracking-wider block font-semibold">Credentials</span>
                  <div className="space-y-1">
                    {member.certifications.map((cert) => (
                      <div key={cert} className="flex items-center text-xs text-slate-600">
                        <Award className="w-3.5 h-3.5 text-amber-500 mr-2 shrink-0" />
                        <span className="truncate leading-none font-medium font-sans">{cert}</span>
                      </div>
                    ))}
                  </div>
                </div>

              </div>

              {/* Action Button: Book Consultation */}
              <div className="pt-6 mt-6 border-t border-slate-100">
                <button
                  onClick={() => setSelectedEng(member)}
                  className="w-full py-2.5 rounded-xl text-xs font-mono uppercase font-bold tracking-wider cursor-pointer transition-colors border border-slate-200 bg-slate-50 text-slate-600 hover:text-slate-900 hover:bg-slate-100/80 hover:border-blue-500/30 text-center flex items-center justify-center space-x-2 shadow-sm"
                >
                  <Calendar className="w-4 h-4 text-blue-600 animate-pulse" />
                  <span>Book Consultation Session</span>
                </button>
              </div>

            </div>
          ))}
        </div>

        {/* Dynamic Booking Scheduler Overlay/Inline Modal */}
        <AnimatePresence>
          {selectedEng && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            >
              <motion.div
                initial={{ scale: 0.95, y: 15 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.95, y: 15 }}
                className="bg-white border border-slate-250 border-slate-200 rounded-2xl p-6.5 sm:p-8 w-full max-w-lg shadow-2xl overflow-hidden relative text-left"
              >
                
                {/* Header info */}
                <div className="flex justify-between items-start border-b border-slate-150 border-slate-100 pb-5 mb-5">
                  <div className="space-y-1">
                    <span className="text-[10px] font-mono tracking-widest text-blue-600 uppercase font-bold">Discovery Scheduler</span>
                    <h3 className="text-xl font-bold text-slate-900">Book session with {selectedEng.name}</h3>
                    <p className="text-xs text-slate-500 font-sans">Secure a private 30-minute technical roadmap planning call.</p>
                  </div>
                  <button
                    onClick={() => setSelectedEng(null)}
                    className="text-slate-505 text-slate-550 text-slate-600 hover:text-slate-900 text-xs border border-slate-150 hover:border-slate-350 bg-slate-50 p-1.5 rounded-lg cursor-pointer transition-colors font-mono"
                  >
                    [Close]
                  </button>
                </div>

                {/* If Booking Successful */}
                {bookingSuccess ? (
                  <div className="space-y-6 text-center py-6">
                    <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto border border-emerald-100">
                      <Check className="w-8 h-8 font-black" />
                    </div>
                    
                    <div className="space-y-2">
                      <h4 className="text-slate-900 font-bold text-lg">Consultation Scheduled Successfully!</h4>
                      <p className="text-sm text-slate-600 leading-relaxed max-w-sm mx-auto font-sans">
                        Your discovery session is confirmed with <strong className="text-slate-800">{selectedEng.name}</strong> on <span className="text-blue-600 font-mono font-bold">{bookingDate}</span> at <span className="text-blue-600 font-mono font-bold">{bookingTime}</span> (GMT+1 Abuja Time). 
                      </p>
                      <p className="text-xs text-slate-400 italic pt-1.5 font-sans">
                        A secure details link & diary invitation was sent to <span className="underline">{clientEmail}</span>.
                      </p>
                    </div>

                    <button
                      onClick={handleResetBooking}
                      className="px-6 py-2.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-xs font-mono font-bold uppercase tracking-wider text-white transition-colors mx-auto cursor-pointer"
                    >
                      Done / Close Planner
                    </button>
                  </div>
                ) : (
                  // Real Form
                  <form onSubmit={handleBookSession} className="space-y-4">
                    
                    {/* User Data Inputs */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1 text-left">
                        <label className="text-[10px] text-slate-400 uppercase font-mono tracking-wider font-semibold block">Your full Name</label>
                        <input
                          type="text"
                          required
                          value={clientName}
                          onChange={(e) => setClientName(e.target.value)}
                          placeholder="e.g. Chief John"
                          className="w-full bg-slate-50 border border-slate-200 text-xs text-slate-800 rounded-lg p-3 outline-none focus:border-blue-500 transition-colors"
                        />
                      </div>
                      <div className="space-y-1 text-left">
                        <label className="text-[10px] text-slate-400 uppercase font-mono tracking-wider font-semibold block">Email Address</label>
                        <input
                          type="email"
                          required
                          value={clientEmail}
                          onChange={(e) => setClientEmail(e.target.value)}
                          placeholder="johndoe@company.com"
                          className="w-full bg-slate-50 border border-slate-200 text-xs text-slate-800 rounded-lg p-3 outline-none focus:border-blue-500 transition-colors"
                        />
                      </div>
                    </div>

                    {/* Date Selector */}
                    <div className="space-y-1 text-left">
                      <label className="text-[10px] text-slate-400 uppercase font-mono tracking-wider font-semibold block">
                        Target Date Selection
                      </label>
                      <input
                        type="date"
                        required
                        value={bookingDate}
                        onChange={(e) => setBookingDate(e.target.value)}
                        min="2026-05-20"
                        className="w-full bg-slate-50 border border-slate-200 text-xs text-slate-800 rounded-lg p-3 outline-none focus:border-blue-500 transition-colors cursor-pointer"
                      />
                    </div>

                    {/* Time Slot Selector */}
                    <div className="space-y-1 text-left">
                      <label className="text-[10px] text-slate-400 uppercase font-mono tracking-wider font-semibold block">
                        Select Best Time Block
                      </label>
                      <div className="grid grid-cols-5 gap-2">
                        {timeSlots.map((slot) => (
                          <button
                            key={slot}
                            type="button"
                            onClick={() => setBookingTime(slot)}
                            className={`py-2 rounded text-[10px] font-mono font-bold transition-all border cursor-pointer text-center ${
                              bookingTime === slot
                                ? 'bg-blue-600 border-blue-600 text-white font-extrabold shadow-sm'
                                : 'bg-slate-50 border-slate-200 text-slate-500 hover:border-slate-350'
                            }`}
                          >
                            {slot}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Warning/Helper advice */}
                    <div className="p-3 rounded-lg bg-slate-50 border border-slate-150 flex items-start space-x-2 text-[11px] text-slate-500 font-sans">
                      <AlertCircle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                      <div>
                        Our technical session starts directly with architecture validation. Please bring any system specification outlines or active RFP details if already drawn. 
                      </div>
                    </div>

                    {/* Form submit */}
                    <button
                      type="submit"
                      className="w-full py-3 mt-4 rounded-lg bg-blue-600 text-sm text-white font-bold tracking-wide hover:bg-blue-700 transition-all cursor-pointer flex items-center justify-center space-x-2 shadow-lg shadow-blue-250"
                    >
                      <Sparkles className="w-4 h-4 text-white animate-spin-slow" />
                      <span>Confirm Roadmap Booking Session</span>
                    </button>

                  </form>
                )}

              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}

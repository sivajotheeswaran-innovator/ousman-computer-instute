import React, { useState } from 'react';
import { LayoutDashboard, CheckCircle, Clock, DollarSign, Calendar, ShieldCheck, User, Bell, ChevronRight, Laptop, Sparkles } from 'lucide-react';

export function StudentPortalPreview() {
  const [activeTab, setActiveTab] = useState<'attendance' | 'fees' | 'schedule'>('attendance');

  return (
    <section id="portal" className="py-20 px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-circuit-teal/10 border border-circuit-teal/30 font-mono text-xs text-circuit-teal">
            <span className="w-1.5 h-1.5 rounded-full bg-circuit-teal animate-ping" />
            <span>[SECTION_04 :: DIGITAL SYSTEMS]</span>
          </div>
          <h2 className="font-display text-3xl sm:text-5xl font-bold text-paper">
            Student Management <span className="text-circuit-teal">Portal</span>
          </h2>
          <p className="text-dim-slate font-sans text-base sm:text-lg max-w-2xl mx-auto">
            Every student's fees, lab attendance %, and batch timing — tracked automatically in a clean digital portal. No paper registers lost.
          </p>
        </div>

        {/* 3D Monitor / Device Frame Mockup Container */}
        <div className="max-w-5xl mx-auto">
          <div className="glass-panel p-2 sm:p-4 rounded-3xl border border-circuit-teal/30 shadow-[0_0_50px_rgba(61,214,196,0.12)]">
            
            {/* Monitor Header Bar */}
            <div className="bg-void/90 rounded-2xl p-3 sm:p-4 border border-white/10 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center space-x-3">
                <div className="flex space-x-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500/80" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <div className="w-3 h-3 rounded-full bg-green-500/80" />
                </div>
                <div className="font-mono text-xs text-dim-slate bg-surface-dark px-3 py-1 rounded-md border border-white/5 flex items-center gap-2">
                  <span className="text-circuit-teal">https://</span>
                  <span>portal.ousmaninstitute.in/student/dashboard</span>
                </div>
              </div>

              <div className="flex items-center space-x-3 font-mono text-xs">
                <span className="text-circuit-teal bg-circuit-teal/10 px-2.5 py-1 rounded border border-circuit-teal/30 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-circuit-teal animate-pulse" />
                  <span>DEMO PREVIEW</span>
                </span>
              </div>
            </div>

            {/* Dashboard Content Mockup */}
            <div className="mt-4 bg-void/95 rounded-2xl p-4 sm:p-6 border border-white/5 space-y-6">
              
              {/* Top Profile Banner */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/10">
                <div className="flex items-center space-x-4">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-circuit-teal/30 to-signal-violet/30 border border-circuit-teal/40 flex items-center justify-center font-display font-bold text-xl text-paper">
                    RP
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-lg text-paper flex items-center gap-2">
                      <span>R. Prasanth Kumar</span>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 border border-emerald-500/40">
                        ACTIVE STUDENT
                      </span>
                    </h4>
                    <p className="text-xs font-mono text-dim-slate flex items-center gap-2 mt-0.5">
                      <span>ID: OCI-2026-892</span>
                      <span>•</span>
                      <span>Course: Tally Prime + GST</span>
                    </p>
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => setActiveTab('attendance')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-mono font-medium transition-colors ${
                      activeTab === 'attendance'
                        ? 'bg-circuit-teal text-void font-bold'
                        : 'bg-white/5 text-dim-slate hover:text-paper'
                    }`}
                  >
                    Attendance
                  </button>
                  <button
                    onClick={() => setActiveTab('fees')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-mono font-medium transition-colors ${
                      activeTab === 'fees'
                        ? 'bg-circuit-teal text-void font-bold'
                        : 'bg-white/5 text-dim-slate hover:text-paper'
                    }`}
                  >
                    Fee Status
                  </button>
                  <button
                    onClick={() => setActiveTab('schedule')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-mono font-medium transition-colors ${
                      activeTab === 'schedule'
                        ? 'bg-circuit-teal text-void font-bold'
                        : 'bg-white/5 text-dim-slate hover:text-paper'
                    }`}
                  >
                    Batch Time
                  </button>
                </div>
              </div>

              {/* 3 Metric Cards inside portal */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="p-4 rounded-xl glass-card space-y-1">
                  <div className="text-xs text-dim-slate font-mono flex items-center justify-between">
                    <span>LAB ATTENDANCE</span>
                    <CheckCircle className="w-4 h-4 text-emerald-400" />
                  </div>
                  <div className="text-2xl font-mono font-bold text-paper">94.8%</div>
                  <p className="text-[11px] text-emerald-400 font-mono">24 / 25 Sessions Attended</p>
                </div>

                <div className="p-4 rounded-xl glass-card space-y-1">
                  <div className="text-xs text-dim-slate font-mono flex items-center justify-between">
                    <span>FEE CLEARANCE</span>
                    <DollarSign className="w-4 h-4 text-circuit-teal" />
                  </div>
                  <div className="text-2xl font-mono font-bold text-circuit-teal">PAID</div>
                  <p className="text-[11px] text-dim-slate font-mono">Receipt #OCI-9821 Issued</p>
                </div>

                <div className="p-4 rounded-xl glass-card space-y-1">
                  <div className="text-xs text-dim-slate font-mono flex items-center justify-between">
                    <span>BATCH TIMING</span>
                    <Clock className="w-4 h-4 text-signal-violet" />
                  </div>
                  <div className="text-2xl font-mono font-bold text-paper">7:00 AM</div>
                  <p className="text-[11px] text-signal-violet font-mono">Morning Batch (Mon-Sat)</p>
                </div>
              </div>

              {/* Dynamic Tab Body */}
              <div className="p-4 rounded-xl bg-surface-dark/60 border border-white/5 space-y-3">
                {activeTab === 'attendance' && (
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs font-mono text-dim-slate">
                      <span>Recent Lab Sessions</span>
                      <span>Status</span>
                    </div>
                    <div className="space-y-1.5">
                      <div className="flex justify-between items-center text-xs p-2 rounded bg-white/5">
                        <span className="text-paper font-sans">Yesterday: GST Voucher Posting & Balance Sheet</span>
                        <span className="text-emerald-400 font-mono font-bold">PRESENT (07:02 AM)</span>
                      </div>
                      <div className="flex justify-between items-center text-xs p-2 rounded bg-white/5">
                        <span className="text-paper font-sans">25 July: E-Way Bill Generation Practical</span>
                        <span className="text-emerald-400 font-mono font-bold">PRESENT (07:00 AM)</span>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'fees' && (
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs font-mono text-dim-slate">
                      <span>Installment Description</span>
                      <span>Amount</span>
                    </div>
                    <div className="flex justify-between items-center text-xs p-2 rounded bg-white/5">
                      <span className="text-paper font-sans">Full Course Fee — Tally Prime + Certificate</span>
                      <span className="text-circuit-teal font-mono font-bold">₹ PAID IN FULL</span>
                    </div>
                  </div>
                )}

                {activeTab === 'schedule' && (
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs font-mono text-dim-slate">
                      <span>Lab Station #</span>
                      <span>Instructor</span>
                    </div>
                    <div className="flex justify-between items-center text-xs p-2 rounded bg-white/5">
                      <span className="text-paper font-sans">PC-08 (Dual Core, Tally Prime 4.0)</span>
                      <span className="text-signal-violet font-mono font-semibold">Ousman Sir (Director)</span>
                    </div>
                  </div>
                )}
              </div>

            </div>

            {/* Bottom Caption callout */}
            <div className="mt-4 text-center p-3 rounded-xl bg-circuit-teal/5 border border-circuit-teal/20">
              <p className="text-xs sm:text-sm font-sans text-paper/90 flex items-center justify-center gap-2">
                <Sparkles className="w-4 h-4 text-circuit-teal shrink-0" />
                <span>"Every student's fees and lab attendance — tracked automatically, visible anytime. No more lost registers."</span>
              </p>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}

import React from 'react';
import { Award, Clock, Users, Laptop, CheckCircle2 } from 'lucide-react';
import { INSTITUTE_DATA } from '../../data/institute';
import { TiltCard } from '../TiltCard';

export function WhyUs() {
  const stats = [
    {
      icon: Users,
      value: "194+",
      unit: "REVIEWS",
      title: "4.9★ Google Rating",
      description: "Highest rated computer training institute in Yanam town with authentic student reviews."
    },
    {
      icon: Clock,
      value: "6AM–8PM",
      unit: "DAILY BATCHES",
      title: "Flexible Timings",
      description: "Convenient morning and evening batches suitable for college students & employees."
    },
    {
      icon: Laptop,
      value: "1:1",
      unit: "PRACTICAL LAB",
      title: "Individual Systems",
      description: "No sharing of computers. Every student gets hands-on practice on their own PC."
    },
    {
      icon: Award,
      value: "100%",
      unit: "JOB ORIENTED",
      title: "Industry Certification",
      description: "Practical curriculum designed for accounting, office jobs, and digital skills."
    }
  ];

  return (
    <section id="why-us" className="py-20 px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-circuit-teal/10 border border-circuit-teal/30 font-mono text-xs text-circuit-teal">
            <span className="w-1.5 h-1.5 rounded-full bg-circuit-teal animate-ping" />
            <span>[SECTION_02 :: ADVANTAGES]</span>
          </div>
          <h2 className="font-display text-3xl sm:text-5xl font-bold text-paper">
            Why Students Choose <br />
            <span className="text-circuit-teal">Ousman Computer Institute</span>
          </h2>
          <p className="text-dim-slate font-sans text-base sm:text-lg">
            We don't just teach theory — we train you with real-world accounting books, modern office tools, and live practical coding sessions.
          </p>
        </div>

        {/* 4 Stat Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, idx) => {
            const IconComponent = stat.icon;
            return (
              <TiltCard
                key={idx}
                maxTilt={6}
                glowColor="rgba(61,214,196,0.12)"
                className="glass-card p-6 rounded-2xl relative overflow-hidden group"
              >
                {/* Ambient glow behind card */}
                <div className="absolute -top-10 -right-10 w-28 h-28 bg-circuit-teal/10 rounded-full blur-2xl group-hover:bg-circuit-teal/25 transition-all duration-500" />
                
                <div className="space-y-4 relative z-10">
                  <div className="w-12 h-12 rounded-xl bg-circuit-teal/10 border border-circuit-teal/30 flex items-center justify-center text-circuit-teal">
                    <IconComponent className="w-6 h-6" />
                  </div>

                  <div>
                    <div className="font-mono font-bold text-3xl sm:text-4xl text-paper tracking-tight">
                      {stat.value}
                    </div>
                    <div className="font-mono text-[11px] text-circuit-teal/80 tracking-wider font-semibold">
                      {stat.unit}
                    </div>
                  </div>

                  <div>
                    <h3 className="font-display font-semibold text-lg text-paper">
                      {stat.title}
                    </h3>
                    <p className="text-sm text-dim-slate mt-1 leading-relaxed">
                      {stat.description}
                    </p>
                  </div>

                  <div className="pt-2 flex items-center text-xs text-circuit-teal/90 font-mono gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Verified Institute Feature</span>
                  </div>
                </div>
              </TiltCard>
            );
          })}
        </div>

      </div>
    </section>
  );
}

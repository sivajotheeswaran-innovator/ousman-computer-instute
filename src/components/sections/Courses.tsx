import React from 'react';
import { BookOpen, Clock, ArrowRight, CheckCircle2, Code2, Calculator, Laptop, FileText } from 'lucide-react';
import { INSTITUTE_DATA } from '../../data/institute';
import { TiltCard } from '../TiltCard';
import { MagneticButton } from '../MagneticButton';

interface CoursesProps {
  onSelectCourse: (courseName: string) => void;
}

export function Courses({ onSelectCourse }: CoursesProps) {

  const getCourseIcon = (id: string) => {
    switch (id) {
      case 'tally': return Calculator;
      case 'ms-office': return Laptop;
      case 'dca': return BookOpen;
      case 'web-design': return Code2;
      case 'programming': return Code2;
      case 'typing': return FileText;
      default: return BookOpen;
    }
  };

  return (
    <section id="courses" className="py-20 px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="max-w-7xl mx-auto space-y-12">

        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-signal-violet/10 border border-signal-violet/30 font-mono text-xs text-signal-violet">
            <span className="w-1.5 h-1.5 rounded-full bg-signal-violet animate-ping" />
            <span>[SECTION_03 :: CURRICULUM]</span>
          </div>
          <h2 className="font-display text-3xl sm:text-5xl font-bold text-paper">
            Featured Training <span className="text-signal-violet">Courses</span>
          </h2>
          <p className="text-dim-slate font-sans text-base sm:text-lg">
            From beginner computer basics to job-ready accounting and modern web coding. Pick your path.
          </p>
        </div>

        {/* Course Grid — each card uses TiltCard for cursor-reactive 3D tilt */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {INSTITUTE_DATA.courses.map((course) => {
            const Icon = getCourseIcon(course.id);

            return (
              <TiltCard
                key={course.id}
                maxTilt={7}
                glowColor={course.popular ? 'rgba(61,214,196,0.14)' : 'rgba(139,124,246,0.1)'}
                className={`glass-card p-6 rounded-2xl flex flex-col justify-between ${
                  course.popular ? 'border-circuit-teal/40 bg-void/80' : ''
                }`}
              >
                {/* Popular Badge — top-left, no overlap */}
                {course.popular && (
                  <div className="absolute top-0 left-0 inline-flex items-center gap-1.5 px-3 py-1 rounded-tl-2xl rounded-br-xl bg-circuit-teal/20 border-r border-b border-circuit-teal/40 text-[10px] font-mono text-circuit-teal font-bold z-10 tracking-widest">
                    <span>✦</span>
                    <span>MOST POPULAR</span>
                  </div>
                )}

                <div className="space-y-4">
                  {/* Icon row — icon left, code chip right (no badge conflict) */}
                  <div className={`flex items-center justify-between ${course.popular ? 'pt-8' : 'pt-1'}`}>
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-circuit-teal/15 to-signal-violet/15 border border-white/10 flex items-center justify-center text-circuit-teal">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="font-mono text-xs text-dim-slate bg-void px-2.5 py-1 rounded border border-white/5">
                      {course.code}
                    </span>
                  </div>

                  {/* Title & Duration */}
                  <div>
                    <h3 className="font-display font-bold text-xl text-paper">
                      {course.name}
                    </h3>
                    <div className="flex items-center gap-2 mt-2 font-mono text-xs text-circuit-teal/90">
                      <Clock className="w-3.5 h-3.5" />
                      <span>Duration: {course.duration}</span>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-sm text-dim-slate leading-relaxed">
                    {course.description}
                  </p>

                  {/* Highlights */}
                  <div className="space-y-2 pt-2 border-t border-white/5">
                    {course.highlights.map((h, i) => (
                      <div key={i} className="flex items-center text-xs text-paper/80 font-sans gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-circuit-teal shrink-0" />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* CTA */}
                <div className="pt-6 mt-4">
                  <MagneticButton
                    as="button"
                    onClick={() => onSelectCourse(course.name)}
                    className="w-full py-3 px-4 rounded-xl bg-void border border-circuit-teal/30 hover:bg-circuit-teal hover:text-void text-circuit-teal font-display font-semibold text-sm transition-colors duration-200 flex items-center justify-center space-x-2"
                    glowColor="rgba(61,214,196,0.4)"
                    strength={0.2}
                  >
                    <span>Enroll In This Course</span>
                    <ArrowRight className="w-4 h-4" />
                  </MagneticButton>
                </div>
              </TiltCard>
            );
          })}
        </div>

      </div>
    </section>
  );
}

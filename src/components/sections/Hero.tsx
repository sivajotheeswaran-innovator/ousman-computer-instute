import React, { useState, useEffect, useRef } from 'react';
import { Phone, MessageSquare, Star, ShieldCheck, MapPin, Sparkles } from 'lucide-react';
import { INSTITUTE_DATA } from '../../data/institute';
import { buildWhatsAppLink } from '../../lib/whatsapp';
import { MagneticButton } from '../MagneticButton';
import { subscribeToCursor } from '../../lib/cursor';

interface HeroProps {
  onExploreCourses: () => void;
}

export function Hero({ onExploreCourses }: HeroProps) {
  const [terminalText, setTerminalText] = useState('');
  const [isInitialized, setIsInitialized] = useState(false);

  const fullPrompt = '> OUSMAN_COMPUTER_INSTITUTE.init() --status=ONLINE';

  // Parallax layer refs
  const layer1Ref = useRef<HTMLDivElement>(null); // slowest (background circuit lines)
  const layer2Ref = useRef<HTMLDivElement>(null); // medium (floating orbs)
  const layer3Ref = useRef<HTMLDivElement>(null); // fastest (content area)
  const contentRef = useRef<HTMLDivElement>(null);

  // Smoothed parallax values
  const smooth1X = useRef(0), smooth1Y = useRef(0);
  const smooth2X = useRef(0), smooth2Y = useRef(0);
  const smooth3X = useRef(0), smooth3Y = useRef(0);
  const targetX = useRef(0), targetY = useRef(0);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    const unsub = subscribeToCursor(state => {
      targetX.current = state.normX;
      targetY.current = state.normY;
    });

    const animateParallax = () => {
      const SPRING1 = 0.025;
      const SPRING2 = 0.04;
      const SPRING3 = 0.065;

      smooth1X.current += (targetX.current - smooth1X.current) * SPRING1;
      smooth1Y.current += (targetY.current - smooth1Y.current) * SPRING1;
      smooth2X.current += (targetX.current - smooth2X.current) * SPRING2;
      smooth2Y.current += (targetY.current - smooth2Y.current) * SPRING2;
      smooth3X.current += (targetX.current - smooth3X.current) * SPRING3;
      smooth3Y.current += (targetY.current - smooth3Y.current) * SPRING3;

      if (layer1Ref.current) {
        layer1Ref.current.style.transform = `translate(${smooth1X.current * 18}px, ${smooth1Y.current * 12}px)`;
      }
      if (layer2Ref.current) {
        layer2Ref.current.style.transform = `translate(${smooth2X.current * 28}px, ${smooth2Y.current * 20}px)`;
      }
      if (layer3Ref.current) {
        layer3Ref.current.style.transform = `translate(${smooth3X.current * 10}px, ${smooth3Y.current * 7}px)`;
      }

      rafRef.current = requestAnimationFrame(animateParallax);
    };

    rafRef.current = requestAnimationFrame(animateParallax);

    return () => {
      unsub();
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  // Terminal typing effect
  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      if (index <= fullPrompt.length) {
        setTerminalText(fullPrompt.slice(0, index));
        index++;
      } else {
        clearInterval(interval);
        setTimeout(() => setIsInitialized(true), 300);
      }
    }, 40);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center pt-24 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden">

      {/* ── Parallax Layer 1: Background circuit decoration lines ── */}
      <div
        ref={layer1Ref}
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{ willChange: 'transform' }}
      >
        {/* Horizontal circuit traces */}
        {[20, 40, 65, 82].map((top, i) => (
          <div
            key={i}
            className="absolute left-0 right-0 h-px"
            style={{
              top: `${top}%`,
              background: `linear-gradient(90deg, transparent 0%, rgba(61,214,196,${0.03 + i * 0.01}) 30%, rgba(139,124,246,${0.02 + i * 0.01}) 60%, transparent 100%)`,
            }}
          />
        ))}
        {/* Vertical traces */}
        {[10, 35, 65, 88].map((left, i) => (
          <div
            key={i}
            className="absolute top-0 bottom-0 w-px"
            style={{
              left: `${left}%`,
              background: `linear-gradient(180deg, transparent 0%, rgba(61,214,196,${0.04 + i * 0.01}) 40%, transparent 100%)`,
            }}
          />
        ))}
        {/* Corner circuit node dots */}
        <div className="absolute top-1/4 left-1/6 w-2 h-2 rounded-full bg-circuit-teal/30 animate-pulse" style={{ animationDelay: '0s' }} />
        <div className="absolute top-3/4 right-1/5 w-1.5 h-1.5 rounded-full bg-signal-violet/30 animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/12 w-1 h-1 rounded-full bg-circuit-teal/20 animate-pulse" style={{ animationDelay: '0.5s' }} />
      </div>

      {/* ── Parallax Layer 2: Floating ambient orbs ── */}
      <div
        ref={layer2Ref}
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{ willChange: 'transform' }}
      >
        {/* Large teal orb — top left */}
        <div
          className="absolute -top-32 -left-32 w-96 h-96 rounded-full opacity-[0.06]"
          style={{ background: 'radial-gradient(circle, #3DD6C4 0%, transparent 70%)', filter: 'blur(40px)' }}
        />
        {/* Violet orb — bottom right */}
        <div
          className="absolute -bottom-24 -right-24 w-80 h-80 rounded-full opacity-[0.05]"
          style={{ background: 'radial-gradient(circle, #8B7CF6 0%, transparent 70%)', filter: 'blur(50px)' }}
        />
        {/* Floating micro-nodes */}
        {[
          { x: '15%', y: '25%', size: 3, delay: '0s', color: '#3DD6C4' },
          { x: '80%', y: '20%', size: 2, delay: '1.2s', color: '#8B7CF6' },
          { x: '75%', y: '70%', size: 2.5, delay: '0.6s', color: '#3DD6C4' },
          { x: '20%', y: '75%', size: 1.5, delay: '1.8s', color: '#8B7CF6' },
          { x: '55%', y: '15%', size: 2, delay: '0.3s', color: '#A0FFF5' },
        ].map((dot, i) => (
          <div
            key={i}
            className="absolute animate-pulse"
            style={{
              left: dot.x, top: dot.y,
              width: dot.size * 4, height: dot.size * 4,
              borderRadius: '50%',
              background: dot.color,
              boxShadow: `0 0 ${dot.size * 6}px ${dot.color}`,
              opacity: 0.6,
              animationDelay: dot.delay,
              animationDuration: '3s',
            }}
          />
        ))}
      </div>

      {/* ── Parallax Layer 3: Content gently drifts ── */}
      <div
        ref={layer3Ref}
        className="max-w-5xl mx-auto text-center z-10 space-y-8 relative"
        style={{ willChange: 'transform' }}
      >

        {/* Terminal Boot readout line */}
        <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-lg glass-panel font-mono text-xs text-circuit-teal border-circuit-teal/30">
          <span className="w-2 h-2 rounded-full bg-circuit-teal animate-ping" />
          <span>{terminalText}</span>
          <span className="w-1.5 h-4 bg-circuit-teal animate-pulse inline-block" />
        </div>

        {/* Rating Badge Chip */}
        <div className="flex items-center justify-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-circuit-teal/10 via-signal-violet/10 to-circuit-teal/10 border border-circuit-teal/30 shadow-[0_0_15px_rgba(61,214,196,0.15)]">
            <div className="flex items-center text-yellow-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-yellow-400" />
              ))}
            </div>
            <span className="font-mono text-xs text-paper font-semibold">
              {INSTITUTE_DATA.rating}★ Rated
            </span>
            <span className="text-dim-slate text-xs font-mono">
              ({INSTITUTE_DATA.reviewsCount} Google Reviews)
            </span>
            <span className="hidden sm:inline text-circuit-teal font-mono text-xs">
              • Yanam, Puducherry
            </span>
          </div>
        </div>

        {/* Main Headline */}
        <div className="space-y-4">
          <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-paper leading-[1.1]">
            Yanam's Trusted <br />
            <span className="bg-gradient-to-r from-circuit-teal via-white to-signal-violet bg-clip-text text-transparent teal-glow-text">
              Computer Training Institute
            </span>
          </h1>

          <p className="max-w-2xl mx-auto text-base sm:text-xl text-dim-slate font-sans leading-relaxed">
            Master Tally Prime with GST, MS Office, DCA, Web Design &amp; Coding with 100% practical lab practice. Flexible timings from 6 AM to 8 PM.
          </p>
        </div>

        {/* Action Buttons — Magnetic */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <MagneticButton
            as="a"
            href={`tel:${INSTITUTE_DATA.phone}`}
            className="w-full sm:w-auto px-8 py-4 rounded-xl bg-circuit-teal text-void font-display font-bold text-base flex items-center justify-center space-x-3"
            glowColor="rgba(61,214,196,0.6)"
            strength={0.4}
          >
            <Phone className="w-5 h-5 fill-current" />
            <span>Call Now ({INSTITUTE_DATA.phone})</span>
          </MagneticButton>

          <MagneticButton
            as="a"
            href={buildWhatsAppLink({
              name: '',
              phone: '',
              course: '',
              batchTime: '',
              notes: 'Hi Sir! I am looking for course details and batch timings at Ousman Computer Institute.'
            })}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-8 py-4 rounded-xl glass-card text-circuit-teal font-display font-semibold text-base flex items-center justify-center space-x-3"
            glowColor="rgba(61,214,196,0.35)"
            strength={0.3}
          >
            <MessageSquare className="w-5 h-5" />
            <span>WhatsApp Us</span>
          </MagneticButton>
        </div>

        {/* Key USPs / Badges */}
        <div className="pt-8 grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-4xl mx-auto">
          {[
            { color: 'text-circuit-teal', Icon: ShieldCheck, label: 'CERTIFIED', desc: 'Valid Course Certificates' },
            { color: 'text-signal-violet', Icon: Sparkles, label: '1:1 LAB TIME', desc: 'Dedicated PC per student' },
            { color: 'text-circuit-teal', Icon: MapPin, label: 'LOCAL YANAM', desc: 'Thyagaraja Street' },
            { color: 'text-emerald-400', Icon: Star, label: '4.9★ RATING', desc: '194+ Verified Reviews', fill: true },
          ].map(({ color, Icon, label, desc, fill }, i) => (
            <div key={i} className="p-3 rounded-xl glass-card text-left space-y-1 hover:-translate-y-1 transition-transform duration-300">
              <div className={`${color} font-mono text-xs font-semibold flex items-center gap-1`}>
                <Icon className={`w-3.5 h-3.5 ${fill ? 'fill-emerald-400' : ''}`} />
                <span>{label}</span>
              </div>
              <p className="text-xs text-paper/80 font-sans font-medium">{desc}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

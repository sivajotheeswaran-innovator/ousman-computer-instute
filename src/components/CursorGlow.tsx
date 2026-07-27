import React, { useEffect, useRef, useState } from 'react';
import { subscribeToCursor } from '../lib/cursor';

interface CursorGlowProps {
  reducedMotion?: boolean;
}

/**
 * CursorGlow — the signature ambient spotlight that follows the cursor.
 * Two layers:
 *   1. Large soft radial glow (slow, lagged — depth layer)
 *   2. Tight sharp dot with teal ring (fast — surface layer)
 * Both use spring-physics smoothing, not CSS transitions, for butter-smooth 60fps.
 */
export function CursorGlow({ reducedMotion = false }: CursorGlowProps) {
  const glowRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  const smoothX = useRef(0);
  const smoothY = useRef(0);
  const fastX = useRef(0);
  const fastY = useRef(0);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    if (reducedMotion) return;

    let targetX = 0;
    let targetY = 0;
    let isRunning = true;

    const unsubscribe = subscribeToCursor(state => {
      targetX = state.x;
      targetY = state.y;
      setVisible(true);
    });

    const SLOW_SPRING = 0.06;  // glow lags behind more
    const FAST_SPRING = 0.18;  // dot is snappier

    const tick = () => {
      if (!isRunning) return;
      rafRef.current = requestAnimationFrame(tick);

      // Spring smoothing
      smoothX.current += (targetX - smoothX.current) * SLOW_SPRING;
      smoothY.current += (targetY - smoothY.current) * SLOW_SPRING;
      fastX.current  += (targetX - fastX.current)  * FAST_SPRING;
      fastY.current  += (targetY - fastY.current)  * FAST_SPRING;

      if (glowRef.current) {
        glowRef.current.style.transform =
          `translate(${smoothX.current - 200}px, ${smoothY.current - 200}px)`;
      }
      if (dotRef.current) {
        dotRef.current.style.transform =
          `translate(${fastX.current - 6}px, ${fastY.current - 6}px)`;
      }
    };

    rafRef.current = requestAnimationFrame(tick);

    return () => {
      isRunning = false;
      unsubscribe();
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [reducedMotion]);

  if (reducedMotion) return null;

  return (
    <div
      className="fixed inset-0 pointer-events-none z-30 overflow-hidden"
      aria-hidden="true"
    >
      {/* Large ambient glow */}
      <div
        ref={glowRef}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: 400,
          height: 400,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(61,214,196,0.07) 0%, rgba(139,124,246,0.04) 40%, transparent 70%)',
          opacity: visible ? 1 : 0,
          transition: 'opacity 0.4s ease',
          willChange: 'transform',
          pointerEvents: 'none',
        }}
      />

      {/* Tight cursor dot with ring */}
      <div
        ref={dotRef}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: 12,
          height: 12,
          borderRadius: '50%',
          background: 'rgba(61,214,196,0.9)',
          boxShadow: '0 0 8px 2px rgba(61,214,196,0.6), 0 0 0 6px rgba(61,214,196,0.08)',
          opacity: visible ? 1 : 0,
          transition: 'opacity 0.4s ease',
          willChange: 'transform',
          pointerEvents: 'none',
          mixBlendMode: 'screen',
        }}
      />
    </div>
  );
}

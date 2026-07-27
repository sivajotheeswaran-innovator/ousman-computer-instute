import React, { useRef, useCallback, useEffect } from 'react';

interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;    // degrees (default 8)
  glowColor?: string;
  perspective?: number;
}

/**
 * TiltCard — wraps any card/panel to give it cursor-aware 3D tilt.
 * Uses spring lerp for smooth momentum.
 * GPU-only transform — no layout shifts.
 */
export function TiltCard({
  children,
  className = '',
  maxTilt = 8,
  glowColor = 'rgba(61,214,196,0.12)',
  perspective = 800,
}: TiltCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  const targetRX = useRef(0);
  const targetRY = useRef(0);
  const currentRX = useRef(0);
  const currentRY = useRef(0);
  const targetGlowX = useRef(50);
  const targetGlowY = useRef(50);
  const rafRef = useRef<number | null>(null);
  const isHovered = useRef(false);

  const animate = useCallback(() => {
    const SPRING = 0.08;
    currentRX.current += (targetRX.current - currentRX.current) * SPRING;
    currentRY.current += (targetRY.current - currentRY.current) * SPRING;

    if (cardRef.current) {
      cardRef.current.style.transform =
        `perspective(${perspective}px) rotateX(${currentRX.current}deg) rotateY(${currentRY.current}deg) translateZ(8px)`;
    }

    if (glowRef.current) {
      glowRef.current.style.background =
        `radial-gradient(circle at ${targetGlowX.current}% ${targetGlowY.current}%, ${glowColor}, transparent 70%)`;
    }

    const stillMoving = Math.abs(currentRX.current) > 0.05 || Math.abs(currentRY.current) > 0.05;
    if (isHovered.current || stillMoving) {
      rafRef.current = requestAnimationFrame(animate);
    } else {
      rafRef.current = null;
    }
  }, [glowColor, perspective]);

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const cx = (e.clientX - rect.left) / rect.width;   // 0-1
    const cy = (e.clientY - rect.top)  / rect.height;  // 0-1
    targetRX.current = -(cy - 0.5) * maxTilt * 2;
    targetRY.current =  (cx - 0.5) * maxTilt * 2;
    targetGlowX.current = cx * 100;
    targetGlowY.current = cy * 100;

    if (!rafRef.current) {
      rafRef.current = requestAnimationFrame(animate);
    }
  }, [maxTilt, animate]);

  const handleMouseEnter = useCallback(() => {
    isHovered.current = true;
    if (!rafRef.current) rafRef.current = requestAnimationFrame(animate);
  }, [animate]);

  const handleMouseLeave = useCallback(() => {
    isHovered.current = false;
    targetRX.current = 0;
    targetRY.current = 0;
    targetGlowX.current = 50;
    targetGlowY.current = 50;
    if (!rafRef.current) rafRef.current = requestAnimationFrame(animate);
  }, [animate]);

  useEffect(() => () => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
  }, []);

  return (
    <div
      ref={cardRef}
      className={`relative overflow-hidden ${className}`}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{ willChange: 'transform', transformStyle: 'preserve-3d' }}
    >
      {/* Dynamic highlight glow layer */}
      <div
        ref={glowRef}
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          borderRadius: 'inherit',
          pointerEvents: 'none',
          transition: 'opacity 0.3s ease',
          zIndex: 0,
        }}
      />
      {/* Content */}
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
}

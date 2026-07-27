import React, { useRef, useCallback, useEffect, useState } from 'react';
import { subscribeToCursor } from '../lib/cursor';

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  href?: string;
  onClick?: () => void;
  as?: 'a' | 'button';
  target?: string;
  rel?: string;
  strength?: number; // 0-1, how strongly it's pulled (default 0.35)
  glowColor?: string;
}

/**
 * MagneticButton — buttons that softly pull toward the cursor when hovering nearby.
 * Uses spring physics to feel organic, not mechanical.
 */
export function MagneticButton({
  children,
  className = '',
  href,
  onClick,
  as: Tag = 'button',
  target,
  rel,
  strength = 0.35,
  glowColor = 'rgba(61,214,196,0.5)',
}: MagneticButtonProps) {
  const btnRef = useRef<HTMLAnchorElement & HTMLButtonElement>(null);
  const currentX = useRef(0);
  const currentY = useRef(0);
  const targetX = useRef(0);
  const targetY = useRef(0);
  const isHovered = useRef(false);
  const rafRef = useRef<number | null>(null);
  const [hovered, setHovered] = useState(false);

  const animate = useCallback(() => {
    currentX.current += (targetX.current - currentX.current) * 0.1;
    currentY.current += (targetY.current - currentY.current) * 0.1;

    if (btnRef.current) {
      btnRef.current.style.transform =
        `translate(${currentX.current}px, ${currentY.current}px)`;
    }

    // Keep running while hovered or still moving
    if (isHovered.current || Math.abs(currentX.current) > 0.1 || Math.abs(currentY.current) > 0.1) {
      rafRef.current = requestAnimationFrame(animate);
    } else {
      rafRef.current = null;
    }
  }, []);

  const startAnimation = useCallback(() => {
    if (!rafRef.current) {
      rafRef.current = requestAnimationFrame(animate);
    }
  }, [animate]);

  const handleMouseEnter = useCallback(() => {
    isHovered.current = true;
    setHovered(true);
    startAnimation();
  }, [startAnimation]);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (!btnRef.current) return;
    const rect = btnRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    targetX.current = (e.clientX - centerX) * strength;
    targetY.current = (e.clientY - centerY) * strength;
  }, [strength]);

  const handleMouseLeave = useCallback(() => {
    isHovered.current = false;
    setHovered(false);
    targetX.current = 0;
    targetY.current = 0;
    startAnimation();
  }, [startAnimation]);

  // Cleanup
  useEffect(() => () => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
  }, []);

  const props = {
    ref: btnRef,
    className,
    onMouseEnter: handleMouseEnter,
    onMouseMove: handleMouseMove,
    onMouseLeave: handleMouseLeave,
    onClick,
    style: {
      willChange: 'transform',
      display: 'inline-flex',
      transition: `box-shadow 0.3s ease`,
      boxShadow: hovered ? `0 0 30px ${glowColor}, 0 8px 25px rgba(0,0,0,0.3)` : undefined,
    } as React.CSSProperties,
    ...(href && { href }),
    ...(target && { target }),
    ...(rel && { rel }),
  };

  return <Tag {...props}>{children}</Tag>;
}

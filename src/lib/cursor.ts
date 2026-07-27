import { useRef, useEffect } from 'react';

interface CursorState {
  x: number;
  y: number;
  normX: number; // -1 to 1
  normY: number; // -1 to 1
  velocityX: number;
  velocityY: number;
  speed: number;
}

type CursorCallback = (state: CursorState) => void;

// Singleton cursor tracker — one shared listener for performance
let listeners: Set<CursorCallback> = new Set();
let currentState: CursorState = {
  x: 0, y: 0, normX: 0, normY: 0, velocityX: 0, velocityY: 0, speed: 0
};
let lastX = 0, lastY = 0;
let rafId: number | null = null;

function onMouseMove(e: MouseEvent) {
  const vx = e.clientX - lastX;
  const vy = e.clientY - lastY;
  const speed = Math.sqrt(vx * vx + vy * vy);
  lastX = e.clientX;
  lastY = e.clientY;

  currentState = {
    x: e.clientX,
    y: e.clientY,
    normX: (e.clientX / window.innerWidth) * 2 - 1,
    normY: -((e.clientY / window.innerHeight) * 2 - 1),
    velocityX: vx,
    velocityY: vy,
    speed: Math.min(speed / 20, 1), // 0-1 normalised
  };

  if (!rafId) {
    rafId = requestAnimationFrame(() => {
      rafId = null;
      listeners.forEach(cb => cb(currentState));
    });
  }
}

if (typeof window !== 'undefined') {
  window.addEventListener('mousemove', onMouseMove, { passive: true });
}

/** Subscribe to cursor updates. Returns an unsubscribe function. */
export function subscribeToCursor(cb: CursorCallback): () => void {
  listeners.add(cb);
  cb(currentState); // emit immediately
  return () => listeners.delete(cb);
}

/** React hook: returns a ref that always holds the latest cursor state. */
export function useCursorRef() {
  const ref = useRef<CursorState>(currentState);
  useEffect(() => {
    return subscribeToCursor(state => { ref.current = state; });
  }, []);
  return ref;
}

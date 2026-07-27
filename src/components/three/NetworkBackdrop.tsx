import React, { useRef, useMemo, useEffect, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { generateNetworkData } from './nodeData';
import { useCursorRef } from '../../lib/cursor';

interface SceneProps {
  activeSection: number;
  bootProgress: number;
  isMobile: boolean;
  reducedMotion: boolean;
}

function NetworkScene({ activeSection, bootProgress, isMobile, reducedMotion }: SceneProps) {
  const { camera } = useThree();
  const groupRef = useRef<THREE.Group>(null);
  const pointsRef = useRef<THREE.Points>(null);
  const linesRef = useRef<THREE.LineSegments>(null);

  // Spring-smoothed cursor influence on the group rotation
  const cursorInfluenceX = useRef(0);
  const cursorInfluenceY = useRef(0);

  // Cursor access (ref — no re-renders)
  const cursorRef = useCursorRef();

  const { nodes, edges } = useMemo(() => generateNetworkData(), []);

  const activeNodes = useMemo(() => {
    if (isMobile) return nodes.filter((_, idx) => idx % 2 === 0);
    return nodes;
  }, [nodes, isMobile]);

  const [positions, sizes, colors] = useMemo(() => {
    const posArr = new Float32Array(activeNodes.length * 3);
    const sizeArr = new Float32Array(activeNodes.length);
    const colorArr = new Float32Array(activeNodes.length * 3);

    const tealColor = new THREE.Color('#3DD6C4');
    const violetColor = new THREE.Color('#8B7CF6');
    const dimColor = new THREE.Color('#2A364F');

    activeNodes.forEach((node, i) => {
      posArr[i * 3]     = node.position[0];
      posArr[i * 3 + 1] = node.position[1];
      posArr[i * 3 + 2] = node.position[2];
      sizeArr[i] = node.baseSize;

      const color = node.cluster === 0 ? tealColor : (node.cluster % 2 === 1 ? violetColor : dimColor);
      colorArr[i * 3]     = color.r;
      colorArr[i * 3 + 1] = color.g;
      colorArr[i * 3 + 2] = color.b;
    });

    return [posArr, sizeArr, colorArr];
  }, [activeNodes]);

  const linePositions = useMemo(() => {
    const lineCoords: number[] = [];
    const nodePosMap = new Map<number, [number, number, number]>();
    nodes.forEach(n => nodePosMap.set(n.id, n.position));

    edges.forEach(edge => {
      const p1 = nodePosMap.get(edge.from);
      const p2 = nodePosMap.get(edge.to);
      if (p1 && p2) {
        if (!isMobile || (edge.from % 2 === 0 && edge.to % 2 === 0)) {
          lineCoords.push(...p1, ...p2);
        }
      }
    });

    return new Float32Array(lineCoords);
  }, [nodes, edges, isMobile]);

  // Base node positions saved separately for cursor repulsion
  const basePositions = useMemo(() => {
    const arr = new Float32Array(activeNodes.length * 3);
    activeNodes.forEach((node, i) => {
      arr[i * 3]     = node.position[0];
      arr[i * 3 + 1] = node.position[1];
      arr[i * 3 + 2] = node.position[2];
    });
    return arr;
  }, [activeNodes]);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    const cursor = cursorRef.current;

    // ── Cursor → group parallax tilt ──────────────────────────
    if (!reducedMotion && groupRef.current) {
      const targetX = cursor.normY * 0.06;
      const targetY = cursor.normX * 0.08;

      // Spring blend: slow organic drift + cursor influence
      cursorInfluenceX.current += (targetX - cursorInfluenceX.current) * 0.04;
      cursorInfluenceY.current += (targetY - cursorInfluenceY.current) * 0.04;

      groupRef.current.rotation.x = Math.cos(t * 0.1) * 0.04 + cursorInfluenceX.current;
      groupRef.current.rotation.y = Math.sin(t * 0.15) * 0.08 + cursorInfluenceY.current;
    }

    // ── Camera follow section + cursor depth ────────────────────
    const targetCamY = -activeSection * 0.9;
    const targetCamZ = isMobile ? 6.5 : 5.0;
    const camDepthBias = reducedMotion ? 0 : cursor.speed * 0.3; // cursor speed deepens FOV slightly

    if (!reducedMotion) {
      camera.position.y += (targetCamY - camera.position.y) * 0.05;
      camera.position.z += ((targetCamZ - camDepthBias) - camera.position.z) * 0.05;
    } else {
      camera.position.y = targetCamY;
      camera.position.z = targetCamZ;
    }

    // ── Cursor-reactive particle displacement ──────────────────
    if (pointsRef.current && !isMobile && !reducedMotion) {
      const geometry = pointsRef.current.geometry;
      const posAttr = geometry.attributes.position as THREE.BufferAttribute;

      // Map cursor normalised coords to 3D scene space
      const cursorScene = new THREE.Vector3(cursor.normX * 4, cursor.normY * 4, 2);
      const REPEL_RADIUS = 1.5;
      const REPEL_STR = 0.18 * (1 + cursor.speed * 0.5); // faster cursor = stronger repel

      activeNodes.forEach((_, i) => {
        const bx = basePositions[i * 3];
        const by = basePositions[i * 3 + 1];
        const bz = basePositions[i * 3 + 2];

        const dx = bx - cursorScene.x;
        const dy = by - cursorScene.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        let tx = bx, ty = by;
        if (dist < REPEL_RADIUS && dist > 0) {
          const force = (1 - dist / REPEL_RADIUS) * REPEL_STR;
          tx = bx + (dx / dist) * force;
          ty = by + (dy / dist) * force;
        }

        // Micro-drift for alive feeling
        const drift = Math.sin(t * 0.8 + i * 0.3) * 0.015;
        tx += drift;
        ty += Math.cos(t * 0.6 + i * 0.5) * 0.01;

        const cx = posAttr.getX(i);
        const cy = posAttr.getY(i);
        posAttr.setXY(i, cx + (tx - cx) * 0.12, cy + (ty - cy) * 0.12);
        posAttr.setZ(i, bz);
      });

      posAttr.needsUpdate = true;
    } else if (pointsRef.current) {
      // Mobile / reduced: only micro-drift
      const geometry = pointsRef.current.geometry;
      const posAttr = geometry.attributes.position as THREE.BufferAttribute;
      activeNodes.forEach((_, i) => {
        const bx = basePositions[i * 3];
        const by = basePositions[i * 3 + 1];
        const bz = basePositions[i * 3 + 2];
        posAttr.setXYZ(
          i,
          bx + Math.sin(t * 0.5 + i * 0.4) * 0.01,
          by + Math.cos(t * 0.4 + i * 0.6) * 0.01,
          bz
        );
      });
      posAttr.needsUpdate = true;
    }

    // ── Node color pulsing ─────────────────────────────────────
    if (pointsRef.current) {
      const geometry = pointsRef.current.geometry;
      const colorAttr = geometry.attributes.color as THREE.BufferAttribute;
      if (!colorAttr) return;

      const teal = new THREE.Color('#3DD6C4');
      const violet = new THREE.Color('#8B7CF6');
      const dim = new THREE.Color('#1E2A3E');
      const brightWhite = new THREE.Color('#FFFFFF');
      const cursorHighlight = new THREE.Color('#A0FFF5'); // brighter teal near cursor

      const cursorScene = new THREE.Vector2(cursorRef.current.normX * 4, cursorRef.current.normY * 4);

      activeNodes.forEach((node, i) => {
        const isActiveCluster = node.cluster === activeSection;
        const pulse = Math.sin(t * 4 + node.id) * 0.5 + 0.5;

        // Distance from cursor in 2D scene space
        const nx = basePositions[i * 3];
        const ny = basePositions[i * 3 + 1];
        const cursorDist = cursorScene.distanceTo(new THREE.Vector2(nx, ny));
        const cursorNear = Math.max(0, 1 - cursorDist / 2.0);

        let targetColor = dim;
        if (cursorNear > 0.3 && !reducedMotion) {
          targetColor = cursorHighlight; // cursor proximity brightens nodes
        } else if (isActiveCluster) {
          targetColor = pulse > 0.6 ? brightWhite : teal;
        } else if (node.cluster < activeSection) {
          targetColor = teal;
        } else if (node.cluster === (activeSection + 1) % 6) {
          targetColor = violet;
        }

        const MIX = 0.08;
        const cr = colorAttr.getX(i);
        const cg = colorAttr.getY(i);
        const cb = colorAttr.getZ(i);
        colorAttr.setXYZ(
          i,
          cr + (targetColor.r * bootProgress - cr) * MIX,
          cg + (targetColor.g * bootProgress - cg) * MIX,
          cb + (targetColor.b * bootProgress - cb) * MIX
        );
      });

      colorAttr.needsUpdate = true;
    }
  });

  return (
    <group ref={groupRef} scale={bootProgress}>
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
          <bufferAttribute attach="attributes-color" args={[colors, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={isMobile ? 0.12 : 0.16}
          vertexColors
          transparent
          opacity={0.88 * bootProgress}
          blending={THREE.AdditiveBlending}
          sizeAttenuation
        />
      </points>

      <lineSegments ref={linesRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[linePositions, 3]} />
        </bufferGeometry>
        <lineBasicMaterial
          color="#3DD6C4"
          transparent
          opacity={0.22 * bootProgress}
          blending={THREE.AdditiveBlending}
          linewidth={1}
        />
      </lineSegments>

      <ambientLight intensity={0.4} />
      <pointLight position={[10, 10, 10]} color="#3DD6C4" intensity={0.8} />
      <pointLight position={[-10, -10, -5]} color="#8B7CF6" intensity={0.5} />
    </group>
  );
}

interface NetworkBackdropProps {
  activeSection: number;
}

export function NetworkBackdrop({ activeSection }: NetworkBackdropProps) {
  const [bootProgress, setBootProgress] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 640);
    checkMobile();
    window.addEventListener('resize', checkMobile);

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(motionQuery.matches);

    if (motionQuery.matches) {
      setBootProgress(1);
    } else {
      let startTime: number | null = null;
      const duration = 1400;

      const step = (timestamp: number) => {
        if (!startTime) startTime = timestamp;
        const elapsed = timestamp - startTime;
        const progress = Math.min(elapsed / duration, 1);
        setBootProgress(progress);
        if (progress < 1) requestAnimationFrame(step);
      };

      requestAnimationFrame(step);
    }

    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-void">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 60 }}
        gl={{ antialias: !isMobile, alpha: true, powerPreference: 'high-performance' }}
        dpr={isMobile ? [1, 1.5] : [1, 2]}
      >
        <NetworkScene
          activeSection={activeSection}
          bootProgress={bootProgress}
          isMobile={isMobile}
          reducedMotion={reducedMotion}
        />
      </Canvas>
      <div className="absolute inset-0 pointer-events-none opacity-60"
        style={{ background: 'radial-gradient(ellipse at center, transparent 30%, rgba(10,12,16,0.6) 80%)' }}
      />
    </div>
  );
}

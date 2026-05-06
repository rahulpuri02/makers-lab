"use client";

import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";

const RADIUS = 4;

export function ParticleField({
  count = 120,
  dotColor = "#3B82F6",
  dotOpacity = 0.55,
}: {
  count?: number;
  dotColor?: string;
  dotOpacity?: number;
}) {
  const pointsRef = useRef<THREE.Points>(null);
  const base = useRef<Float32Array | null>(null);
  const countRef = useRef(count);

  const { geometry, initial } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = RADIUS * Math.cbrt(Math.random());
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const x = r * Math.sin(phi) * Math.cos(theta);
      const y = r * Math.sin(phi) * Math.sin(theta);
      const z = r * Math.cos(phi);
      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    return { geometry: geo, initial: new Float32Array(positions) };
  }, [count]);

  countRef.current = count;

  useEffect(() => {
    base.current = initial;
    return () => {
      geometry.dispose();
    };
  }, [geometry, initial]);

  useFrame(({ clock }) => {
    const pos = geometry.getAttribute("position") as THREE.BufferAttribute;
    const arr = pos.array as Float32Array;
    const t = clock.elapsedTime;
    const orig = base.current;
    const n = countRef.current;
    if (!orig) return;
    for (let i = 0; i < n; i++) {
      const ix = i * 3;
      arr[ix] = orig[ix] + Math.sin(t * 0.15 + i * 0.05) * 0.04;
      arr[ix + 1] = orig[ix + 1] + Math.cos(t * 0.12 + i * 0.04) * 0.04;
      arr[ix + 2] = orig[ix + 2] + Math.sin(t * 0.1 + i * 0.03) * 0.03;
    }
    pos.needsUpdate = true;
  });

  return (
    <points ref={pointsRef} geometry={geometry}>
      <pointsMaterial
        color={dotColor}
        size={0.022}
        transparent
        opacity={dotOpacity}
        depthWrite={false}
        sizeAttenuation
      />
    </points>
  );
}

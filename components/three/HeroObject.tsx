"use client";

import { Center, Float, OrbitControls } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { useReducedMotion } from "framer-motion";
import { Suspense, useEffect, useMemo, useState } from "react";
import * as THREE from "three";
import { useTheme } from "@/components/providers/ThemeProvider";
import { useMediaQuery } from "@/hooks/useMediaQuery";

/** Full card + WebGL clear use the same tone in light mode (no gray/white split). */
const STUDIO = {
  light: "#dce3eb",
  dark: "#3d4f5f",
} as const;

const VIEWPORT_H = "min(520px, 64dvh)";

function CircuitBoard({
  autoRotate,
  studioBackground,
  compact,
}: {
  autoRotate: boolean;
  studioBackground: string;
  compact: boolean;
}) {
  const boardGeo = useMemo(() => new THREE.BoxGeometry(3, 0.08, 2), []);
  const boardMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#5a6d7e",
        metalness: 0.48,
        roughness: 0.45,
        emissive: "#0c4a6e",
        emissiveIntensity: 0.045,
      }),
    []
  );

  const chipGeo = useMemo(() => new THREE.BoxGeometry(0.2, 0.12, 0.15), []);
  const chipMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#38bdf8",
        metalness: 0.5,
        roughness: 0.32,
        emissive: "#0284c7",
        emissiveIntensity: 0.08,
      }),
    []
  );

  const pinGeo = useMemo(
    () => new THREE.CylinderGeometry(0.015, 0.015, 0.2, 8),
    []
  );
  const pinMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#64748b",
        metalness: 0.55,
        roughness: 0.35,
      }),
    []
  );

  const capGeo = useMemo(
    () => new THREE.CylinderGeometry(0.06, 0.06, 0.2, 12),
    []
  );
  const capMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#94a3b8",
        metalness: 0.5,
        roughness: 0.28,
        emissive: "#7c3aed",
        emissiveIntensity: 0.06,
      }),
    []
  );

  const connectorGeo = useMemo(
    () => new THREE.BoxGeometry(0.6, 0.15, 0.1),
    []
  );
  const connectorMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#576574",
        metalness: 0.55,
        roughness: 0.38,
        emissive: "#0e7490",
        emissiveIntensity: 0.05,
      }),
    []
  );

  const MODEL_SCALE = 1.34;

  useEffect(() => {
    return () => {
      boardGeo.dispose();
      boardMat.dispose();
      chipGeo.dispose();
      chipMat.dispose();
      pinGeo.dispose();
      pinMat.dispose();
      capGeo.dispose();
      capMat.dispose();
      connectorGeo.dispose();
      connectorMat.dispose();
    };
  }, [
    boardGeo,
    boardMat,
    chipGeo,
    chipMat,
    pinGeo,
    pinMat,
    capGeo,
    capMat,
    connectorGeo,
    connectorMat,
  ]);

  const chipPositions = useMemo(() => {
    const positions: [number, number, number][] = [];
    for (let row = 0; row < 2; row++) {
      for (let col = 0; col < 4; col++) {
        const x = -1.1 + col * 0.75;
        const z = -0.35 + row * 0.7;
        positions.push([x, 0.1, z]);
      }
    }
    return positions;
  }, []);

  const pinTransforms = useMemo(() => {
    const pins: {
      position: [number, number, number];
      rotation: [number, number, number];
    }[] = [];
    const y = -0.02;
    const rot: [number, number, number] = [Math.PI / 2, 0, 0];
    const longCount = 5;
    for (let i = 0; i < longCount; i++) {
      const t = i / (longCount - 1 || 1);
      const x = -1.35 + t * 2.7;
      pins.push({ position: [x, y, -0.98], rotation: rot });
    }
    for (let i = 0; i < longCount; i++) {
      const t = i / (longCount - 1 || 1);
      const x = -1.35 + t * 2.7;
      pins.push({ position: [x, y, 0.98], rotation: rot });
    }
    for (let i = 0; i < 5; i++) {
      const t = i / 4;
      const z = -0.85 + t * 1.7;
      pins.push({ position: [-1.52, y, z], rotation: rot });
    }
    for (let i = 0; i < 5; i++) {
      const t = i / 4;
      const z = -0.85 + t * 1.7;
      pins.push({ position: [1.52, y, z], rotation: rot });
    }
    return pins;
  }, []);

  const capPositions: [number, number, number][] = useMemo(
    () => [
      [-1.1, 0.12, 0.75],
      [1.0, 0.12, 0.65],
      [0.2, 0.12, -0.7],
      [-0.5, 0.12, -0.55],
    ],
    []
  );

  return (
    <>
      <color attach="background" args={[studioBackground]} />
      <ambientLight intensity={0.58} />
      <directionalLight
        position={[5, 7, 5]}
        intensity={0.85}
        color="#fefce8"
      />
      <directionalLight
        position={[-4, 4, -4]}
        intensity={0.38}
        color="#bae6fd"
      />
      <pointLight position={[3, 2, 4]} intensity={0.9} color="#7dd3fc" />
      <pointLight position={[-3, 1.5, -3]} intensity={0.55} color="#c4b5fd" />
      <hemisphereLight args={["#f1f5f9", "#64748b", 0.45]} />
      <Float floatIntensity={0.1} speed={1.05} rotationIntensity={0.08}>
        <Center>
          <group scale={MODEL_SCALE}>
            <mesh geometry={boardGeo} material={boardMat} />
            {chipPositions.map((pos, i) => (
              <mesh
                key={`chip-${i}`}
                geometry={chipGeo}
                material={chipMat}
                position={pos}
              />
            ))}
            {pinTransforms.map((pin, i) => (
              <mesh
                key={`pin-${i}`}
                geometry={pinGeo}
                material={pinMat}
                position={pin.position}
                rotation={pin.rotation}
              />
            ))}
            {capPositions.map((pos, i) => (
              <mesh
                key={`cap-${i}`}
                geometry={capGeo}
                material={capMat}
                position={pos}
                rotation={[Math.PI / 2, 0, 0]}
              />
            ))}
            <mesh
              geometry={connectorGeo}
              material={connectorMat}
              position={[0, 0.12, -1.05]}
            />
          </group>
        </Center>
      </Float>
      <OrbitControls
        makeDefault
        autoRotate={autoRotate}
        autoRotateSpeed={0.4}
        enableZoom
        enablePan={false}
        minDistance={compact ? 5.85 : 4.85}
        maxDistance={compact ? 13.5 : 12}
        enableDamping
        dampingFactor={0.08}
        minPolarAngle={0.18}
        maxPolarAngle={Math.PI / 2.08}
      />
    </>
  );
}

function HeroStaticFallback() {
  return (
    <div
      className="flex w-full items-center justify-center rounded-2xl border border-[var(--border)] bg-[#dce3eb] dark:bg-bg-surface"
      style={{ height: VIEWPORT_H, minHeight: 420 }}
      aria-hidden
    >
      <p className="px-4 text-center font-mono text-xs text-text-muted">
        3D preview reduced — enable motion in system settings to interact.
      </p>
    </div>
  );
}

export default function HeroObject() {
  const prefersReduced = useReducedMotion();
  const { theme } = useTheme();
  const isLight = theme === "light";
  const compact = useMediaQuery("(max-width: 640px)");
  const [autoRotate, setAutoRotate] = useState(true);

  const studioBackground = isLight ? STUDIO.light : STUDIO.dark;
  const frameBg = isLight ? "bg-[#dce3eb]" : "bg-bg-elevated";

  const heroFrameStyle = compact
    ? { height: "min(360px, 50dvh)", minHeight: 240 }
    : { height: VIEWPORT_H, minHeight: 420 };

  /* Default: full board in view with padding; orbit allows zooming in. */
  const heroCamera = compact
    ? {
        position: [0, 0.16, 9.35] as [number, number, number],
        fov: 41,
        near: 0.1,
        far: 80,
      }
    : {
        position: [0, 0.18, 7.95] as [number, number, number],
        fov: 37,
        near: 0.1,
        far: 80,
      };

  if (prefersReduced) {
    return <HeroStaticFallback />;
  }

  return (
    <div className="mx-auto w-full max-w-xl lg:max-w-none">
      <div
        className={`canvas-interactive relative w-full overflow-hidden rounded-2xl border border-[var(--border)] shadow-[var(--shadow-md)] ${frameBg}`}
        style={heroFrameStyle}
        onPointerEnter={() => setAutoRotate(false)}
        onPointerLeave={() => setAutoRotate(true)}
      >
        <Canvas
          className="block h-full w-full"
          style={{ height: "100%", width: "100%" }}
          camera={heroCamera}
          gl={{
            antialias: true,
            alpha: false,
            powerPreference: "high-performance",
          }}
          dpr={[1, 2]}
          aria-label="Interactive 3D model of an abstract circuit assembly. Drag or pinch to rotate."
        >
          <Suspense fallback={null}>
            <CircuitBoard
              autoRotate={autoRotate}
              studioBackground={studioBackground}
              compact={compact}
            />
          </Suspense>
        </Canvas>
      </div>
      <p className="mt-3 w-full text-center font-mono text-[0.7rem] text-text-muted">
        Drag or pinch to rotate · pause on hover
      </p>
    </div>
  );
}

"use client";

import { OrbitControls, Preload } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { useReducedMotion } from "framer-motion";
import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { ParticleField } from "@/components/three/ParticleField";
import { useTheme } from "@/components/providers/ThemeProvider";
import { useMediaQuery } from "@/hooks/useMediaQuery";

function ArmModel({
  swayRef,
  elbowRef,
  gripLRef,
  gripRRef,
}: {
  swayRef: React.RefObject<THREE.Group>;
  elbowRef: React.RefObject<THREE.Group>;
  gripLRef: React.RefObject<THREE.Mesh>;
  gripRRef: React.RefObject<THREE.Mesh>;
}) {
  const bodyMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#94a3b8",
        metalness: 0.55,
        roughness: 0.38,
      }),
    []
  );
  const jointMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#60a5fa",
        metalness: 0.65,
        roughness: 0.22,
        emissive: "#2563eb",
        emissiveIntensity: 0.22,
      }),
    []
  );
  const accentMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#22d3ee",
        metalness: 0.75,
        roughness: 0.15,
        emissive: "#06b6d4",
        emissiveIntensity: 0.18,
      }),
    []
  );

  const baseGeo = useMemo(
    () => new THREE.CylinderGeometry(1.2, 1.5, 0.4, 32),
    []
  );
  const shoulderMountGeo = useMemo(
    () => new THREE.CylinderGeometry(0.3, 0.3, 0.8, 16),
    []
  );
  const shoulderJointGeo = useMemo(
    () => new THREE.SphereGeometry(0.35, 32, 32),
    []
  );
  const upperArmGeo = useMemo(
    () => new THREE.CylinderGeometry(0.18, 0.22, 1.8, 16),
    []
  );
  const elbowJointGeo = useMemo(
    () => new THREE.SphereGeometry(0.28, 32, 32),
    []
  );
  const forearmGeo = useMemo(
    () => new THREE.CylinderGeometry(0.14, 0.18, 1.4, 16),
    []
  );
  const wristJointGeo = useMemo(
    () => new THREE.SphereGeometry(0.22, 32, 32),
    []
  );
  const wristRotateGeo = useMemo(
    () => new THREE.CylinderGeometry(0.12, 0.12, 0.3, 16),
    []
  );
  const gripperGeo = useMemo(
    () => new THREE.BoxGeometry(0.08, 0.4, 0.12),
    []
  );
  const ringGeo = useMemo(
    () => new THREE.TorusGeometry(0.32, 0.02, 8, 32),
    []
  );

  useEffect(() => {
    const geos = [
      baseGeo,
      shoulderMountGeo,
      shoulderJointGeo,
      upperArmGeo,
      elbowJointGeo,
      forearmGeo,
      wristJointGeo,
      wristRotateGeo,
      gripperGeo,
      ringGeo,
    ];
    const mats = [bodyMat, jointMat, accentMat];
    return () => {
      geos.forEach((g) => g.dispose());
      mats.forEach((m) => m.dispose());
    };
  }, [
    baseGeo,
    shoulderMountGeo,
    shoulderJointGeo,
    upperArmGeo,
    elbowJointGeo,
    forearmGeo,
    wristJointGeo,
    wristRotateGeo,
    gripperGeo,
    ringGeo,
    bodyMat,
    jointMat,
    accentMat,
  ]);

  return (
    <group scale={0.78} position={[0, -1.35, 0]}>
      <mesh geometry={baseGeo} material={bodyMat} position={[0, 0.2, 0]} />
      <mesh
        geometry={ringGeo}
        material={accentMat}
        position={[0, 0.2, 0]}
        rotation={[Math.PI / 2, 0, 0]}
      />
      <group ref={swayRef} position={[0, 0.4, 0]}>
        <mesh
          geometry={shoulderMountGeo}
          material={bodyMat}
          position={[0, 0.4, 0]}
        />
        <mesh
          geometry={shoulderJointGeo}
          material={jointMat}
          position={[0, 0.9, 0]}
        />
        <mesh
          geometry={upperArmGeo}
          material={bodyMat}
          position={[0, 1.8, 0]}
        />
        <group ref={elbowRef} position={[0, 2.7, 0]}>
          <mesh geometry={elbowJointGeo} material={jointMat} />
          <mesh
            geometry={forearmGeo}
            material={bodyMat}
            position={[0, 0.75, 0]}
          />
          <mesh
            geometry={wristJointGeo}
            material={jointMat}
            position={[0, 1.45, 0]}
          />
          <mesh
            geometry={wristRotateGeo}
            material={bodyMat}
            position={[0, 1.65, 0]}
          />
          <mesh
            ref={gripLRef}
            geometry={gripperGeo}
            material={bodyMat}
            position={[-0.1, 1.95, 0]}
          />
          <mesh
            ref={gripRRef}
            geometry={gripperGeo}
            material={bodyMat}
            position={[0.1, 1.95, 0]}
          />
        </group>
      </group>
    </group>
  );
}

function ArmScene({
  autoRotate,
  variant,
  compact,
}: {
  autoRotate: boolean;
  variant: "light" | "dark";
  compact: boolean;
}) {
  const swayRef = useRef<THREE.Group>(null);
  const elbowRef = useRef<THREE.Group>(null);
  const gripLRef = useRef<THREE.Mesh>(null);
  const gripRRef = useRef<THREE.Mesh>(null);

  const isLight = variant === "light";
  const bg = isLight ? "#dce3eb" : "#283046";
  const particleColor = isLight ? "#64748b" : "#3B82F6";
  const particleCount = isLight ? 72 : 90;

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    if (swayRef.current) {
      swayRef.current.rotation.y = Math.sin(t * 0.5) * 0.14;
    }
    if (elbowRef.current) {
      elbowRef.current.rotation.z = Math.sin(t * 0.3 + 1) * 0.1;
    }
    const open = (Math.sin((t * Math.PI) / 2) + 1) / 2;
    const spread = THREE.MathUtils.lerp(0.06, 0.16, open);
    if (gripLRef.current) gripLRef.current.position.x = -spread;
    if (gripRRef.current) gripRRef.current.position.x = spread;
  });

  return (
    <>
      <color attach="background" args={[bg]} />
      <ambientLight intensity={isLight ? 1.05 : 0.92} />
      <directionalLight
        position={[4, 8, 5]}
        intensity={isLight ? 1.15 : 1.35}
        color="#ffffff"
      />
      <directionalLight
        position={[-5, 3, -4]}
        intensity={isLight ? 0.42 : 0.55}
        color={isLight ? "#94a3b8" : "#bfdbfe"}
      />
      <pointLight
        position={[4, 3, 5]}
        intensity={isLight ? 1.9 : 2.8}
        color="#60a5fa"
      />
      <pointLight
        position={[-4, 2, -4]}
        intensity={isLight ? 1.35 : 2}
        color="#22d3ee"
      />
      <spotLight
        position={[0, 9, 1]}
        angle={0.5}
        penumbra={0.85}
        intensity={isLight ? 1.05 : 1.4}
        color="#f8fafc"
      />
      <hemisphereLight
        args={
          isLight
            ? (["#f8fafc", "#cbd5e1", 0.72] as [string, string, number])
            : (["#cbd5e1", "#1e293b", 0.65] as [string, string, number])
        }
      />
      <ArmModel
        swayRef={swayRef}
        elbowRef={elbowRef}
        gripLRef={gripLRef}
        gripRRef={gripRRef}
      />
      <ParticleField
        count={particleCount}
        dotColor={particleColor}
        dotOpacity={isLight ? 0.38 : 0.55}
      />
      <OrbitControls
        autoRotate={autoRotate}
        autoRotateSpeed={0.5}
        enableZoom
        enablePan={false}
        minDistance={compact ? 6.35 : 5.25}
        maxDistance={compact ? 15.5 : 14}
        enableDamping
        dampingFactor={0.06}
        minPolarAngle={0.42}
        maxPolarAngle={1.38}
        target={[0, 0.84, 0]}
      />
      <Preload all />
    </>
  );
}

function ArmReducedFallback() {
  return (
    <div
      className="flex h-[min(42dvh,380px)] min-h-[248px] w-full items-center justify-center rounded-2xl border border-[var(--border)] bg-bg-surface shadow-[var(--shadow-md)] sm:h-[min(48dvh,520px)] sm:min-h-[300px] md:min-h-[480px] lg:min-h-[620px]"
      role="img"
      aria-label="Stylized illustration of the robotic arm capstone project"
    >
      <div className="h-48 w-32 rounded-lg border border-accent-blue/40 bg-gradient-to-b from-bg-elevated to-bg-base shadow-glow" />
    </div>
  );
}

export default function RoboticArmViewer() {
  const prefersReduced = useReducedMotion();
  const { theme } = useTheme();
  const isLight = theme === "light";
  const compact = useMediaQuery("(max-width: 640px)");
  const [pauseOrbit, setPauseOrbit] = useState(false);

  /* Default framing: full arm visible ~60–65% of frame height; pinch can zoom in. */
  const armCamera = compact
    ? { position: [0, 2.12, 9.15] as [number, number, number], fov: 44 }
    : { position: [0, 2.32, 7.65] as [number, number, number], fov: 39 };

  if (prefersReduced) {
    return <ArmReducedFallback />;
  }

  const frameClass = isLight
    ? "border-[var(--border)] bg-[var(--studio-surface)] shadow-[var(--shadow-md)] ring-1 ring-black/[0.04]"
    : "border-white/15 bg-[#1a1d24]";

  const hintClass = isLight
    ? "mt-3 text-center font-mono text-[0.7rem] text-text-muted lg:text-left"
    : "mt-3 text-center font-mono text-[0.7rem] text-white/50 lg:text-left";

  return (
    <div className="flex h-full min-h-[248px] flex-1 flex-col sm:min-h-[300px] md:min-h-[480px] lg:min-h-[620px]">
      <div
        className={`canvas-interactive relative flex min-h-[inherit] flex-1 overflow-hidden rounded-2xl border p-1 ${frameClass}`}
      >
        <div
          className={`pointer-events-none absolute inset-0 rounded-2xl ${
            isLight
              ? "shadow-[inset_0_1px_0_rgba(255,255,255,0.65)]"
              : "shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]"
          }`}
          aria-hidden
        />
        <Canvas
          className="h-[min(42dvh,380px)] min-h-[248px] w-full rounded-xl sm:h-[min(48dvh,520px)] sm:min-h-[300px] md:h-[480px] lg:h-[612px]"
          camera={armCamera}
          gl={{ antialias: true, alpha: false, powerPreference: "high-performance" }}
          dpr={[1, 2]}
          onPointerEnter={() => setPauseOrbit(true)}
          onPointerLeave={() => setPauseOrbit(false)}
          aria-label="Interactive 3D model of the capstone robotic arm"
          aria-describedby="capstone-spec-copy"
        >
          <Suspense fallback={null}>
            <ArmScene
              autoRotate={!pauseOrbit}
              variant={isLight ? "light" : "dark"}
              compact={compact}
            />
          </Suspense>
        </Canvas>
      </div>
      <p className={hintClass}>
        Drag or pinch to rotate · release to auto-spin
      </p>
    </div>
  );
}

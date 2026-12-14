"use client";

import React, { useRef, useEffect, Suspense } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  Environment,
  ContactShadows,
  OrbitControls,
  Float,
} from "@react-three/drei";
import * as THREE from "three";
import EyewearModel from "./EyewearModel";
import { EyewearSilhouette } from "@/assets/data/products";

interface HeroSceneProps {
  silhouette: EyewearSilhouette;
  frameColor: string;
  lensColor: string;
  inspectionMode: boolean;
  onToggleInspection: () => void;
  scrollProgress: number;
}

function HeroRig({
  silhouette,
  frameColor,
  lensColor,
  inspectionMode,
  onToggleInspection,
  scrollProgress,
}: HeroSceneProps) {
  const groupRef = useRef<THREE.Group>(null);
  const { camera, pointer } = useThree();

  useEffect(() => {
    if (!inspectionMode) {
      camera.position.set(0, 0.15, 4.2);
      camera.lookAt(0, 0, 0);
    }
  }, [inspectionMode, camera]);

  useFrame((state, delta) => {
    if (!groupRef.current) return;

    if (!inspectionMode) {
      const targetRotY = state.clock.elapsedTime * 0.22 + pointer.x * 0.45;
      const targetRotX = pointer.y * 0.22;

      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        targetRotY,
        delta * 3
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        targetRotX,
        delta * 3
      );

      const targetZ = THREE.MathUtils.lerp(4.2, 2.35, scrollProgress);
      camera.position.z = THREE.MathUtils.lerp(
        camera.position.z,
        targetZ,
        delta * 4
      );
    }
  });

  return (
    <>
      <ambientLight intensity={0.45} />
      <spotLight
        position={[4, 6, 5]}
        angle={0.35}
        penumbra={1}
        intensity={2.2}
        castShadow
        color="#FFF8EE"
      />
      <spotLight
        position={[-5, 2, -3]}
        angle={0.4}
        penumbra={1}
        intensity={1.2}
        color="#C8B08A"
      />

      <Float
        speed={inspectionMode ? 0 : 1.6}
        rotationIntensity={inspectionMode ? 0 : 0.15}
        floatIntensity={inspectionMode ? 0 : 0.35}
      >
        <group ref={groupRef}>
          <EyewearModel
            silhouette={silhouette}
            frameColor={frameColor}
            lensColor={lensColor}
            scale={1.15}
            onClick={onToggleInspection}
          />
        </group>
      </Float>

      <ContactShadows
        position={[0, -1.2, 0]}
        opacity={0.45}
        scale={8}
        blur={2.4}
        far={4}
        color="#000000"
      />
      <Environment preset="studio" />

      {inspectionMode && (
        <OrbitControls
          enablePan={false}
          enableZoom={true}
          minDistance={2.0}
          maxDistance={6.0}
          autoRotate={false}
        />
      )}
    </>
  );
}

export default function HeroScene(props: HeroSceneProps) {
  return (
    <Canvas
      shadows
      dpr={[1, 2]}
      camera={{ position: [0, 0.15, 4.2], fov: 38 }}
      style={{ width: "100%", height: "100%" }}
      gl={{ antialias: true, alpha: true }}
    >
      <Suspense fallback={null}>
        <HeroRig {...props} />
      </Suspense>
    </Canvas>
  );
}

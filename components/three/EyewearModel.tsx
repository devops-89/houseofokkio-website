"use client";

import React, { useMemo } from "react";
import * as THREE from "three";
import { EyewearSilhouette } from "@/assets/data/products";

interface EyewearModelProps {
  silhouette?: EyewearSilhouette;
  frameColor?: string;
  lensColor?: string;
  scale?: number;
  position?: [number, number, number];
  rotation?: [number, number, number];
  onClick?: () => void;
}

interface SilhouetteConfig {
  lensW: number;
  lensH: number;
  rimThickness: number;
  bridgeW: number;
  doubleBridge: boolean;
  isMetal: boolean;
  cornerRadius: number;
  templeThickness: number;
}

const SILHOUETTE_CONFIGS: Record<EyewearSilhouette, SilhouetteConfig> = {
  wayfarer: {
    lensW: 0.92,
    lensH: 0.72,
    rimThickness: 0.11,
    bridgeW: 0.24,
    doubleBridge: false,
    isMetal: false,
    cornerRadius: 0.16,
    templeThickness: 0.085,
  },
  rectangle: {
    lensW: 1.02,
    lensH: 0.52,
    rimThickness: 0.095,
    bridgeW: 0.22,
    doubleBridge: false,
    isMetal: false,
    cornerRadius: 0.08,
    templeThickness: 0.08,
  },
  aviator: {
    lensW: 1.0,
    lensH: 0.82,
    rimThickness: 0.045,
    bridgeW: 0.22,
    doubleBridge: true,
    isMetal: true,
    cornerRadius: 0.28,
    templeThickness: 0.035,
  },
  square: {
    lensW: 0.98,
    lensH: 0.86,
    rimThickness: 0.13,
    bridgeW: 0.24,
    doubleBridge: false,
    isMetal: false,
    cornerRadius: 0.12,
    templeThickness: 0.11,
  },
  metal: {
    lensW: 0.88,
    lensH: 0.68,
    rimThickness: 0.038,
    bridgeW: 0.24,
    doubleBridge: false,
    isMetal: true,
    cornerRadius: 0.22,
    templeThickness: 0.03,
  },
};

function createRoundedRectShape(
  w: number,
  h: number,
  r: number
): THREE.Shape {
  const shape = new THREE.Shape();
  const x = -w / 2;
  const y = -h / 2;
  shape.moveTo(x + r, y);
  shape.lineTo(x + w - r, y);
  shape.quadraticCurveTo(x + w, y, x + w, y + r);
  shape.lineTo(x + w, y + h - r);
  shape.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  shape.lineTo(x + r, y + h);
  shape.quadraticCurveTo(x, y + h, x, y + h - r);
  shape.lineTo(x, y + r);
  shape.quadraticCurveTo(x, y, x + r, y);
  return shape;
}

export default function EyewearModel({
  silhouette = "wayfarer",
  frameColor = "#111111",
  lensColor = "#16181A",
  scale = 1,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  onClick,
}: EyewearModelProps) {
  const cfg = SILHOUETTE_CONFIGS[silhouette];

  const { rimGeo, lensGeo, templeGeo } = useMemo(() => {
    const outerW = cfg.lensW + cfg.rimThickness * 2;
    const outerH = cfg.lensH + cfg.rimThickness * 2;
    const outerR = Math.min(cfg.cornerRadius + cfg.rimThickness * 0.5, outerH / 2 - 0.01);

    const rimShape = createRoundedRectShape(outerW, outerH, outerR);
    const holePath = createRoundedRectShape(
      cfg.lensW,
      cfg.lensH,
      Math.min(cfg.cornerRadius, cfg.lensH / 2 - 0.01)
    );
    rimShape.holes.push(holePath);

    const rimExtrude = new THREE.ExtrudeGeometry(rimShape, {
      depth: cfg.isMetal ? 0.045 : 0.09,
      bevelEnabled: true,
      bevelThickness: cfg.isMetal ? 0.012 : 0.025,
      bevelSize: cfg.isMetal ? 0.01 : 0.02,
      bevelSegments: 4,
      curveSegments: 24,
    });
    rimExtrude.center();

    const lensShape = createRoundedRectShape(
      cfg.lensW + 0.015,
      cfg.lensH + 0.015,
      Math.min(cfg.cornerRadius, cfg.lensH / 2 - 0.01)
    );
    const lensExtrude = new THREE.ExtrudeGeometry(lensShape, {
      depth: 0.02,
      bevelEnabled: false,
      curveSegments: 24,
    });
    lensExtrude.center();

    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(0, 0.01, -0.75),
      new THREE.Vector3(0, 0.0, -1.55),
      new THREE.Vector3(0, -0.18, -2.05),
      new THREE.Vector3(0, -0.34, -2.2),
    ]);
    const templeTube = new THREE.TubeGeometry(
      curve,
      32,
      cfg.templeThickness * 0.5,
      12,
      false
    );

    return {
      rimGeo: rimExtrude,
      lensGeo: lensExtrude,
      templeGeo: templeTube,
    };
  }, [cfg]);

  const offsetX = cfg.lensW / 2 + cfg.rimThickness + cfg.bridgeW / 2;
  const templeX = offsetX + cfg.lensW / 2 + cfg.rimThickness * 0.85;

  const isClearLens =
    lensColor.toLowerCase() === "#dde4e8" ||
    lensColor.toLowerCase() === "#ffffff";

  return (
    <group
      position={position}
      rotation={rotation}
      scale={scale}
      onClick={(e) => {
        if (onClick) {
          e.stopPropagation();
          onClick();
        }
      }}
    >
      {/* Left Rim & Lens */}
      <group position={[-offsetX, 0, 0]} rotation={[0, 0.05, 0]}>
        <mesh geometry={rimGeo} castShadow receiveShadow>
          <meshPhysicalMaterial
            color={frameColor}
            roughness={cfg.isMetal ? 0.22 : 0.14}
            metalness={cfg.isMetal ? 0.88 : 0.08}
            clearcoat={cfg.isMetal ? 0.4 : 0.9}
            clearcoatRoughness={0.1}
          />
        </mesh>
        <mesh geometry={lensGeo} position={[0, 0, 0.005]}>
          <meshPhysicalMaterial
            color={lensColor}
            transparent
            opacity={isClearLens ? 0.28 : 0.84}
            roughness={0.04}
            metalness={0.12}
            ior={1.52}
            reflectivity={0.95}
            clearcoat={1}
            clearcoatRoughness={0.04}
          />
        </mesh>
      </group>

      {/* Right Rim & Lens */}
      <group position={[offsetX, 0, 0]} rotation={[0, -0.05, 0]}>
        <mesh geometry={rimGeo} castShadow receiveShadow>
          <meshPhysicalMaterial
            color={frameColor}
            roughness={cfg.isMetal ? 0.22 : 0.14}
            metalness={cfg.isMetal ? 0.88 : 0.08}
            clearcoat={cfg.isMetal ? 0.4 : 0.9}
            clearcoatRoughness={0.1}
          />
        </mesh>
        <mesh geometry={lensGeo} position={[0, 0, 0.005]}>
          <meshPhysicalMaterial
            color={lensColor}
            transparent
            opacity={isClearLens ? 0.28 : 0.84}
            roughness={0.04}
            metalness={0.12}
            ior={1.52}
            reflectivity={0.95}
            clearcoat={1}
            clearcoatRoughness={0.04}
          />
        </mesh>
      </group>

      {/* Nose Bridge */}
      <mesh position={[0, cfg.lensH * 0.18, 0.02]} castShadow>
        <boxGeometry
          args={[cfg.bridgeW + 0.12, cfg.isMetal ? 0.035 : 0.09, 0.06]}
        />
        <meshPhysicalMaterial
          color={frameColor}
          roughness={cfg.isMetal ? 0.22 : 0.14}
          metalness={cfg.isMetal ? 0.88 : 0.08}
          clearcoat={0.8}
        />
      </mesh>

      {/* Double Brow Bar for Aviator */}
      {cfg.doubleBridge && (
        <mesh position={[0, cfg.lensH * 0.44, 0.02]} castShadow>
          <boxGeometry args={[cfg.bridgeW + cfg.lensW * 0.7, 0.03, 0.04]} />
          <meshPhysicalMaterial
            color={frameColor}
            roughness={0.22}
            metalness={0.88}
          />
        </mesh>
      )}

      {/* Left Hinge & Temple */}
      <group position={[-templeX, cfg.lensH * 0.25, -0.04]}>
        <mesh position={[0.02, 0, 0.02]} castShadow>
          <boxGeometry args={[0.08, 0.06, 0.08]} />
          <meshStandardMaterial
            color="#C8B08A"
            metalness={0.92}
            roughness={0.2}
          />
        </mesh>
        <mesh geometry={templeGeo} castShadow>
          <meshPhysicalMaterial
            color={frameColor}
            roughness={cfg.isMetal ? 0.22 : 0.16}
            metalness={cfg.isMetal ? 0.88 : 0.08}
            clearcoat={0.75}
          />
        </mesh>
      </group>

      {/* Right Hinge & Temple */}
      <group position={[templeX, cfg.lensH * 0.25, -0.04]}>
        <mesh position={[-0.02, 0, 0.02]} castShadow>
          <boxGeometry args={[0.08, 0.06, 0.08]} />
          <meshStandardMaterial
            color="#C8B08A"
            metalness={0.92}
            roughness={0.2}
          />
        </mesh>
        <mesh geometry={templeGeo} castShadow>
          <meshPhysicalMaterial
            color={frameColor}
            roughness={cfg.isMetal ? 0.22 : 0.16}
            metalness={cfg.isMetal ? 0.88 : 0.08}
            clearcoat={0.75}
          />
        </mesh>
      </group>
    </group>
  );
}

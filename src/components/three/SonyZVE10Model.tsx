import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface SonyZVE10ModelProps {
  isHovered: boolean;
  isDimmed: boolean;
  onHoverStart: () => void;
  onHoverEnd: () => void;
  onClick: () => void;
  position?: [number, number, number];
}

export const SonyZVE10Model: React.FC<SonyZVE10ModelProps> = ({
  isHovered,
  isDimmed,
  onHoverStart,
  onHoverEnd,
  onClick,
  position = [1.85, -0.32, 0],
}) => {
  const groupRef = useRef<THREE.Group>(null);

  // Procedural SONY & ZV-E10 front/top branding texture
  const bodyFrontTexture = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 320;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.fillStyle = '#18181b';
      ctx.fillRect(0, 0, 512, 320);

      // Subtle leatherette grain
      ctx.fillStyle = 'rgba(255,255,255,0.02)';
      for (let i = 0; i < 600; i++) {
        ctx.fillRect(Math.random() * 512, Math.random() * 320, 2, 2);
      }

      // SONY logo (top-left)
      ctx.fillStyle = '#f4f4f5';
      ctx.font = '700 24px serif';
      ctx.fillText('SONY', 135, 48);

      // Alpha (α) symbol (top-right)
      ctx.fillStyle = '#e4e4e7';
      ctx.font = '500 26px serif';
      ctx.fillText('α', 452, 48);
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }, []);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      const targetY = position[1] + Math.sin(t * 1.4 + 1.5) * 0.055;
      groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, targetY, delta * 4);

      const targetScale = isDimmed ? 0.92 : isHovered ? 1.08 : 1;
      groupRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), delta * 5);

      // Default: 3/4 side angle with gentle mouse-follow. Hovered: faces viewer
      const targetRotY = isHovered ? 0.0 : -0.68 + state.pointer.x * 0.1;
      const targetRotX = isHovered ? 0.04 : 0.1 - state.pointer.y * 0.06;
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetRotY, delta * 5);
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetRotX, delta * 5);
    }
  });

  return (
    <group
      ref={groupRef}
      position={position}
      rotation={[0.1, -0.68, 0]}
      onPointerOver={(e) => {
        e.stopPropagation();
        document.body.style.cursor = 'pointer';
        onHoverStart();
      }}
      onPointerOut={(e) => {
        e.stopPropagation();
        document.body.style.cursor = 'auto';
        onHoverEnd();
      }}
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
    >
      {/* Main Compact Mirrorless Body */}
      <mesh castShadow receiveShadow position={[0, 0, 0]}>
        <boxGeometry args={[1.45, 0.88, 0.56]} />
        <meshStandardMaterial map={bodyFrontTexture} metalness={0.5} roughness={0.48} />
      </mesh>

      {/* Ergonomic Textured Right-Hand Grip */}
      <mesh castShadow receiveShadow position={[-0.6, -0.02, 0.16]}>
        <boxGeometry args={[0.32, 0.84, 0.44]} />
        <meshStandardMaterial color="#101012" metalness={0.15} roughness={0.88} />
      </mesh>

      {/* Top Plate */}
      <mesh castShadow position={[0, 0.46, 0]}>
        <boxGeometry args={[1.42, 0.06, 0.52]} />
        <meshStandardMaterial color="#202024" metalness={0.7} roughness={0.3} />
      </mesh>

      {/* Multi-Interface Hot Shoe */}
      <mesh position={[0.02, 0.505, -0.04]}>
        <boxGeometry args={[0.26, 0.025, 0.24]} />
        <meshStandardMaterial color="#2e2e33" metalness={0.85} roughness={0.25} />
      </mesh>

      {/* 3-Capsule Directional Mic Grille (ZV-E10 signature) */}
      <mesh position={[0.02, 0.5, 0.14]}>
        <boxGeometry args={[0.36, 0.025, 0.12]} />
        <meshStandardMaterial color="#2a2a2f" metalness={0.65} roughness={0.45} />
      </mesh>

      {/* Shutter Button */}
      <mesh castShadow position={[-0.54, 0.52, 0.12]}>
        <cylinderGeometry args={[0.065, 0.065, 0.06, 24]} />
        <meshStandardMaterial color="#1f2024" metalness={0.85} roughness={0.25} />
      </mesh>

      {/* Large Movie / REC Button (Red-ringed ZV-E10 detail) */}
      <mesh castShadow position={[-0.36, 0.515, 0.08]}>
        <cylinderGeometry args={[0.055, 0.055, 0.045, 24]} />
        <meshStandardMaterial color="#b91c1c" metalness={0.5} roughness={0.3} />
      </mesh>

      {/* Mode Dial */}
      <mesh castShadow position={[0.38, 0.52, -0.04]}>
        <cylinderGeometry args={[0.11, 0.11, 0.06, 24]} />
        <meshStandardMaterial color="#27272a" metalness={0.8} roughness={0.25} />
      </mesh>

      {/* Side Vari-Angle Screen Hinge & Port Door */}
      <mesh position={[0.73, 0, 0.02]}>
        <boxGeometry args={[0.02, 0.62, 0.36]} />
        <meshStandardMaterial color="#141416" metalness={0.4} roughness={0.6} />
      </mesh>

      {/* Sony E-Mount Ring */}
      <mesh position={[0.08, -0.02, 0.29]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.42, 0.42, 0.04, 48]} />
        <meshStandardMaterial color="#27272a" metalness={0.85} roughness={0.25} />
      </mesh>

      {/* Interchangeable Lens Barrel */}
      <mesh castShadow receiveShadow position={[0.08, -0.02, 0.56]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.39, 0.4, 0.52, 48]} />
        <meshStandardMaterial color="#141417" metalness={0.68} roughness={0.3} />
      </mesh>

      {/* Knurled Focus / Zoom Ring */}
      <mesh position={[0.08, -0.02, 0.62]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.408, 0.408, 0.18, 48]} />
        <meshStandardMaterial color="#222226" metalness={0.4} roughness={0.78} />
      </mesh>

      {/* Inner Aperture & Sensor Depth */}
      <mesh position={[0.08, -0.02, 0.81]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.26, 0.26, 0.02, 32]} />
        <meshStandardMaterial color="#050507" metalness={0.9} roughness={0.15} />
      </mesh>

      {/* Front Glass Element (multi-coated cyan/green reflection) */}
      <mesh position={[0.08, -0.02, 0.825]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.32, 0.32, 0.02, 48]} />
        <meshPhysicalMaterial
          color="#0a1f24"
          metalness={0.15}
          roughness={0.04}
          clearcoat={1}
          clearcoatRoughness={0.04}
          reflectivity={1}
        />
      </mesh>

      {/* Inner Lens Anodized Ring */}
      <mesh position={[0.08, -0.02, 0.836]}>
        <ringGeometry args={[0.29, 0.33, 48]} />
        <meshStandardMaterial color="#3f3f46" metalness={0.85} roughness={0.25} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
};

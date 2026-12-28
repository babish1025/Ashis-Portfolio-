import React, { useRef, useMemo, useLayoutEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface LenovoLOQModelProps {
  isHovered: boolean;
  isDimmed: boolean;
  onHoverStart: () => void;
  onHoverEnd: () => void;
  onClick: () => void;
  position?: [number, number, number];
}

export const LenovoLOQModel: React.FC<LenovoLOQModelProps> = ({
  isHovered,
  isDimmed,
  onHoverStart,
  onHoverEnd,
  onClick,
  position = [-1.85, -0.35, 0],
}) => {
  const groupRef = useRef<THREE.Group>(null);
  const lidRef = useRef<THREE.Group>(null);
  const screenMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const keysMeshRef = useRef<THREE.InstancedMesh>(null);

  // Individual 3D keycaps via InstancedMesh (6 rows x 16 cols = 96 keys, 1 draw call)
  const keyPositions = useMemo(() => {
    const positions: [number, number, number, number][] = [];
    const rows = 5;
    const cols = 15;
    const startX = -0.82;
    const startZ = -0.34;
    const stepX = 0.115;
    const stepZ = 0.11;

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        // Spacebar in bottom row
        if (r === 4 && c >= 4 && c <= 8) {
          if (c === 6) positions.push([startX + c * stepX, 0.056, startZ + r * stepZ, 0.52]);
          continue;
        }
        positions.push([startX + c * stepX, 0.056, startZ + r * stepZ, 0.092]);
      }
    }
    return positions;
  }, []);

  useLayoutEffect(() => {
    if (!keysMeshRef.current) return;
    const dummy = new THREE.Object3D();
    keyPositions.forEach(([x, y, z, width], i) => {
      dummy.position.set(x, y, z);
      dummy.scale.set(width, 0.014, 0.088);
      dummy.updateMatrix();
      keysMeshRef.current!.setMatrixAt(i, dummy.matrix);
    });
    keysMeshRef.current.instanceMatrix.needsUpdate = true;
  }, [keyPositions]);

  // Procedural brushed-metal lid texture with "Lenovo LOQ" branding
  const lidTexture = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 1024;
    canvas.height = 700;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      const grad = ctx.createLinearGradient(0, 0, 1024, 700);
      grad.addColorStop(0, '#727680');
      grad.addColorStop(0.5, '#626670');
      grad.addColorStop(1, '#52565f');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 1024, 700);

      // Subtle brushed-metal grain
      ctx.strokeStyle = 'rgba(255,255,255,0.035)';
      ctx.lineWidth = 1;
      for (let y = 0; y < 700; y += 3) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(1024, y);
        ctx.stroke();
      }

      // Centered dark-etched "LOQ" logo (matching reference)
      ctx.fillStyle = '#181a1f';
      ctx.font = '800 72px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('LOQ', 512, 365);
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }, []);

  // Procedural illuminated display texture
  const screenTexture = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 320;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      const grad = ctx.createLinearGradient(0, 0, 512, 320);
      grad.addColorStop(0, '#0c0c0e');
      grad.addColorStop(0.5, '#1a150b');
      grad.addColorStop(1, '#09090b');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 512, 320);

      ctx.strokeStyle = 'rgba(212, 175, 55, 0.38)';
      ctx.lineWidth = 2;
      ctx.strokeRect(28, 24, 456, 220);

      ctx.beginPath();
      ctx.arc(256, 134, 26, 0, Math.PI * 2);
      ctx.strokeStyle = '#D4AF37';
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(248, 122);
      ctx.lineTo(270, 134);
      ctx.lineTo(248, 146);
      ctx.closePath();
      ctx.fillStyle = '#D4AF37';
      ctx.fill();

      ctx.fillStyle = 'rgba(212, 175, 55, 0.28)';
      ctx.fillRect(28, 262, 320, 10);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.14)';
      ctx.fillRect(28, 280, 456, 8);

      ctx.fillStyle = '#D4AF37';
      ctx.font = '600 13px sans-serif';
      ctx.fillText('EDITING PREVIEW', 40, 48);
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }, []);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      const targetY = position[1] + Math.sin(t * 1.4) * 0.055;
      groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, targetY, delta * 4);

      const targetScale = isDimmed ? 0.92 : isHovered ? 1.05 : 1;
      groupRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), delta * 5);

      // Gentle mouse-follow rotation in default state
      const mouseRotY = isHovered ? 0.28 : 0.42 + state.pointer.x * 0.08;
      const mouseRotX = isHovered ? 0.12 : 0.18 - state.pointer.y * 0.05;
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, mouseRotY, delta * 4);
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, mouseRotX, delta * 4);
    }

    if (lidRef.current) {
      const targetLid = isHovered ? -1.88 : 0;
      lidRef.current.rotation.x = THREE.MathUtils.lerp(lidRef.current.rotation.x, targetLid, delta * 5.5);
    }

    if (screenMatRef.current) {
      const targetEmissive = isHovered ? 1.15 : 0.0;
      screenMatRef.current.emissiveIntensity = THREE.MathUtils.lerp(
        screenMatRef.current.emissiveIntensity,
        targetEmissive,
        delta * 5
      );
    }
  });

  return (
    <group
      ref={groupRef}
      position={position}
      rotation={[0.18, 0.42, 0]}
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
      {/* Main Lower Chassis (Luna Grey metallic) */}
      <mesh castShadow receiveShadow position={[0, 0, 0]}>
        <boxGeometry args={[2.24, 0.095, 1.58]} />
        <meshStandardMaterial color="#666a73" metalness={0.75} roughness={0.32} />
      </mesh>

      {/* Rear Thermal Exhaust Shelf (Lenovo LOQ signature) */}
      <mesh castShadow position={[0, 0.006, -0.82]}>
        <boxGeometry args={[2.04, 0.082, 0.18]} />
        <meshStandardMaterial color="#121316" metalness={0.65} roughness={0.42} />
      </mesh>

      {/* Dual Rear Vent Fins & I/O Ports */}
      <mesh position={[-0.6, 0.01, -0.912]}>
        <boxGeometry args={[0.62, 0.032, 0.012]} />
        <meshStandardMaterial color="#D4AF37" emissive="#D4AF37" emissiveIntensity={0.4} metalness={0.9} roughness={0.2} />
      </mesh>
      <mesh position={[0.6, 0.01, -0.912]}>
        <boxGeometry args={[0.62, 0.032, 0.012]} />
        <meshStandardMaterial color="#D4AF37" emissive="#D4AF37" emissiveIntensity={0.4} metalness={0.9} roughness={0.2} />
      </mesh>
      {/* Rear HDMI / Power / USB ports */}
      {[-0.14, 0, 0.14].map((x, i) => (
        <mesh key={i} position={[x, 0.005, -0.912]}>
          <boxGeometry args={[0.07, 0.024, 0.01]} />
          <meshStandardMaterial color="#09090b" metalness={0.9} roughness={0.2} />
        </mesh>
      ))}

      {/* Side Ports & Ventilation Grilles (Left & Right) */}
      <mesh position={[-1.122, 0.005, -0.25]}>
        <boxGeometry args={[0.01, 0.026, 0.36]} />
        <meshStandardMaterial color="#09090b" roughness={0.6} />
      </mesh>
      <mesh position={[1.122, 0.005, -0.25]}>
        <boxGeometry args={[0.01, 0.026, 0.36]} />
        <meshStandardMaterial color="#09090b" roughness={0.6} />
      </mesh>
      {[-0.02, 0.14, 0.28].map((z, i) => (
        <mesh key={i} position={[-1.122, 0.002, z]}>
          <boxGeometry args={[0.01, 0.022, 0.07]} />
          <meshStandardMaterial color="#050507" metalness={0.8} roughness={0.3} />
        </mesh>
      ))}

      {/* Dual Hinge Cylinders */}
      <mesh position={[-0.78, 0.052, -0.73]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.026, 0.026, 0.24, 16]} />
        <meshStandardMaterial color="#2a2d34" metalness={0.85} roughness={0.25} />
      </mesh>
      <mesh position={[0.78, 0.052, -0.73]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.026, 0.026, 0.24, 16]} />
        <meshStandardMaterial color="#2a2d34" metalness={0.85} roughness={0.25} />
      </mesh>

      {/* Keyboard Deck Recess */}
      <mesh position={[0, 0.049, -0.1]}>
        <boxGeometry args={[1.94, 0.008, 0.78]} />
        <meshStandardMaterial color="#0d0e11" metalness={0.4} roughness={0.65} />
      </mesh>

      {/* Individual 3D Keycaps (InstancedMesh) */}
      <instancedMesh ref={keysMeshRef} args={[undefined, undefined, keyPositions.length]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial
          color="#17181d"
          emissive="#D4AF37"
          emissiveIntensity={isHovered ? 0.14 : 0.02}
          roughness={0.48}
          metalness={0.25}
        />
      </instancedMesh>

      {/* Centered Precision Touchpad */}
      <mesh position={[-0.1, 0.05, 0.47]}>
        <boxGeometry args={[0.76, 0.006, 0.44]} />
        <meshStandardMaterial color="#585c65" metalness={0.65} roughness={0.28} />
      </mesh>

      {/* Hinged Lid Group */}
      <group ref={lidRef} position={[0, 0.05, -0.74]}>
        {/* Outer Lid with Lenovo LOQ Texture */}
        <mesh castShadow receiveShadow position={[0, 0.03, 0.74]}>
          <boxGeometry args={[2.24, 0.046, 1.54]} />
          <meshStandardMaterial map={lidTexture} metalness={0.82} roughness={0.26} />
        </mesh>

        {/* Webcam Notch */}
        <mesh position={[0, 0.03, 1.515]}>
          <boxGeometry args={[0.26, 0.048, 0.02]} />
          <meshStandardMaterial color="#18191d" metalness={0.7} roughness={0.3} />
        </mesh>

        {/* Inner Display Panel */}
        <mesh position={[0, 0.005, 0.74]} rotation={[Math.PI / 2, 0, 0]}>
          <planeGeometry args={[2.06, 1.34]} />
          <meshStandardMaterial
            ref={screenMatRef}
            map={screenTexture}
            emissiveMap={screenTexture}
            emissive="#ffffff"
            emissiveIntensity={0}
            roughness={0.15}
            metalness={0.1}
          />
        </mesh>
      </group>
    </group>
  );
};

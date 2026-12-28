import React, { Component, Suspense, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { ContactShadows, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import { LenovoLOQModel } from './LenovoLOQModel';
import { SonyZVE10Model } from './SonyZVE10Model';

export type ActiveFocus = 'none' | 'laptop' | 'camera';

interface StudioSceneProps {
  activeFocus: ActiveFocus;
  zoomTarget: ActiveFocus;
  onHoverLaptop: (hovered: boolean) => void;
  onHoverCamera: (hovered: boolean) => void;
  onClickLaptop: () => void;
  onClickCamera: () => void;
}

class WebGLErrorBoundary extends Component<
  { children: React.ReactNode; fallback: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode; fallback: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

const CameraRig: React.FC<{ activeFocus: ActiveFocus; zoomTarget: ActiveFocus }> = ({
  activeFocus,
  zoomTarget,
}) => {
  const { camera } = useThree();
  const targetPos = useRef(new THREE.Vector3(0, 0.35, 6.2));
  const lookAtPos = useRef(new THREE.Vector3(0, -0.1, 0));

  useFrame((state, delta) => {
    if (zoomTarget === 'laptop') {
      targetPos.current.set(-1.65, 0.1, 1.45);
      lookAtPos.current.set(-1.85, -0.05, -0.2);
    } else if (zoomTarget === 'camera') {
      targetPos.current.set(1.88, -0.32, 1.2);
      lookAtPos.current.set(1.88, -0.32, 0);
    } else if (activeFocus === 'laptop') {
      targetPos.current.set(-0.6, 0.35, 5.4);
      lookAtPos.current.set(-0.9, -0.2, 0);
    } else if (activeFocus === 'camera') {
      targetPos.current.set(0.6, 0.25, 5.4);
      lookAtPos.current.set(0.9, -0.2, 0);
    } else {
      // Subtle mouse parallax in default state
      const px = state.pointer.x * 0.22;
      const py = state.pointer.y * 0.12;
      targetPos.current.set(px, 0.35 + py, 6.2);
      lookAtPos.current.set(0, -0.15, 0);
    }

    camera.position.lerp(targetPos.current, delta * (zoomTarget !== 'none' ? 4.5 : 3));
    camera.lookAt(lookAtPos.current);
  });

  return null;
};

export const StudioScene: React.FC<StudioSceneProps> = ({
  activeFocus,
  zoomTarget,
  onHoverLaptop,
  onHoverCamera,
  onClickLaptop,
  onClickCamera,
}) => {
  const fallbackUI = (
    <div className="flex h-full w-full items-center justify-center gap-6 px-6">
      <button
        onClick={onClickLaptop}
        className="rounded-xl border border-zinc-800 bg-[#111111] px-8 py-6 text-left transition hover:border-[#D4AF37]"
      >
        <p className="font-mono text-xs text-[#D4AF37]">01 // VIDEO EDITING</p>
        <p className="mt-1 font-serif text-2xl text-white">Lenovo LOQ Studio</p>
      </button>
      <button
        onClick={onClickCamera}
        className="rounded-xl border border-zinc-800 bg-[#111111] px-8 py-6 text-left transition hover:border-[#D4AF37]"
      >
        <p className="font-mono text-xs text-[#D4AF37]">02 // PHOTOGRAPHY</p>
        <p className="mt-1 font-serif text-2xl text-white">Sony ZV-E10</p>
      </button>
    </div>
  );

  return (
    <WebGLErrorBoundary fallback={fallbackUI}>
      <Canvas
        shadows
        dpr={[1, 2]}
        camera={{ position: [0, 0.35, 6.2], fov: 40 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        className="h-full w-full"
      >
        <Suspense fallback={null}>
          <CameraRig activeFocus={activeFocus} zoomTarget={zoomTarget} />

          {/* Studio Lighting */}
          <ambientLight intensity={0.45} />
          <spotLight
            position={[4, 6, 5]}
            angle={0.45}
            penumbra={0.8}
            intensity={2.4}
            color="#fff4d6"
            castShadow
            shadow-mapSize={[1024, 1024]}
          />
          <pointLight position={[-4, 3, 4]} intensity={1.2} color="#D4AF37" />
          <pointLight position={[0, 2, -4]} intensity={0.85} color="#94a3b8" />
          {/* Warm Gold Glow Lights for Laptop & Camera */}
          <pointLight position={[-1.85, -0.55, 1.1]} intensity={1.35} distance={4.5} color="#D4AF37" />
          <pointLight position={[1.85, -0.5, 1.1]} intensity={1.35} distance={4.5} color="#D4AF37" />

          {/* Subtle Studio Dust Particles */}
          <Sparkles
            count={28}
            scale={[9, 4, 4]}
            size={1.2}
            speed={0.25}
            opacity={0.28}
            color="#D4AF37"
          />

          {/* 3D Interactive Objects */}
          <LenovoLOQModel
            isHovered={activeFocus === 'laptop'}
            isDimmed={activeFocus === 'camera'}
            onHoverStart={() => onHoverLaptop(true)}
            onHoverEnd={() => onHoverLaptop(false)}
            onClick={onClickLaptop}
          />

          <SonyZVE10Model
            isHovered={activeFocus === 'camera'}
            isDimmed={activeFocus === 'laptop'}
            onHoverStart={() => onHoverCamera(true)}
            onHoverEnd={() => onHoverCamera(false)}
            onClick={onClickCamera}
          />

          <ContactShadows
            position={[0, -1.25, 0]}
            opacity={0.55}
            scale={12}
            blur={2.4}
            far={3}
            color="#000000"
          />
        </Suspense>
      </Canvas>
    </WebGLErrorBoundary>
  );
};

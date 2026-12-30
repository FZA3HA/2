import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import { ApertureRing } from './ApertureRing';
import { World } from './World';
import type { StationId } from '../lib/worlds';
import type { Quality } from '../hooks/useQuality';

interface ApertureSceneProps {
  station: StationId;
  accent: string;
  quality: Quality;
  reduced: boolean;
  compact?: boolean;
}

/**
 * The single persistent canvas. Quality tiers control DPR, antialiasing and
 * shadow cost; reduced motion switches to on-demand rendering.
 */
export function ApertureScene({ station, accent, quality, reduced, compact = false }: ApertureSceneProps) {
  const dpr: [number, number] | number =
    quality === 'high' ? [1, 2] : quality === 'medium' ? [1, 1.5] : 1;

  return (
    <Canvas
      className="aperture-canvas"
      dpr={dpr}
      frameloop={reduced ? 'demand' : 'always'}
      gl={{ antialias: quality !== 'low', powerPreference: 'high-performance' }}
      camera={{ position: [0, 0, 8], fov: 42 }}
    >
      <color attach="background" args={['#060707']} />
      <fog attach="fog" args={['#060707', 9, 20]} />

      <ambientLight intensity={0.22} />
      <spotLight
        position={[4, 6, 6]}
        angle={0.55}
        penumbra={1}
        intensity={1.1}
        color="#ece6d8"
        castShadow={quality === 'high'}
      />
      <pointLight position={[-4, -2, 3]} intensity={0.7} color={accent} />

      <Environment key={station} resolution={quality === 'high' ? 256 : 64} frames={1}>
        <color attach="background" args={['#050505']} />
        <Lightformer intensity={5.5} position={[0, 5, -9]} scale={[12, 12, 1]} />
        <Lightformer intensity={2.4} position={[-6, 0, 4]} scale={[4, 8, 1]} color={accent} />
        <Lightformer intensity={1.6} position={[6, -2, 2]} scale={[3, 3, 1]} color="#ffffff" />\n        <Lightformer intensity={2.2} position={[0, -6, -3]} scale={[10, 4, 1]} color="#ece6d8" />
      </Environment>

      <ApertureRing reduced={reduced} quality={quality} compact={compact} />

      <Suspense fallback={null}>
        <World station={station} quality={quality} reduced={reduced} />
      </Suspense>
    </Canvas>
  );
}

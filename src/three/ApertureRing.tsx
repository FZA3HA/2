import { useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import type { Group } from 'three';
import type { Quality } from '../hooks/useQuality';

interface ApertureRingProps {
  reduced: boolean;
  quality: Quality;
  compact?: boolean;
}

/**
 * The aperture: the FZA3HA ring as a physical object. It stays mounted across
 * every world and carries the brand through the whole experience.
 */
export function ApertureRing({ reduced, quality, compact = false }: ApertureRingProps) {
  const group = useRef<Group>(null);
  const pointer = useThree((state) => state.pointer);
  const scale = compact ? 0.62 : 1;
  const ticks = quality === 'low' ? 12 : 24;

  useFrame((_, delta) => {
    if (reduced || !group.current) return;
    group.current.rotation.z += delta * 0.045;
    group.current.rotation.x += (-pointer.y * 0.14 - group.current.rotation.x) * 0.04;
    group.current.rotation.y += (pointer.x * 0.2 - group.current.rotation.y) * 0.04;
  });

  return (
    <group ref={group} position={[0, 0, 0]} scale={scale}>
      <mesh>
        <torusGeometry args={[2.45, 0.026, 24, 220]} />
        <meshStandardMaterial color="#cfc9ba" metalness={1} roughness={0.22} emissive="#4a4436" emissiveIntensity={1.1} />
      </mesh>
      <mesh>
        <torusGeometry args={[2.2, 0.006, 12, 200]} />
        <meshStandardMaterial color="#a9a496" metalness={1} roughness={0.35} />
      </mesh>
      <mesh>
        <torusGeometry args={[2.72, 0.004, 8, 200]} />
        <meshStandardMaterial color="#6f6b60" metalness={1} roughness={0.5} />
      </mesh>
      {Array.from({ length: ticks }).map((_, index) => {
        const angle = (index / ticks) * Math.PI * 2;
        const major = index % 6 === 0;
        return (
          <mesh
            key={index}
            position={[Math.cos(angle) * 2.33, Math.sin(angle) * 2.33, 0]}
            rotation={[0, 0, angle]}
          >
            <boxGeometry args={[major ? 0.1 : 0.035, 0.008, 0.008]} />
            <meshBasicMaterial color="#cfc9ba" transparent opacity={major ? 0.6 : 0.2} />
          </mesh>
        );
      })}
    </group>
  );
}

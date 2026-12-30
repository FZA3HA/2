import { useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import type { Group, SpotLight } from 'three';
import type { WorldProps } from '../types';

/**
 * WORLD 02 · ONE DENTAL LABORATORY
 * Architectural porcelain: receding arches, surgical white light,
 * precise organised forms. The light follows the pointer.
 */
export function DentalWorld({ quality, reduced }: WorldProps) {
  const group = useRef<Group>(null);
  const light = useRef<SpotLight>(null);
  const pointer = useThree((state) => state.pointer);

  const arches = useMemo(
    () => [
      { r: 1.15, y: 0.05, z: 0.6, x: 0, tube: 0.055 },
      { r: 1.55, y: -0.15, z: -0.5, x: -0.5, tube: 0.05 },
      { r: 1.95, y: 0.25, z: -1.6, x: 0.45, tube: 0.045 },
      { r: 2.35, y: -0.05, z: -2.7, x: -0.25, tube: 0.04 },
    ],
    [],
  );

  const blocks = useMemo(
    () => [
      { p: [-1.9, -1.55, 0.2], s: [0.5, 0.34, 0.5] },
      { p: [1.85, -1.5, -0.3], s: [0.36, 0.44, 0.36] },
      { p: [0.2, -1.7, -1.2], s: [0.28, 0.28, 0.28] },
      { p: [2.4, 1.1, -2.1], s: [0.22, 0.9, 0.22] },
    ],
    [],
  );

  useFrame((state, delta) => {
    if (!reduced && group.current) {
      group.current.rotation.y += delta * 0.03;
    }
    if (light.current) {
      light.current.position.x += (pointer.x * 5 - light.current.position.x) * 0.06;
      light.current.position.y += (3.2 + pointer.y * 2 - light.current.position.y) * 0.06;
    }
    if (!reduced && group.current) {
      group.current.position.x = Math.sin(state.clock.elapsedTime * 0.15) * 0.12;
    }
  });

  return (
    <group ref={group}>
      <spotLight
        ref={light}
        position={[0, 4, 4]}
        angle={0.42}
        penumbra={0.9}
        intensity={2.6}
        color="#f6f1e4"
        distance={18}
      />
      <pointLight position={[-3, 1, 2]} intensity={0.35} color="#a9a496" />

      {arches.map((arch, index) => (
        <mesh key={index} position={[arch.x, arch.y, arch.z]} rotation={[0, 0, Math.PI]}>
          <torusGeometry args={[arch.r, arch.tube, quality === 'low' ? 12 : 28, quality === 'low' ? 40 : 110, Math.PI]} />
          <meshPhysicalMaterial
            color="#e9e3d4"
            roughness={0.32}
            metalness={0.06}
            clearcoat={1}
            clearcoatRoughness={0.18}
          />
        </mesh>
      ))}

      {blocks.map((block, index) => (
        <mesh key={index} position={block.p as [number, number, number]}>
          <boxGeometry args={block.s as [number, number, number]} />
          <meshPhysicalMaterial color="#ded8c8" roughness={0.4} clearcoat={0.8} clearcoatRoughness={0.25} />
        </mesh>
      ))}

      <mesh position={[0, -1.9, -1]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[18, 14]} />
        <meshStandardMaterial color="#0a0d0b" roughness={0.85} metalness={0.2} />
      </mesh>
    </group>
  );
}

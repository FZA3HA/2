import { useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import type { WorldProps } from '../types';

/**
 * WORLD 05 · OPERATOR
 * A quiet space: a slow wireframe monolith and one hairline orbit.
 */
export function OperatorWorld({ quality, reduced }: WorldProps) {
  const group = useRef<THREE.Group>(null);
  const pointer = useThree((state) => state.pointer);

  useFrame((state, delta) => {
    if (!group.current) return;
    if (!reduced) {
      group.current.rotation.y += delta * 0.06;
      group.current.rotation.x = pointer.y * 0.1;
    }
    group.current.position.y = reduced ? 0 : Math.sin(state.clock.elapsedTime * 0.3) * 0.06;
  });

  return (
    <group ref={group}>
      <mesh>
        <icosahedronGeometry args={[2.1, quality === 'low' ? 0 : 1]} />
        <meshBasicMaterial color="#a9a496" wireframe transparent opacity={0.16} />
      </mesh>
      <mesh rotation={[Math.PI / 2.4, 0.3, 0]}>
        <ringGeometry args={[2.75, 2.762, 128]} />
        <meshBasicMaterial color="#cfc9ba" transparent opacity={0.3} side={THREE.DoubleSide} />
      </mesh>
      <mesh rotation={[Math.PI / 1.7, -0.4, 0.6]}>
        <ringGeometry args={[3.15, 3.156, 128]} />
        <meshBasicMaterial color="#6f6b60" transparent opacity={0.35} side={THREE.DoubleSide} />
      </mesh>
      <pointLight position={[0, 0, 3]} intensity={0.4} color="#ece6d8" />
    </group>
  );
}

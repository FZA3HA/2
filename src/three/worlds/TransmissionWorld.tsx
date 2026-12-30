import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import type { WorldProps } from '../types';

/**
 * WORLD 06 · TRANSMISSION
 * The signal itself: concentric ember rings breathing outward.
 */
export function TransmissionWorld({ reduced }: WorldProps) {
  const group = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!group.current || reduced) return;
    const meshes = group.current.children.filter(
      (child): child is THREE.Mesh => (child as THREE.Mesh).isMesh,
    );
    meshes.forEach((mesh, index) => {
      const wave = (state.clock.elapsedTime * 0.35 + index * 0.33) % 1;
      mesh.scale.setScalar(0.7 + wave * 1.9);
      const material = mesh.material as THREE.MeshBasicMaterial;
      material.opacity = 0.55 * (1 - wave);
    });
  });

  return (
    <group ref={group}>
      {[0, 1, 2, 3].map((index) => (
        <mesh key={index} rotation={[0.2, index * 0.3, 0]}>
          <torusGeometry args={[1.2, 0.008, 8, 160]} />
          <meshBasicMaterial color="#ff4d2e" transparent opacity={0.45} depthWrite={false} />
        </mesh>
      ))}
      <pointLight position={[0, 0, 1.5]} intensity={1.6} color="#ff4d2e" distance={9} />
      <mesh>
        <sphereGeometry args={[0.06, 24, 24]} />
        <meshBasicMaterial color="#ffb199" />
      </mesh>
    </group>
  );
}

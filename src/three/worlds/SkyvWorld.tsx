import { useMemo } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { chromeFragment, chromeVertex } from '../shaders';
import type { WorldProps } from '../types';

/** WORLD 01 · skyV — liquid chrome, metallic waves, abstract sound geometry. */
export function SkyvWorld({ quality, reduced }: WorldProps) {
  const pointer = useThree((state) => state.pointer);
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uPointer: { value: new THREE.Vector2(0.5, 0.5) },
      uAccent: { value: new THREE.Color('#c3d0d9') },
    }),
    [],
  );

  useFrame((state) => {
    uniforms.uTime.value = reduced ? 1.4 : state.clock.elapsedTime;
    uniforms.uPointer.value.set(pointer.x * 0.5 + 0.5, pointer.y * 0.5 + 0.5);
  });

  return (
    <group>
      <mesh position={[0, 0, -2]}>
        <planeGeometry args={[18, 10, quality === 'low' ? 40 : 120, quality === 'low' ? 24 : 80]} />
        <shaderMaterial vertexShader={chromeVertex} fragmentShader={chromeFragment} uniforms={uniforms} />
      </mesh>

      <mesh position={[1.15, 0.55, 0.7]}>
        <sphereGeometry args={[0.42, 48, 48]} />
        <meshStandardMaterial color="#d5dde2" metalness={1} roughness={0.06} />
      </mesh>
      <mesh position={[-1.05, -0.7, 1.1]} rotation={[0.4, 0.8, 0]}>
        <torusKnotGeometry args={[0.24, 0.07, 140, 18]} />
        <meshStandardMaterial color="#c3d0d9" metalness={1} roughness={0.12} />
      </mesh>
      <mesh position={[-0.75, 0.95, 0.2]}>
        <icosahedronGeometry args={[0.2, 0]} />
        <meshStandardMaterial color="#ece6d8" metalness={0.9} roughness={0.2} flatShading />
      </mesh>
    </group>
  );
}

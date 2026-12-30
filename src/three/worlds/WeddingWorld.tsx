import { useMemo } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { silkFragment, silkVertex } from '../shaders';
import type { WorldProps } from '../types';

/**
 * WORLD 03 · WEDDING INVITATION
 * Fluid silk: flowing ribbon tubes over a silk shader, copper-rose light.
 */
export function WeddingWorld({ quality, reduced }: WorldProps) {
  const pointer = useThree((state) => state.pointer);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uPointer: { value: new THREE.Vector2(0.5, 0.5) },
      uAccent: { value: new THREE.Color('#c9a3a0') },
    }),
    [],
  );

  const ribbons = useMemo(() => {
    const count = quality === 'low' ? 3 : 5;
    return Array.from({ length: count }, (_, index) => {
      const points = Array.from({ length: 7 }, (_, point) => {
        const t = point / 6;
        return new THREE.Vector3(
          (t - 0.5) * 6.5,
          Math.sin(t * Math.PI * 2 + index) * 1.15,
          Math.cos(t * Math.PI * 1.4 + index * 0.8) * 0.8,
        );
      });
      const curve = new THREE.CatmullRomCurve3(points);
      return new THREE.TubeGeometry(curve, quality === 'low' ? 40 : 90, 0.075 + index * 0.012, 8, false);
    });
  }, [quality]);

  useFrame((state) => {
    uniforms.uTime.value = reduced ? 2.2 : state.clock.elapsedTime;
    uniforms.uPointer.value.set(pointer.x * 0.5 + 0.5, pointer.y * 0.5 + 0.5);
    if (reduced) return;
    const group = state.scene.getObjectByName('wedding-ribbons');
    if (group) {
      group.rotation.z = Math.sin(state.clock.elapsedTime * 0.12) * 0.12;
      group.rotation.x = pointer.y * 0.18;
      group.rotation.y = pointer.x * 0.24;
    }
  });

  return (
    <group>
      <mesh position={[0, 0, -1.6]}>
        <planeGeometry args={[16, 10, 64, 48]} />
        <shaderMaterial vertexShader={silkVertex} fragmentShader={silkFragment} uniforms={uniforms} />
      </mesh>

      <group name="wedding-ribbons">
        {ribbons.map((geometry, index) => (
          <mesh key={index} geometry={geometry} rotation={[index * 0.3, index * 0.5, index * 0.2]}>
            <meshPhysicalMaterial
              color={index % 2 === 0 ? '#c9a3a0' : '#8f5f5c'}
              sheen={1}
              sheenColor="#ffd9cf"
              roughness={0.55}
              metalness={0.12}
              clearcoat={0.4}
            />
          </mesh>
        ))}
      </group>

      <pointLight position={[2.5, 1.5, 2]} intensity={0.8} color="#e8b8a8" />
      <pointLight position={[-2.5, -1, 1]} intensity={0.4} color="#7a3f42" />
    </group>
  );
}

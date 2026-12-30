import { useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { atmosphereFragment, atmosphereVertex } from '../shaders';
import type { WorldProps } from '../types';

/**
 * WORLD 04 · IMSAKIYAH
 * Emerald night: an extruded crescent, celestial dust and atmospheric glass.
 */
export function ImsakiyahWorld({ quality, reduced }: WorldProps) {
  const pointer = useThree((state) => state.pointer);
  const crescent = useRef<THREE.Group>(null);
  const stars = useRef<THREE.Points>(null);

  const crescentShape = useMemo(() => {
    const shape = new THREE.Shape();
    shape.absarc(0, 0, 1.05, Math.PI * 0.2, Math.PI * 1.8, false);
    const hole = new THREE.Path();
    hole.absarc(0.42, 0.22, 0.95, 0, Math.PI * 2, true);
    shape.holes.push(hole);
    return shape;
  }, []);

  const starGeometry = useMemo(() => {
    const count = quality === 'low' ? 90 : 260;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 16;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 9;
      positions[i * 3 + 2] = -3 - Math.random() * 6;
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    return geometry;
  }, [quality]);

  const atmosphere = useMemo(
    () => ({
      uAccent: { value: new THREE.Color('#7fbfa5') },
      uTime: { value: 0 },
    }),
    [],
  );

  useFrame((state) => {
    atmosphere.uTime.value = reduced ? 1.2 : state.clock.elapsedTime;
    if (crescent.current && !reduced) {
      crescent.current.rotation.y += 0.0025;
      crescent.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.2) * 0.06;
      crescent.current.position.x = pointer.x * 0.25;
      crescent.current.position.y = pointer.y * 0.18;
    }
    if (stars.current && !reduced) {
      stars.current.rotation.z = state.clock.elapsedTime * 0.01;
      stars.current.rotation.y = pointer.x * 0.08;
    }
  });

  return (
    <group>
      <mesh position={[0, 0, -1]} scale={[7, 5, 1]}>
        <planeGeometry args={[2, 2]} />
        <shaderMaterial
          vertexShader={atmosphereVertex}
          fragmentShader={atmosphereFragment}
          uniforms={atmosphere}
          transparent
          depthWrite={false}
        />
      </mesh>

      <group ref={crescent} position={[0.6, 0.4, 0.4]} rotation={[0.15, -0.3, -0.2]}>
        <mesh>
          <extrudeGeometry
            args={[
              crescentShape,
              {
                depth: 0.22,
                bevelEnabled: true,
                bevelSize: 0.05,
                bevelThickness: 0.05,
                bevelSegments: quality === 'low' ? 1 : 3,
                curveSegments: quality === 'low' ? 16 : 48,
              },
            ]}
          />
          <meshPhysicalMaterial
            color="#1d4f3c"
            roughness={0.08}
            metalness={0.1}
            transmission={quality === 'high' ? 1 : 0}
            thickness={1.1}
            ior={1.45}
            transparent={quality !== 'high'}
            opacity={quality === 'high' ? 1 : 0.9}
            envMapIntensity={1.6}
          />
        </mesh>
      </group>

      <points ref={stars} geometry={starGeometry}>
        <pointsMaterial color="#e8d9a8" size={0.035} sizeAttenuation transparent opacity={0.8} />
      </points>

      <pointLight position={[1.5, 1.5, 2]} intensity={0.5} color="#7fbfa5" />
      <pointLight position={[-2, -1, 1]} intensity={0.3} color="#e8d9a8" />
    </group>
  );
}

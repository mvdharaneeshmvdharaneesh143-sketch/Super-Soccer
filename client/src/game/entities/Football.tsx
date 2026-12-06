import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface FootballProps {
  position?: [number, number, number];
  radius?: number;
}

export function Football({ position = [0, 0.45, 0], radius = 0.45 }: FootballProps) {
  const ballGroupRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    const group = ballGroupRef.current;
    if (!group) return;

    const t = clock.getElapsedTime();
    group.rotation.y = t * 0.65;
    group.rotation.x = Math.sin(t * 0.8) * 0.12;
    group.position.y = position[1] + Math.sin(t * 2.2) * 0.03;
  });

  return (
    <group ref={ballGroupRef} position={position}>
      {/* Core Ball Sphere */}
      <mesh castShadow receiveShadow>
        <icosahedronGeometry args={[radius, 1]} />
        <meshStandardMaterial
          color="#f2f7fb"
          roughness={0.32}
          metalness={0.12}
          flatShading
        />
      </mesh>

      {/* Dark Geometric Seam Overlay */}
      <mesh castShadow>
        <icosahedronGeometry args={[radius * 1.008, 1]} />
        <meshStandardMaterial
          color="#0a1019"
          wireframe
          roughness={0.4}
          metalness={0.5}
        />
      </mesh>

      {/* Neon Equatorial Accent Ring */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[radius * 0.99, 0.018, 8, 32]} />
        <meshStandardMaterial
          color="#00ff87"
          emissive="#00ff87"
          emissiveIntensity={1.6}
          roughness={0.2}
        />
      </mesh>
    </group>
  );
}

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import type { PlayerPreviewSlot } from '../types';

interface PlayerCharacterProps {
  slot: PlayerPreviewSlot;
  index: number;
}

const TEAM_PALETTES = {
  home: {
    jersey: '#0f1c2b',
    accent: '#00ff87',
    shorts: '#081019',
    visor: '#00ff87',
  },
  away: {
    jersey: '#171b2d',
    accent: '#00d8ff',
    shorts: '#0a0d17',
    visor: '#00d8ff',
  },
} as const;

export function PlayerCharacter({ slot, index }: PlayerCharacterProps) {
  const rootRef = useRef<THREE.Group>(null);
  const palette = TEAM_PALETTES[slot.team];

  useFrame(({ clock }) => {
    if (!rootRef.current) return;
    const t = clock.getElapsedTime() * 2 + index * 0.7;
    rootRef.current.position.y = slot.position[1] + Math.sin(t) * 0.025;
  });

  return (
    <group
      ref={rootRef}
      position={slot.position}
      rotation={[0, slot.rotationY, 0]}
      name={slot.id}
    >
      {/* Ground Selection Ring */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}>
        <ringGeometry args={[0.48, 0.62, 28]} />
        <meshStandardMaterial
          color={palette.accent}
          emissive={palette.accent}
          emissiveIntensity={0.85}
          transparent
          opacity={0.75}
        />
      </mesh>

      {/* Left & Right Boots */}
      <mesh position={[-0.18, 0.11, 0.05]} castShadow>
        <boxGeometry args={[0.18, 0.2, 0.34]} />
        <meshStandardMaterial color="#0b0f17" roughness={0.4} />
      </mesh>
      <mesh position={[0.18, 0.11, 0.05]} castShadow>
        <boxGeometry args={[0.18, 0.2, 0.34]} />
        <meshStandardMaterial color="#0b0f17" roughness={0.4} />
      </mesh>

      {/* Legs */}
      <mesh position={[-0.18, 0.46, 0]} castShadow>
        <capsuleGeometry args={[0.1, 0.35, 6, 10]} />
        <meshStandardMaterial color="#1f2937" roughness={0.6} />
      </mesh>
      <mesh position={[0.18, 0.46, 0]} castShadow>
        <capsuleGeometry args={[0.1, 0.35, 6, 10]} />
        <meshStandardMaterial color="#1f2937" roughness={0.6} />
      </mesh>

      {/* Shorts */}
      <mesh position={[0, 0.78, 0]} castShadow>
        <boxGeometry args={[0.56, 0.32, 0.34]} />
        <meshStandardMaterial color={palette.shorts} roughness={0.55} />
      </mesh>

      {/* Torso / Jersey */}
      <mesh position={[0, 1.24, 0]} castShadow>
        <boxGeometry args={[0.64, 0.64, 0.38]} />
        <meshStandardMaterial color={palette.jersey} roughness={0.42} metalness={0.18} />
      </mesh>

      {/* Neon Chest Stripe */}
      <mesh position={[0, 1.28, 0.2]}>
        <boxGeometry args={[0.5, 0.12, 0.02]} />
        <meshStandardMaterial
          color={palette.accent}
          emissive={palette.accent}
          emissiveIntensity={1.1}
        />
      </mesh>

      {/* Arms */}
      <mesh position={[-0.44, 1.2, 0]} rotation={[0, 0, 0.14]} castShadow>
        <capsuleGeometry args={[0.09, 0.44, 6, 10]} />
        <meshStandardMaterial color={palette.jersey} roughness={0.45} />
      </mesh>
      <mesh position={[0.44, 1.2, 0]} rotation={[0, 0, -0.14]} castShadow>
        <capsuleGeometry args={[0.09, 0.44, 6, 10]} />
        <meshStandardMaterial color={palette.jersey} roughness={0.45} />
      </mesh>

      {/* Head */}
      <mesh position={[0, 1.78, 0]} castShadow>
        <sphereGeometry args={[0.24, 16, 16]} />
        <meshStandardMaterial color="#d8dde6" roughness={0.35} metalness={0.15} />
      </mesh>

      {/* Futuristic Visor */}
      <mesh position={[0, 1.8, 0.19]}>
        <boxGeometry args={[0.3, 0.1, 0.1]} />
        <meshStandardMaterial
          color={palette.visor}
          emissive={palette.visor}
          emissiveIntensity={1.25}
          roughness={0.15}
        />
      </mesh>
    </group>
  );
}

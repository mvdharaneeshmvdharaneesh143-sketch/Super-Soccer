import type { GraphicsQuality } from '../types';

interface StadiumLightingProps {
  shadowsEnabled: boolean;
  quality: GraphicsQuality;
}

export function StadiumLighting({ shadowsEnabled, quality }: StadiumLightingProps) {
  const shadowMapSize = quality === 'high' ? 2048 : quality === 'medium' ? 1024 : 512;

  return (
    <>
      <ambientLight intensity={0.45} color="#9bb8d3" />
      <hemisphereLight args={['#a9d6ff', '#0b1814', 0.65]} />

      {/* Main Stadium Floodlight Key */}
      <directionalLight
        position={[26, 42, 24]}
        intensity={1.75}
        color="#f3fbff"
        castShadow={shadowsEnabled}
        shadow-mapSize-width={shadowMapSize}
        shadow-mapSize-height={shadowMapSize}
        shadow-camera-near={5}
        shadow-camera-far={120}
        shadow-camera-left={-44}
        shadow-camera-right={44}
        shadow-camera-top={32}
        shadow-camera-bottom={-32}
        shadow-bias={-0.0004}
      />

      {/* Secondary Cross-Pitch Floodlight */}
      <directionalLight position={[-28, 36, -24]} intensity={0.7} color="#7be8ff" />

      {/* Neon Pitch Accent Glows */}
      <pointLight position={[0, 14, 0]} intensity={18} distance={48} color="#00ff87" decay={2} />
      <pointLight position={[-34, 8, 0]} intensity={14} distance={26} color="#00ff87" decay={2} />
      <pointLight position={[34, 8, 0]} intensity={14} distance={26} color="#00d8ff" decay={2} />
    </>
  );
}

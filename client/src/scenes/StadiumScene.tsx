import { useEffect, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { CameraRig } from '../game/camera/CameraRig';
import { Football } from '../game/entities/Football';
import { PlayerCharacter } from '../game/entities/PlayerCharacter';
import { StadiumLighting } from '../game/lighting/StadiumLighting';
import { DEFAULT_PHYSICS_CONFIG, FoundationPhysicsEngine } from '../game/physics/PhysicsEngine';
import { Stadium } from '../game/stadium/Stadium';
import { PHASE1_PREVIEW_SQUADS, type CameraMode, type GraphicsQuality } from '../game/types';

interface StadiumSceneProps {
  cameraMode: CameraMode;
  shadowsEnabled: boolean;
  graphicsQuality: GraphicsQuality;
}

function PhysicsStepper() {
  const physics = useMemo(() => new FoundationPhysicsEngine(), []);

  useEffect(() => {
    physics.init(DEFAULT_PHYSICS_CONFIG);
    physics.registerBody({
      id: 'match-ball',
      position: { x: 0, y: 0.45, z: 0 },
      velocity: { x: 0, y: 0, z: 0 },
      mass: 0.43,
      restitution: 0.78,
      friction: 0.35,
      collider: { kind: 'sphere', radius: 0.45 },
      isStatic: false,
    });

    return () => {
      physics.reset();
    };
  }, [physics]);

  useFrame((_state, delta) => {
    physics.step(delta);
  });

  return null;
}

export function StadiumScene({
  cameraMode,
  shadowsEnabled,
  graphicsQuality,
}: StadiumSceneProps) {
  const dpr: [number, number] =
    graphicsQuality === 'high' ? [1, 2] : graphicsQuality === 'medium' ? [1, 1.5] : [0.75, 1];

  return (
    <div className="stadium-canvas-wrap" aria-hidden={cameraMode === 'menu-orbit'}>
      <Canvas
        shadows={shadowsEnabled}
        dpr={dpr}
        camera={{ position: [0, 22, 34], fov: 46, near: 0.5, far: 220 }}
        gl={{ antialias: graphicsQuality !== 'low', powerPreference: 'high-performance' }}
      >
        <color attach="background" args={['#050911']} />
        <fog attach="fog" args={['#050911', 55, 145]} />

        <PhysicsStepper />
        <StadiumLighting shadowsEnabled={shadowsEnabled} quality={graphicsQuality} />
        <Stadium />
        <Football />

        {PHASE1_PREVIEW_SQUADS.map((slot, index) => (
          <PlayerCharacter key={slot.id} slot={slot} index={index} />
        ))}

        <CameraRig mode={cameraMode} />
      </Canvas>
    </div>
  );
}

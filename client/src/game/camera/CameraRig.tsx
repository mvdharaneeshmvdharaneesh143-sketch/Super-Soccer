import { useEffect, useRef } from 'react';
import { OrbitControls } from '@react-three/drei';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import type { CameraMode } from '../types';

interface CameraRigProps {
  mode: CameraMode;
}

const TARGET_ORIGIN = new THREE.Vector3(0, 1.2, 0);

const CAMERA_PRESETS: Record<Exclude<CameraMode, 'menu-orbit' | 'free-orbit'>, THREE.Vector3> = {
  broadcast: new THREE.Vector3(0, 24, 34),
  tactical: new THREE.Vector3(0, 44, 14),
};

export function CameraRig({ mode }: CameraRigProps) {
  const { camera } = useThree();
  const desiredPos = useRef(new THREE.Vector3(0, 22, 34));
  const lookTarget = useRef(new THREE.Vector3(0, 1.2, 0));

  useEffect(() => {
    if (mode === 'free-orbit') {
      camera.position.set(0, 20, 32);
      camera.lookAt(TARGET_ORIGIN);
    }
  }, [camera, mode]);

  useFrame(({ clock }, delta) => {
    if (mode === 'free-orbit') {
      return;
    }

    const damping = 1 - Math.exp(-3.2 * delta);

    if (mode === 'menu-orbit') {
      const t = clock.getElapsedTime() * 0.16;
      desiredPos.current.set(Math.sin(t) * 34, 17 + Math.sin(t * 1.4) * 2.5, Math.cos(t) * 28);
      lookTarget.current.set(0, 1.1, 0);
    } else {
      desiredPos.current.copy(CAMERA_PRESETS[mode]);
      lookTarget.current.copy(TARGET_ORIGIN);
    }

    camera.position.lerp(desiredPos.current, damping);
    camera.lookAt(lookTarget.current);
  });

  if (mode === 'free-orbit') {
    return (
      <OrbitControls
        makeDefault
        enablePan={false}
        minDistance={12}
        maxDistance={65}
        minPolarAngle={0.25}
        maxPolarAngle={Math.PI / 2 - 0.08}
        target={[0, 1, 0]}
      />
    );
  }

  return null;
}

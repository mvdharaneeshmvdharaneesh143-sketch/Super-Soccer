export interface Vec3 {
  x: number;
  y: number;
  z: number;
}

export type ColliderShape =
  | { kind: 'sphere'; radius: number }
  | { kind: 'capsule'; radius: number; halfHeight: number }
  | { kind: 'box'; halfExtents: Vec3 };

export interface RigidBodyState {
  id: string;
  position: Vec3;
  velocity: Vec3;
  mass: number;
  restitution: number;
  friction: number;
  collider: ColliderShape;
  isStatic: boolean;
}

export interface PhysicsWorldConfig {
  gravity: number;
  fixedTimeStep: number;
  pitchHalfLength: number;
  pitchHalfWidth: number;
}

export interface PhysicsEngineAdapter {
  readonly name: string;
  readonly isInitialized: boolean;
  init(config: PhysicsWorldConfig): void;
  registerBody(body: RigidBodyState): void;
  getBody(id: string): RigidBodyState | undefined;
  step(deltaSeconds: number): void;
  reset(): void;
}

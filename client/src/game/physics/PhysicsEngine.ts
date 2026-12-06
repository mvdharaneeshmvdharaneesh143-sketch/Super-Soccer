import { DEFAULT_PITCH_DIMENSIONS } from '../types';
import type { PhysicsEngineAdapter, PhysicsWorldConfig, RigidBodyState } from './types';

export const DEFAULT_PHYSICS_CONFIG: PhysicsWorldConfig = {
  gravity: -9.81,
  fixedTimeStep: 1 / 60,
  pitchHalfLength: DEFAULT_PITCH_DIMENSIONS.length / 2,
  pitchHalfWidth: DEFAULT_PITCH_DIMENSIONS.width / 2,
};

/**
 * Phase 01 Physics Foundation Adapter.
 * Establishes the fixed-timestep world contract, pitch boundary configuration,
 * and rigid-body registry so Phase 02 can swap in Rapier or Cannon-es cleanly.
 */
export class FoundationPhysicsEngine implements PhysicsEngineAdapter {
  public readonly name = 'Phase01-FoundationAdapter';
  public isInitialized = false;

  private config: PhysicsWorldConfig = DEFAULT_PHYSICS_CONFIG;
  private bodies = new Map<string, RigidBodyState>();
  private accumulator = 0;

  public init(config: PhysicsWorldConfig = DEFAULT_PHYSICS_CONFIG): void {
    this.config = config;
    this.bodies.clear();
    this.accumulator = 0;
    this.isInitialized = true;
  }

  public registerBody(body: RigidBodyState): void {
    this.bodies.set(body.id, {
      ...body,
      position: { ...body.position },
      velocity: { ...body.velocity },
    });
  }

  public getBody(id: string): RigidBodyState | undefined {
    return this.bodies.get(id);
  }

  public step(deltaSeconds: number): void {
    if (!this.isInitialized) {
      return;
    }

    const clampedDelta = Math.min(deltaSeconds, 0.05);
    this.accumulator += clampedDelta;

    while (this.accumulator >= this.config.fixedTimeStep) {
      this.integrateStep(this.config.fixedTimeStep);
      this.accumulator -= this.config.fixedTimeStep;
    }
  }

  public reset(): void {
    this.bodies.clear();
    this.accumulator = 0;
  }

  private integrateStep(_dt: number): void {
    // Intentionally minimal in Phase 01: entities remain in showcase formation
    // until Phase 02 introduces active ball/player simulation and collisions.
  }
}

export type CameraMode = 'menu-orbit' | 'broadcast' | 'tactical' | 'free-orbit';

export type TeamSide = 'home' | 'away';

export type GraphicsQuality = 'high' | 'medium' | 'low';

export interface PitchDimensions {
  length: number;
  width: number;
  goalWidth: number;
  goalHeight: number;
  goalDepth: number;
  penaltyAreaLength: number;
  penaltyAreaWidth: number;
  goalAreaLength: number;
  goalAreaWidth: number;
  centerCircleRadius: number;
}

export const DEFAULT_PITCH_DIMENSIONS: PitchDimensions = {
  length: 68,
  width: 44,
  goalWidth: 8.4,
  goalHeight: 3.1,
  goalDepth: 2.6,
  penaltyAreaLength: 10.5,
  penaltyAreaWidth: 22,
  goalAreaLength: 4.2,
  goalAreaWidth: 12.5,
  centerCircleRadius: 6.2,
};

export interface PlayerPreviewSlot {
  id: string;
  team: TeamSide;
  number: number;
  roleLabel: string;
  position: [number, number, number];
  rotationY: number;
}

export const PHASE1_PREVIEW_SQUADS: PlayerPreviewSlot[] = [
  // Home Squad (Neon Emerald / Obsidian)
  { id: 'home-gk', team: 'home', number: 1, roleLabel: 'GK', position: [-30.5, 0, 0], rotationY: Math.PI / 2 },
  { id: 'home-def-1', team: 'home', number: 4, roleLabel: 'CB', position: [-18, 0, -7.5], rotationY: Math.PI / 2 },
  { id: 'home-def-2', team: 'home', number: 5, roleLabel: 'CB', position: [-18, 0, 7.5], rotationY: Math.PI / 2 },
  { id: 'home-mid', team: 'home', number: 8, roleLabel: 'CM', position: [-8.5, 0, 0], rotationY: Math.PI / 2 },
  { id: 'home-fwd', team: 'home', number: 10, roleLabel: 'ST', position: [-3.6, 0, 2.8], rotationY: Math.PI / 2 },

  // Away Squad (Electric Cyan / Slate)
  { id: 'away-gk', team: 'away', number: 1, roleLabel: 'GK', position: [30.5, 0, 0], rotationY: -Math.PI / 2 },
  { id: 'away-def-1', team: 'away', number: 3, roleLabel: 'CB', position: [18, 0, -7.5], rotationY: -Math.PI / 2 },
  { id: 'away-def-2', team: 'away', number: 6, roleLabel: 'CB', position: [18, 0, 7.5], rotationY: -Math.PI / 2 },
  { id: 'away-mid', team: 'away', number: 7, roleLabel: 'CM', position: [8.5, 0, 0], rotationY: -Math.PI / 2 },
  { id: 'away-fwd', team: 'away', number: 9, roleLabel: 'ST', position: [3.6, 0, -2.8], rotationY: -Math.PI / 2 },
];

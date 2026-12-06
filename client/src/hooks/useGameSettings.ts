import { useCallback, useEffect, useState } from 'react';
import type { CameraMode, GraphicsQuality } from '../game/types';

export interface GameSettings {
  graphicsQuality: GraphicsQuality;
  shadowsEnabled: boolean;
  arenaCameraMode: Exclude<CameraMode, 'menu-orbit'>;
  masterVolume: number;
  sfxVolume: number;
}

const STORAGE_KEY = 'super-soccer.settings.v1';

export const DEFAULT_SETTINGS: GameSettings = {
  graphicsQuality: 'high',
  shadowsEnabled: true,
  arenaCameraMode: 'broadcast',
  masterVolume: 80,
  sfxVolume: 85,
};

function loadInitialSettings(): GameSettings {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_SETTINGS;
    const parsed = JSON.parse(raw) as Partial<GameSettings>;
    return {
      graphicsQuality: parsed.graphicsQuality ?? DEFAULT_SETTINGS.graphicsQuality,
      shadowsEnabled:
        typeof parsed.shadowsEnabled === 'boolean'
          ? parsed.shadowsEnabled
          : DEFAULT_SETTINGS.shadowsEnabled,
      arenaCameraMode: parsed.arenaCameraMode ?? DEFAULT_SETTINGS.arenaCameraMode,
      masterVolume:
        typeof parsed.masterVolume === 'number'
          ? Math.min(100, Math.max(0, parsed.masterVolume))
          : DEFAULT_SETTINGS.masterVolume,
      sfxVolume:
        typeof parsed.sfxVolume === 'number'
          ? Math.min(100, Math.max(0, parsed.sfxVolume))
          : DEFAULT_SETTINGS.sfxVolume,
    };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export function useGameSettings() {
  const [settings, setSettings] = useState<GameSettings>(loadInitialSettings);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    } catch {
      // Ignore storage failures
    }
  }, [settings]);

  const updateSettings = useCallback((patch: Partial<GameSettings>) => {
    setSettings((prev) => ({ ...prev, ...patch }));
  }, []);

  const resetSettings = useCallback(() => {
    setSettings(DEFAULT_SETTINGS);
  }, []);

  return { settings, updateSettings, resetSettings };
}

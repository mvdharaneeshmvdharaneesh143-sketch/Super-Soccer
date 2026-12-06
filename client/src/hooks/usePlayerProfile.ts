import { useCallback, useEffect, useState } from 'react';

export interface PlayerProfileData {
  callsign: string;
  clubTag: string;
  accentColor: '#00ff87' | '#00d8ff' | '#ffb800' | '#ff4d7d';
  preferredRole: 'STRIKER' | 'MIDFIELDER' | 'DEFENDER' | 'KEEPER';
}

const STORAGE_KEY = 'super-soccer.player-profile.v1';

const DEFAULT_PROFILE: PlayerProfileData = {
  callsign: 'NEO_STRIKER',
  clubTag: 'SSFC',
  accentColor: '#00ff87',
  preferredRole: 'STRIKER',
};

function loadInitialProfile(): PlayerProfileData {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROFILE;
    const parsed = JSON.parse(raw) as Partial<PlayerProfileData>;
    return {
      callsign: typeof parsed.callsign === 'string' && parsed.callsign.trim() ? parsed.callsign : DEFAULT_PROFILE.callsign,
      clubTag: typeof parsed.clubTag === 'string' && parsed.clubTag.trim() ? parsed.clubTag : DEFAULT_PROFILE.clubTag,
      accentColor: parsed.accentColor ?? DEFAULT_PROFILE.accentColor,
      preferredRole: parsed.preferredRole ?? DEFAULT_PROFILE.preferredRole,
    };
  } catch {
    return DEFAULT_PROFILE;
  }
}

export function usePlayerProfile() {
  const [profile, setProfile] = useState<PlayerProfileData>(loadInitialProfile);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
    } catch {
      // Ignore storage quota errors in restricted browsing modes
    }
  }, [profile]);

  const updateProfile = useCallback((patch: Partial<PlayerProfileData>) => {
    setProfile((prev) => ({
      ...prev,
      ...patch,
      callsign:
        patch.callsign !== undefined
          ? patch.callsign.toUpperCase().slice(0, 18)
          : prev.callsign,
      clubTag:
        patch.clubTag !== undefined
          ? patch.clubTag.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 5)
          : prev.clubTag,
    }));
  }, []);

  return { profile, updateProfile };
}

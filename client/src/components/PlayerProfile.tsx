import { useState } from 'react';
import type { PlayerProfileData } from '../hooks/usePlayerProfile';
import { Button } from './ui/Button';
import { Panel } from './ui/Panel';
import { StatusPill } from './ui/StatusPill';

interface PlayerProfileProps {
  profile: PlayerProfileData;
  onUpdate: (patch: Partial<PlayerProfileData>) => void;
}

const ACCENT_COLORS: PlayerProfileData['accentColor'][] = [
  '#00ff87',
  '#00d8ff',
  '#ffb800',
  '#ff4d7d',
];

const ROLES: PlayerProfileData['preferredRole'][] = [
  'STRIKER',
  'MIDFIELDER',
  'DEFENDER',
  'KEEPER',
];

export function PlayerProfile({ profile, onUpdate }: PlayerProfileProps) {
  const [isEditing, setIsEditing] = useState(false);

  return (
    <Panel
      title="Player Profile"
      subtitle="Identity synced on multiplayer handshake"
      headerRight={
        <Button
          size="sm"
          variant={isEditing ? 'primary' : 'ghost'}
          onClick={() => setIsEditing((prev) => !prev)}
        >
          {isEditing ? 'Done' : 'Customize'}
        </Button>
      }
    >
      <div className="profile-header">
        <div
          className="profile-avatar"
          style={{
            borderColor: profile.accentColor,
            boxShadow: `0 0 18px ${profile.accentColor}33`,
          }}
        >
          <span style={{ color: profile.accentColor }}>
            {profile.callsign.slice(0, 2) || 'SS'}
          </span>
        </div>

        <div className="profile-meta">
          <div className="profile-name-row">
            <span className="profile-club-tag">[{profile.clubTag || 'SSFC'}]</span>
            <span className="profile-callsign">{profile.callsign || 'PLAYER'}</span>
          </div>
          <div className="profile-badges">
            <StatusPill label={profile.preferredRole} tone="neutral" />
            <StatusPill label="DIVISION: ROOKIE" tone="success" />
          </div>
        </div>
      </div>

      {isEditing ? (
        <div className="profile-editor">
          <div className="form-row">
            <label className="form-field">
              <span>Callsign</span>
              <input
                type="text"
                maxLength={18}
                value={profile.callsign}
                onChange={(e) => onUpdate({ callsign: e.target.value })}
                placeholder="NEO_STRIKER"
              />
            </label>

            <label className="form-field form-field--short">
              <span>Club Tag</span>
              <input
                type="text"
                maxLength={5}
                value={profile.clubTag}
                onChange={(e) => onUpdate({ clubTag: e.target.value })}
                placeholder="SSFC"
              />
            </label>
          </div>

          <div className="form-row">
            <label className="form-field">
              <span>Preferred Role</span>
              <select
                value={profile.preferredRole}
                onChange={(e) =>
                  onUpdate({
                    preferredRole: e.target.value as PlayerProfileData['preferredRole'],
                  })
                }
              >
                {ROLES.map((role) => (
                  <option key={role} value={role}>
                    {role}
                  </option>
                ))}
              </select>
            </label>

            <div className="form-field">
              <span>Kit Accent</span>
              <div className="color-swatches">
                {ACCENT_COLORS.map((color) => (
                  <button
                    key={color}
                    type="button"
                    aria-label={`Select accent color ${color}`}
                    className={`color-swatch ${
                      profile.accentColor === color ? 'color-swatch--active' : ''
                    }`}
                    style={{ backgroundColor: color }}
                    onClick={() => onUpdate({ accentColor: color })}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="profile-stats-grid">
          <div className="stat-box">
            <span className="stat-box__label">Season</span>
            <span className="stat-box__value">PRE-SEASON 01</span>
          </div>
          <div className="stat-box">
            <span className="stat-box__label">Matches</span>
            <span className="stat-box__value">0</span>
          </div>
          <div className="stat-box">
            <span className="stat-box__label">Readiness</span>
            <span className="stat-box__value stat-box__value--accent">READY</span>
          </div>
        </div>
      )}
    </Panel>
  );
}

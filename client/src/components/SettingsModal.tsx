import { useEffect } from 'react';
import type { CameraMode, GraphicsQuality } from '../game/types';
import type { GameSettings } from '../hooks/useGameSettings';
import { Button } from './ui/Button';

interface SettingsModalProps {
  isOpen: boolean;
  settings: GameSettings;
  onUpdate: (patch: Partial<GameSettings>) => void;
  onReset: () => void;
  onClose: () => void;
}

export function SettingsModal({
  isOpen,
  settings,
  onUpdate,
  onReset,
  onClose,
}: SettingsModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="ss-modal-backdrop" role="dialog" aria-modal="true" aria-label="Game Settings">
      <div className="ss-modal">
        <header className="ss-modal__header">
          <div>
            <span className="ss-modal__kicker">SYSTEM CONFIGURATION</span>
            <h2>Settings</h2>
          </div>
          <Button size="sm" variant="ghost" onClick={onClose}>
            Close
          </Button>
        </header>

        <div className="ss-modal__body">
          <div className="settings-group">
            <h3>3D Graphics &amp; Camera</h3>

            <div className="setting-row">
              <div>
                <div className="setting-row__label">Render Quality</div>
                <div className="setting-row__desc">Adjusts pixel ratio and shadow map resolution</div>
              </div>
              <select
                value={settings.graphicsQuality}
                onChange={(e) =>
                  onUpdate({ graphicsQuality: e.target.value as GraphicsQuality })
                }
              >
                <option value="high">High (2048px Shadows)</option>
                <option value="medium">Medium (1024px Shadows)</option>
                <option value="low">Low (Performance)</option>
              </select>
            </div>

            <div className="setting-row">
              <div>
                <div className="setting-row__label">Dynamic Stadium Shadows</div>
                <div className="setting-row__desc">Real-time floodlight shadow projection</div>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={settings.shadowsEnabled}
                className={`ss-switch ${settings.shadowsEnabled ? 'ss-switch--on' : ''}`}
                onClick={() => onUpdate({ shadowsEnabled: !settings.shadowsEnabled })}
              >
                <span className="ss-switch__thumb" />
              </button>
            </div>

            <div className="setting-row">
              <div>
                <div className="setting-row__label">Arena Camera Preset</div>
                <div className="setting-row__desc">Default camera angle in Multiplayer Arena</div>
              </div>
              <select
                value={settings.arenaCameraMode}
                onChange={(e) =>
                  onUpdate({
                    arenaCameraMode: e.target.value as Exclude<CameraMode, 'menu-orbit'>,
                  })
                }
              >
                <option value="broadcast">Broadcast TV</option>
                <option value="tactical">Tactical High</option>
                <option value="free-orbit">Free Orbit (Mouse Drag)</option>
              </select>
            </div>
          </div>

          <div className="settings-group">
            <h3>Audio</h3>

            <div className="setting-row">
              <div>
                <div className="setting-row__label">Master Volume ({settings.masterVolume}%)</div>
                <div className="setting-row__desc">Overall game sound output level</div>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                value={settings.masterVolume}
                onChange={(e) => onUpdate({ masterVolume: Number(e.target.value) })}
              />
            </div>

            <div className="setting-row">
              <div>
                <div className="setting-row__label">Match SFX ({settings.sfxVolume}%)</div>
                <div className="setting-row__desc">Kick, whistle, and stadium ambience mix</div>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                value={settings.sfxVolume}
                onChange={(e) => onUpdate({ sfxVolume: Number(e.target.value) })}
              />
            </div>
          </div>
        </div>

        <footer className="ss-modal__footer">
          <Button variant="ghost" onClick={onReset}>
            Reset Defaults
          </Button>
          <Button variant="primary" onClick={onClose}>
            Save &amp; Apply
          </Button>
        </footer>
      </div>
    </div>
  );
}

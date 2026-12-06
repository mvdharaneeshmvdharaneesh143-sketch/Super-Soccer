import type { CameraMode } from '../game/types';
import type {
  ConnectionState,
  ConnectionTestReport,
  ServerStatus,
} from '../hooks/useMultiplayerSocket';
import type { PlayerProfileData } from '../hooks/usePlayerProfile';
import { GameLogo } from './GameLogo';
import { Button } from './ui/Button';
import { Panel } from './ui/Panel';
import { StatusPill } from './ui/StatusPill';

interface MultiplayerViewProps {
  profile: PlayerProfileData;
  cameraMode: Exclude<CameraMode, 'menu-orbit'>;
  onChangeCameraMode: (mode: Exclude<CameraMode, 'menu-orbit'>) => void;
  connectionState: ConnectionState;
  socketId: string | null;
  latencyMs: number | null;
  serverStatus: ServerStatus | null;
  testReport: ConnectionTestReport | null;
  isTesting: boolean;
  onTestConnection: () => void;
  onReconnect: () => void;
  onOpenSettings: () => void;
  onBackToMenu: () => void;
}

const CAMERA_OPTIONS: { id: Exclude<CameraMode, 'menu-orbit'>; label: string }[] = [
  { id: 'broadcast', label: 'Broadcast' },
  { id: 'tactical', label: 'Tactical' },
  { id: 'free-orbit', label: 'Free Orbit' },
];

export function MultiplayerView({
  profile,
  cameraMode,
  onChangeCameraMode,
  connectionState,
  socketId,
  latencyMs,
  serverStatus,
  testReport,
  isTesting,
  onTestConnection,
  onReconnect,
  onOpenSettings,
  onBackToMenu,
}: MultiplayerViewProps) {
  return (
    <div className="arena-hud">
      <header className="arena-topbar">
        <div className="arena-topbar__left">
          <Button variant="secondary" size="sm" onClick={onBackToMenu}>
            &larr; Main Menu
          </Button>
          <GameLogo compact />
        </div>

        <div className="arena-camera-tabs" role="group" aria-label="Camera Presets">
          {CAMERA_OPTIONS.map((opt) => (
            <button
              key={opt.id}
              type="button"
              className={`camera-tab ${cameraMode === opt.id ? 'camera-tab--active' : ''}`}
              onClick={() => onChangeCameraMode(opt.id)}
            >
              {opt.label}
            </button>
          ))}
        </div>

        <div className="arena-topbar__right">
          <StatusPill
            label={
              connectionState === 'connected'
                ? `CONNECTED${latencyMs !== null ? ` • ${latencyMs}MS` : ''}`
                : 'OFFLINE'
            }
            tone={connectionState === 'connected' ? 'success' : 'danger'}
            pulse={connectionState === 'connected'}
          />
          <Button variant="ghost" size="sm" onClick={onOpenSettings}>
            Settings
          </Button>
        </div>
      </header>

      <div className="arena-bottom-dock">
        <Panel
          title="Multiplayer Staging Lobby"
          subtitle="Phase 01 Arena Preview & Socket.IO Verification"
          headerRight={
            <StatusPill
              label={`${serverStatus?.connectedPlayers ?? 0} CONNECTED`}
              tone={connectionState === 'connected' ? 'success' : 'neutral'}
            />
          }
          className="arena-lobby-card"
        >
          <div className="lobby-identity">
            <span>Active Striker:</span>
            <strong>
              [{profile.clubTag || 'SSFC'}] {profile.callsign}
            </strong>
            <span className="lobby-role-badge">{profile.preferredRole}</span>
          </div>

          <p className="lobby-note">
            3D Stadium, lighting, camera rig, physics foundation, and Socket.IO transport are
            initialized. Real-time match synchronization and player movement controls arrive in
            Phase 02.
          </p>

          {cameraMode === 'free-orbit' && (
            <div className="status-alert status-alert--info">
              Free Orbit active: drag to rotate around the stadium, scroll to zoom.
            </div>
          )}

          {testReport && (
            <div
              className={`status-alert ${
                testReport.ok ? 'status-alert--success' : 'status-alert--error'
              }`}
            >
              <strong>{testReport.ok ? 'Connection OK:' : 'Connection Issue:'}</strong>{' '}
              {testReport.message}
              {testReport.latencyMs !== null ? ` • RTT ${testReport.latencyMs} ms` : ''}
              {testReport.socketId ? ` • ID ${testReport.socketId.slice(0, 8)}` : ''}
            </div>
          )}

          <div className="lobby-actions">
            <Button
              variant="primary"
              size="md"
              onClick={onTestConnection}
              disabled={isTesting}
            >
              {isTesting ? 'Running Socket Test...' : 'Run Connection Test'}
            </Button>
            {connectionState !== 'connected' && (
              <Button variant="secondary" size="md" onClick={onReconnect}>
                Reconnect Server
              </Button>
            )}
            <div className="lobby-socket-id">
              Socket: <code>{socketId ?? 'disconnected'}</code>
            </div>
          </div>
        </Panel>
      </div>
    </div>
  );
}

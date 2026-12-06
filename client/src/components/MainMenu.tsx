import type {
  ConnectionState,
  ConnectionTestReport,
  ServerStatus,
} from '../hooks/useMultiplayerSocket';
import type { PlayerProfileData } from '../hooks/usePlayerProfile';
import { GameLogo } from './GameLogo';
import { GameStatus } from './GameStatus';
import { PlayerProfile } from './PlayerProfile';
import { Button } from './ui/Button';
import { StatusPill } from './ui/StatusPill';

interface MainMenuProps {
  profile: PlayerProfileData;
  onUpdateProfile: (patch: Partial<PlayerProfileData>) => void;
  connectionState: ConnectionState;
  socketId: string | null;
  latencyMs: number | null;
  serverStatus: ServerStatus | null;
  lastError: string | null;
  testReport: ConnectionTestReport | null;
  isTesting: boolean;
  onPlayMultiplayer: () => void;
  onOpenSettings: () => void;
  onTestConnection: () => void;
  onReconnect: () => void;
}

export function MainMenu({
  profile,
  onUpdateProfile,
  connectionState,
  socketId,
  latencyMs,
  serverStatus,
  lastError,
  testReport,
  isTesting,
  onPlayMultiplayer,
  onOpenSettings,
  onTestConnection,
  onReconnect,
}: MainMenuProps) {
  return (
    <div className="menu-shell">
      <header className="menu-topbar">
        <GameLogo />
        <div className="menu-topbar__right">
          <StatusPill label="PHASE 01 • FOUNDATION" tone="neutral" />
          <StatusPill
            label={
              connectionState === 'connected'
                ? `SERVER LIVE${latencyMs !== null ? ` • ${latencyMs}MS` : ''}`
                : 'SERVER OFFLINE'
            }
            tone={connectionState === 'connected' ? 'success' : 'danger'}
            pulse={connectionState === 'connected'}
          />
        </div>
      </header>

      <main className="menu-grid">
        <section className="menu-hero">
          <div className="menu-hero__badge">3D ARCADE MULTIPLAYER FOOTBALL</div>
          <h1 className="menu-hero__headline">
            STEP INTO THE <span>NEON ARENA</span>
          </h1>
          <p className="menu-hero__description">
            Built with React Three Fiber, Three.js, and real-time Socket.IO networking.
            Inspect the live 3D stadium architecture, verify server telemetry, and
            configure your striker profile.
          </p>

          <div className="menu-cta-stack">
            <Button
              variant="primary"
              size="lg"
              fullWidth
              onClick={onPlayMultiplayer}
              icon={
                <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
                  <path d="M8 5v14l11-7z" />
                </svg>
              }
            >
              Play Multiplayer
            </Button>

            <Button
              variant="secondary"
              size="lg"
              fullWidth
              onClick={onOpenSettings}
              icon={
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="18" height="18">
                  <circle cx="12" cy="12" r="3" />
                  <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
                </svg>
              }
            >
              Settings
            </Button>
          </div>

          <div className="menu-architecture-strip">
            <div>
              <span className="arch-label">STADIUM</span>
              <span className="arch-val">3D Floodlit Pitch</span>
            </div>
            <div>
              <span className="arch-label">SQUADS</span>
              <span className="arch-val">5v5 Formation Rig</span>
            </div>
            <div>
              <span className="arch-label">NETCODE</span>
              <span className="arch-val">Socket.IO Ready</span>
            </div>
          </div>
        </section>

        <aside className="menu-sidebar">
          <PlayerProfile profile={profile} onUpdate={onUpdateProfile} />
          <GameStatus
            connectionState={connectionState}
            socketId={socketId}
            latencyMs={latencyMs}
            serverStatus={serverStatus}
            lastError={lastError}
            testReport={testReport}
            isTesting={isTesting}
            onTestConnection={onTestConnection}
            onReconnect={onReconnect}
          />
        </aside>
      </main>
    </div>
  );
}

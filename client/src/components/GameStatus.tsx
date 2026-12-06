import type {
  ConnectionState,
  ConnectionTestReport,
  ServerStatus,
} from '../hooks/useMultiplayerSocket';
import { Button } from './ui/Button';
import { Panel } from './ui/Panel';
import { StatusPill } from './ui/StatusPill';

interface GameStatusProps {
  connectionState: ConnectionState;
  socketId: string | null;
  latencyMs: number | null;
  serverStatus: ServerStatus | null;
  lastError: string | null;
  testReport: ConnectionTestReport | null;
  isTesting: boolean;
  onTestConnection: () => void;
  onReconnect: () => void;
}

function getConnectionBadge(state: ConnectionState) {
  switch (state) {
    case 'connected':
      return { label: 'ONLINE', tone: 'success' as const, pulse: true };
    case 'connecting':
      return { label: 'CONNECTING', tone: 'warning' as const, pulse: true };
    case 'error':
      return { label: 'OFFLINE', tone: 'danger' as const, pulse: false };
    case 'disconnected':
    default:
      return { label: 'DISCONNECTED', tone: 'danger' as const, pulse: false };
  }
}

export function GameStatus({
  connectionState,
  socketId,
  latencyMs,
  serverStatus,
  lastError,
  testReport,
  isTesting,
  onTestConnection,
  onReconnect,
}: GameStatusProps) {
  const badge = getConnectionBadge(connectionState);

  return (
    <Panel
      title="Game Status"
      subtitle="Socket.IO & 3D Engine Telemetry"
      headerRight={<StatusPill label={badge.label} tone={badge.tone} pulse={badge.pulse} />}
    >
      <div className="status-grid">
        <div className="status-item">
          <span className="status-item__label">Latency</span>
          <span className="status-item__value">
            {latencyMs !== null ? `${latencyMs} ms` : '--'}
          </span>
        </div>

        <div className="status-item">
          <span className="status-item__label">Online Players</span>
          <span className="status-item__value">
            {serverStatus ? serverStatus.connectedPlayers : '--'}
          </span>
        </div>

        <div className="status-item">
          <span className="status-item__label">3D Engine</span>
          <span className="status-item__value status-item__value--ok">R3F + THREE</span>
        </div>

        <div className="status-item">
          <span className="status-item__label">Physics Layer</span>
          <span className="status-item__value">PHASE 01 STUB</span>
        </div>
      </div>

      <div className="status-meta-bar">
        <span>
          Session: <code>{socketId ? socketId.slice(0, 10) : 'not-assigned'}</code>
        </span>
        <span>
          Protocol: <code>{serverStatus?.protocolVersion ?? '0.1.0-phase1'}</code>
        </span>
      </div>

      {lastError && connectionState !== 'connected' && (
        <div className="status-alert status-alert--error">
          Connection error: {lastError}. Ensure backend server is running.
        </div>
      )}

      {testReport && (
        <div
          className={`status-alert ${
            testReport.ok ? 'status-alert--success' : 'status-alert--error'
          }`}
        >
          <strong>{testReport.ok ? 'Handshake Verified:' : 'Test Failed:'}</strong>{' '}
          {testReport.message}
          {testReport.latencyMs !== null ? ` (${testReport.latencyMs} ms)` : ''}
        </div>
      )}

      <div className="status-actions">
        <Button
          size="sm"
          variant="primary"
          onClick={onTestConnection}
          disabled={isTesting}
        >
          {isTesting ? 'Testing...' : 'Test Connection'}
        </Button>
        {connectionState !== 'connected' && (
          <Button size="sm" variant="secondary" onClick={onReconnect}>
            Reconnect
          </Button>
        )}
      </div>
    </Panel>
  );
}

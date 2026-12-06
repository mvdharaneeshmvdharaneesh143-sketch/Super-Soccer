import type { Server, Socket } from 'socket.io';
import { serverConfig } from './config.js';

export interface PlayerSession {
  socketId: string;
  callsign: string;
  clubTag: string;
  connectedAt: number;
}

export interface ServerStatusPayload {
  online: boolean;
  connectedPlayers: number;
  serverTime: number;
  protocolVersion: string;
  phase: string;
}

export interface ConnectionTestResult {
  ok: boolean;
  socketId: string;
  serverTime: number;
  echoedAt: number;
  protocolVersion: string;
  connectedPlayers: number;
  message: string;
}

const activeSessions = new Map<string, PlayerSession>();

export function getConnectedPlayerCount(): number {
  return activeSessions.size;
}

export function buildServerStatus(): ServerStatusPayload {
  return {
    online: true,
    connectedPlayers: activeSessions.size,
    serverTime: Date.now(),
    protocolVersion: serverConfig.protocolVersion,
    phase: 'Phase 01 - Foundation',
  };
}

function sanitizeLabel(input: unknown, fallback: string, maxLength: number): string {
  if (typeof input !== 'string') {
    return fallback;
  }
  const cleaned = input.trim().replace(/[^\w\s-]/g, '').slice(0, maxLength);
  return cleaned.length > 0 ? cleaned : fallback;
}

export function registerSocketHandlers(io: Server): void {
  const broadcastStatus = () => {
    io.emit('server:status', buildServerStatus());
  };

  io.on('connection', (socket: Socket) => {
    const session: PlayerSession = {
      socketId: socket.id,
      callsign: `STRIKER-${socket.id.slice(0, 4).toUpperCase()}`,
      clubTag: 'SSFC',
      connectedAt: Date.now(),
    };

    activeSessions.set(socket.id, session);
    socket.emit('server:welcome', {
      socketId: socket.id,
      ...buildServerStatus(),
    });
    broadcastStatus();

    socket.on('player:identify', (payload: { callsign?: unknown; clubTag?: unknown }) => {
      const existing = activeSessions.get(socket.id);
      if (!existing) return;

      existing.callsign = sanitizeLabel(payload?.callsign, existing.callsign, 18);
      existing.clubTag = sanitizeLabel(payload?.clubTag, existing.clubTag, 5).toUpperCase();

      socket.emit('player:identified', {
        socketId: socket.id,
        callsign: existing.callsign,
        clubTag: existing.clubTag,
      });
    });

    socket.on(
      'connection:ping',
      (
        payload: { clientTimestamp?: number },
        callback?: (response: { clientTimestamp: number; serverTimestamp: number }) => void
      ) => {
        const clientTimestamp =
          typeof payload?.clientTimestamp === 'number' ? payload.clientTimestamp : Date.now();
        const response = {
          clientTimestamp,
          serverTimestamp: Date.now(),
        };

        if (typeof callback === 'function') {
          callback(response);
        } else {
          socket.emit('connection:pong', response);
        }
      }
    );

    socket.on(
      'connection:test',
      (
        payload: { clientTimestamp?: number },
        callback?: (result: ConnectionTestResult) => void
      ) => {
        const result: ConnectionTestResult = {
          ok: true,
          socketId: socket.id,
          serverTime: Date.now(),
          echoedAt: typeof payload?.clientTimestamp === 'number' ? payload.clientTimestamp : Date.now(),
          protocolVersion: serverConfig.protocolVersion,
          connectedPlayers: activeSessions.size,
          message: 'Socket.IO multiplayer handshake verified.',
        };

        if (typeof callback === 'function') {
          callback(result);
        } else {
          socket.emit('connection:test:result', result);
        }
      }
    );

    socket.on('disconnect', () => {
      activeSessions.delete(socket.id);
      broadcastStatus();
    });
  });
}

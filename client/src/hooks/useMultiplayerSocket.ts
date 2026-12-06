import { useCallback, useEffect, useRef, useState } from 'react';
import { io, type Socket } from 'socket.io-client';
import type { PlayerProfileData } from './usePlayerProfile';

export type ConnectionState = 'connecting' | 'connected' | 'disconnected' | 'error';

export interface ServerStatus {
  online: boolean;
  connectedPlayers: number;
  serverTime: number;
  protocolVersion: string;
  phase: string;
}

export interface ConnectionTestReport {
  ok: boolean;
  latencyMs: number | null;
  socketId: string | null;
  protocolVersion: string | null;
  message: string;
  testedAt: number;
}

const SERVER_URL = import.meta.env.VITE_SERVER_URL ?? 'http://localhost:4000';

export function useMultiplayerSocket(profile: PlayerProfileData) {
  const socketRef = useRef<Socket | null>(null);
  const profileRef = useRef<PlayerProfileData>(profile);
  profileRef.current = profile;
  const [connectionState, setConnectionState] = useState<ConnectionState>('connecting');
  const [socketId, setSocketId] = useState<string | null>(null);
  const [latencyMs, setLatencyMs] = useState<number | null>(null);
  const [serverStatus, setServerStatus] = useState<ServerStatus | null>(null);
  const [lastError, setLastError] = useState<string | null>(null);
  const [testReport, setTestReport] = useState<ConnectionTestReport | null>(null);
  const [isTesting, setIsTesting] = useState(false);

  const measurePing = useCallback((socket: Socket) => {
    if (!socket.connected) return;
    const startedAt = performance.now();
    socket.emit('connection:ping', { clientTimestamp: Date.now() }, () => {
      const rtt = Math.max(1, Math.round(performance.now() - startedAt));
      setLatencyMs(rtt);
    });
  }, []);

  useEffect(() => {
    const socket = io(SERVER_URL, {
      transports: ['websocket', 'polling'],
      reconnection: true,
      reconnectionAttempts: Infinity,
      reconnectionDelay: 1500,
      reconnectionDelayMax: 5000,
      timeout: 5000,
    });

    socketRef.current = socket;
    setConnectionState('connecting');

    socket.on('connect', () => {
      setConnectionState('connected');
      setSocketId(socket.id ?? null);
      setLastError(null);
      socket.emit('player:identify', {
        callsign: profileRef.current.callsign,
        clubTag: profileRef.current.clubTag,
      });
      measurePing(socket);
    });

    socket.on('server:welcome', (payload: ServerStatus & { socketId: string }) => {
      setSocketId(payload.socketId);
      setServerStatus({
        online: payload.online,
        connectedPlayers: payload.connectedPlayers,
        serverTime: payload.serverTime,
        protocolVersion: payload.protocolVersion,
        phase: payload.phase,
      });
    });

    socket.on('server:status', (payload: ServerStatus) => {
      setServerStatus(payload);
    });

    socket.on('disconnect', () => {
      setConnectionState('disconnected');
      setSocketId(null);
      setLatencyMs(null);
    });

    socket.on('connect_error', (err) => {
      setConnectionState('error');
      setLastError(err.message || 'Unable to reach multiplayer server');
      setLatencyMs(null);
    });

    const pingInterval = window.setInterval(() => {
      measurePing(socket);
    }, 5000);

    return () => {
      window.clearInterval(pingInterval);
      socket.disconnect();
      socketRef.current = null;
    };
  }, [measurePing]);

  useEffect(() => {
    const socket = socketRef.current;
    if (socket && socket.connected) {
      socket.emit('player:identify', {
        callsign: profileRef.current.callsign,
        clubTag: profileRef.current.clubTag,
      });
    }
  }, [profile.callsign, profile.clubTag]);

  const reconnect = useCallback(() => {
    const socket = socketRef.current;
    if (!socket) return;
    setConnectionState('connecting');
    setLastError(null);
    socket.connect();
  }, []);

  const runConnectionTest = useCallback(() => {
    const socket = socketRef.current;
    if (!socket || !socket.connected) {
      setTestReport({
        ok: false,
        latencyMs: null,
        socketId: null,
        protocolVersion: null,
        message: 'Server offline. Start the Node.js backend on port 4000 and retry.',
        testedAt: Date.now(),
      });
      return;
    }

    setIsTesting(true);
    const startedAt = performance.now();

    socket
      .timeout(4000)
      .emit(
        'connection:test',
        { clientTimestamp: Date.now() },
        (
          err: Error | null,
          response?: {
            ok: boolean;
            socketId: string;
            protocolVersion: string;
            message: string;
          }
        ) => {
          setIsTesting(false);
          const rtt = Math.max(1, Math.round(performance.now() - startedAt));

          if (err || !response?.ok) {
            setTestReport({
              ok: false,
              latencyMs: null,
              socketId: socket.id ?? null,
              protocolVersion: null,
              message: err?.message ?? 'Connection test timed out.',
              testedAt: Date.now(),
            });
            return;
          }

          setLatencyMs(rtt);
          setTestReport({
            ok: true,
            latencyMs: rtt,
            socketId: response.socketId,
            protocolVersion: response.protocolVersion,
            message: response.message,
            testedAt: Date.now(),
          });
        }
      );
  }, []);

  return {
    serverUrl: SERVER_URL,
    connectionState,
    socketId,
    latencyMs,
    serverStatus,
    lastError,
    testReport,
    isTesting,
    reconnect,
    runConnectionTest,
  };
}

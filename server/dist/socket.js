import { serverConfig } from './config.js';
const activeSessions = new Map();
export function getConnectedPlayerCount() {
    return activeSessions.size;
}
export function buildServerStatus() {
    return {
        online: true,
        connectedPlayers: activeSessions.size,
        serverTime: Date.now(),
        protocolVersion: serverConfig.protocolVersion,
        phase: 'Phase 01 - Foundation',
    };
}
function sanitizeLabel(input, fallback, maxLength) {
    if (typeof input !== 'string') {
        return fallback;
    }
    const cleaned = input.trim().replace(/[^\w\s-]/g, '').slice(0, maxLength);
    return cleaned.length > 0 ? cleaned : fallback;
}
export function registerSocketHandlers(io) {
    const broadcastStatus = () => {
        io.emit('server:status', buildServerStatus());
    };
    io.on('connection', (socket) => {
        const session = {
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
        socket.on('player:identify', (payload) => {
            const existing = activeSessions.get(socket.id);
            if (!existing)
                return;
            existing.callsign = sanitizeLabel(payload?.callsign, existing.callsign, 18);
            existing.clubTag = sanitizeLabel(payload?.clubTag, existing.clubTag, 5).toUpperCase();
            socket.emit('player:identified', {
                socketId: socket.id,
                callsign: existing.callsign,
                clubTag: existing.clubTag,
            });
        });
        socket.on('connection:ping', (payload, callback) => {
            const clientTimestamp = typeof payload?.clientTimestamp === 'number' ? payload.clientTimestamp : Date.now();
            const response = {
                clientTimestamp,
                serverTimestamp: Date.now(),
            };
            if (typeof callback === 'function') {
                callback(response);
            }
            else {
                socket.emit('connection:pong', response);
            }
        });
        socket.on('connection:test', (payload, callback) => {
            const result = {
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
            }
            else {
                socket.emit('connection:test:result', result);
            }
        });
        socket.on('disconnect', () => {
            activeSessions.delete(socket.id);
            broadcastStatus();
        });
    });
}

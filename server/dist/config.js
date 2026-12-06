import dotenv from 'dotenv';
dotenv.config();
function parsePort(rawPort) {
    const parsed = Number(rawPort ?? 4000);
    if (!Number.isInteger(parsed) || parsed < 1 || parsed > 65535) {
        return 4000;
    }
    return parsed;
}
function parseOrigins(rawOrigins) {
    if (!rawOrigins || rawOrigins.trim().length === 0) {
        return ['http://localhost:5173', 'http://127.0.0.1:5173'];
    }
    return rawOrigins
        .split(',')
        .map((origin) => origin.trim())
        .filter(Boolean);
}
export const serverConfig = {
    port: parsePort(process.env.PORT),
    clientOrigins: parseOrigins(process.env.CLIENT_ORIGIN),
    environment: process.env.NODE_ENV ?? 'development',
    protocolVersion: '0.1.0-phase1',
};

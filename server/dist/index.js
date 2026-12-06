import http from 'node:http';
import cors from 'cors';
import express from 'express';
import { Server } from 'socket.io';
import { serverConfig } from './config.js';
import { buildServerStatus, registerSocketHandlers } from './socket.js';
const app = express();
const serverStartTime = Date.now();
app.disable('x-powered-by');
app.use(cors({
    origin: serverConfig.clientOrigins,
    methods: ['GET', 'POST'],
    credentials: false,
}));
app.use(express.json());
app.get('/health', (_req, res) => {
    res.json({
        service: 'super-soccer-server',
        status: 'ok',
        uptimeSeconds: Math.floor((Date.now() - serverStartTime) / 1000),
        ...buildServerStatus(),
    });
});
app.get('/api/status', (_req, res) => {
    res.json(buildServerStatus());
});
const httpServer = http.createServer(app);
const io = new Server(httpServer, {
    cors: {
        origin: serverConfig.clientOrigins,
        methods: ['GET', 'POST'],
        credentials: false,
    },
    transports: ['websocket', 'polling'],
});
registerSocketHandlers(io);
httpServer.listen(serverConfig.port, () => {
    console.log(`[SUPER SOCCER] Multiplayer server listening on http://localhost:${serverConfig.port} (${serverConfig.environment})`);
});
const shutdown = (signal) => {
    console.log(`[SUPER SOCCER] Received ${signal}. Closing server...`);
    io.close(() => {
        httpServer.close(() => {
            process.exit(0);
        });
    });
};
process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));

# SUPER SOCCER

Original browser-based 3D arcade multiplayer football game built with **React**, **TypeScript**, **Vite**, **Three.js**, **React Three Fiber**, **React Three Drei**, **Node.js**, **Express**, and **Socket.IO**.

## Phase 01 Scope

Phase 01 establishes the foundational architecture:

- Monorepo project structure (`client` + `server`)
- Futuristic 3D football stadium, goal frames, floodlight towers, football, and 5v5 squad preview models
- Camera system (`menu-orbit`, `broadcast`, `tactical`, `free-orbit`)
- Lighting, directional shadows, and atmospheric fog
- Fixed-timestep physics adapter foundation (`FoundationPhysicsEngine`)
- Dark gaming UI with neon green accents, Main Menu, Play Multiplayer arena preview, Settings modal, Player Profile customization, and live Game Status telemetry
- Express + Socket.IO backend with `/health`, live client tracking, RTT ping, and connection test handshake

---

## Project Structure

```text
super-soccer/
├── client/
│   ├── public/
│   └── src/
│       ├── components/
│       ├── game/
│       │   ├── camera/
│       │   ├── entities/
│       │   ├── lighting/
│       │   ├── physics/
│       │   └── stadium/
│       ├── hooks/
│       ├── scenes/
│       ├── styles/
│       ├── App.tsx
│       └── main.tsx
├── server/
│   └── src/
│       ├── config.ts
│       ├── index.ts
│       └── socket.ts
├── README.md
└── package.json
```

---

## Prerequisites

- **Node.js** v20+ (LTS recommended)
- **npm** v10+

---

## Setup & Installation

1. **Install dependencies** from the project root (`super-soccer/`):

   ```bash
   npm install
   ```

2. **Optional environment configuration**:
   - Copy `server/.env.example` to `server/.env` to customize `PORT` (default `4000`) or `CLIENT_ORIGIN` (default `http://localhost:5173`).
   - Copy `client/.env.example` to `client/.env` to customize `VITE_SERVER_URL` (default `http://localhost:4000`).

---

## Running the Application

### Run Both Client & Server Together

```bash
npm run dev
```

- **Frontend (Vite):** `http://localhost:5173`
- **Backend (Express + Socket.IO):** `http://localhost:4000`
- **Health Endpoint:** `http://localhost:4000/health`

### Run Individually

```bash
# Backend server only
npm run dev:server

# Frontend client only
npm run dev:client
```

### Typecheck & Production Build

```bash
npm run typecheck
npm run build
```

---

## Verifying the Multiplayer Connection

1. Start both servers using `npm run dev`.
2. Open `http://localhost:5173` in your browser.
3. On the Main Menu, check the **Game Status** card (`ONLINE` badge and live RTT latency).
4. Click **Test Connection** (or enter **Play Multiplayer** and click **Run Connection Test**) to verify the Socket.IO handshake and round-trip latency.

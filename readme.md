```md
# Chat App (Electron + React + Vite)

A **desktop chat app** built with **Electron** + **React** + **Vite**, featuring a **WhatsApp-inspired UI** and a clean **Domain-Driven Design (DDD)** core. The architecture mirrors real client work: strict boundaries, testable domain, and infrastructure behind interfaces.

---

## Features

- 💬 Conversations (create + list)
- ✉️ Messages (send + list per conversation)
- 🔎 Search conversations
- 🖥️ WhatsApp-like UI (sidebar chat list, header, bubbles, wallpaper, composer)
- 💾 Offline persistence with SQLite (`better-sqlite3`)
- 🔌 Electron IPC boundary (renderer never talks to DB directly)

---

## Tech Stack

- **Electron** (main process + IPC)
- **React + Vite** (renderer)
- **TypeScript**
- **SQLite** via `better-sqlite3`
- **Plain CSS**

---

## Project Structure

```

chat-app/
electron/                 # main.ts, preload.ts, ipc handlers
src/
renderer/               # React UI
shared/                 # IPC DTO types
core/
domain/                 # value objects, aggregates, domain events, repository interface
application/            # commands/handlers, event bus
infrastructure/         # sqlite repo implementation

````

---

## Installation

### Prerequisites
- Node.js (LTS recommended)
- npm
- For macOS native builds:
```bash
xcode-select --install
````

### Install dependencies

```bash
npm install
```

### Rebuild native modules for Electron (important)

`better-sqlite3` is a native module and must be compiled against Electron’s ABI.

1. Install rebuild tool:

```bash
npm i -D electron-rebuild
```

2. Add scripts to `package.json`:

```json
{
  "scripts": {
    "rebuild:electron": "electron-rebuild -f -w better-sqlite3",
    "postinstall": "electron-rebuild -f -w better-sqlite3"
  }
}
```

3. Run:

```bash
npm run rebuild:electron
```

---

## Run in Development

This runs:

* Vite dev server (renderer)
* TypeScript watch build for Electron + core
* Electron auto-restart on changes

```bash
npm run dev
```

Vite will be available at:

* [http://localhost:5173](http://localhost:5173)

Electron will open the desktop window automatically.

---

## Build & Run Production (local)

```bash
npm run build
npm run start
```

Outputs:

* `dist/` (Vite renderer bundle)
* `dist-electron/` (compiled Electron + core)

---

## Useful Scripts

Typical scripts for this repo:

```json
{
  "scripts": {
    "dev": "concurrently -k \"vite\" \"npm:dev:electron:tsc\" \"npm:dev:electron:run\"",
    "dev:electron:tsc": "tsc -p tsconfig.electron.json -w --preserveWatchOutput",
    "dev:electron:run": "wait-on http://localhost:5173 && VITE_DEV_SERVER_URL=http://localhost:5173 electronmon dist-electron/electron/main.js",
    "build": "vite build && tsc -p tsconfig.electron.json",
    "start": "electron dist-electron/electron/main.js",
    "rebuild:electron": "electron-rebuild -f -w better-sqlite3",
    "postinstall": "electron-rebuild -f -w better-sqlite3"
  }
}
```

> On Windows, use `cross-env` for env vars:

```bash
npm i -D cross-env
```

and update:

```json
"dev:electron:run": "wait-on http://localhost:5173 && cross-env VITE_DEV_SERVER_URL=http://localhost:5173 electronmon dist-electron/electron/main.js"
```

---

## Architecture Notes (DDD + GoF Patterns)

This project is intentionally structured to demonstrate how I build software that scales.

### Domain-Driven Design (DDD)

The **core domain** is framework-independent:

* No imports from Electron/React/SQLite in domain code.
* Business rules live in the domain, not the UI.

#### Value Objects

Examples:

* `ConversationId`, `MessageId` (validated identity)
* `UserId` (validated sender identity)
* `MessageText` (non-empty, max length)
  Value Objects encapsulate validation and prevent invalid states.

#### Aggregate Root

`Conversation` is an Aggregate Root:

* Owns conversation lifecycle and rules for sending messages.
* Emits domain events when actions occur.

#### Repository Interface

`IConversationRepository` defines persistence operations in the domain layer.
Infrastructure supplies `SqliteConversationRepository` implementation.

#### Domain Events

Example:

* `MessageSent`
  Used to decouple side effects (logging, analytics, notifications) from core logic.

### GoF / Clean Architecture Patterns used

* **Repository Pattern:** interface in domain + SQLite implementation
* **Command + Handler:** application layer use-cases (`SendMessageHandler`, `CreateConversationHandler`, etc.)
* **Observer (Pub/Sub):** `DomainEventBus` with `InMemoryEventBus`
* **Anti-Corruption Layer:** IPC boundary prevents UI from depending on domain/infrastructure details

### IPC Boundary (Electron)

Renderer calls:

* `window.chatApi.*` (exposed via preload)

Main process handles:

* `ipcMain.handle("chat:*")` → calls application handlers → domain → repo → DB

This keeps the UI thin and maintainable.

---

## Troubleshooting

### `better-sqlite3 ... compiled against a different Node.js version`

Rebuild for Electron:

```bash
npm run rebuild:electron
```

If needed:

```bash
rm -rf node_modules package-lock.json
npm install
npm run rebuild:electron
```

### Electron opens but shows a blank screen

* Confirm Vite is running at `http://localhost:5173`
* Confirm `VITE_DEV_SERVER_URL` is set in `dev:electron:run`

---


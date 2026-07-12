# AuraChat

AuraChat is a real-time, single-room chat application. Users enter a display name, view saved message history, and exchange messages instantly with other connected users.

## Technology

- **Frontend:** React 18, Vite, Socket.IO Client, Lucide React, CSS
- **Backend:** Node.js, Express, Socket.IO, CORS, dotenv
- **Database:** MongoDB with Mongoose

The backend automatically uses an in-memory message store when MongoDB is unavailable. This lets the app run without a database, but messages are lost when the backend restarts.

## Project structure

```text
assessment/
├── backend/
│   ├── config.js              # Environment variables and client origins
│   ├── database.js            # MongoDB connection and in-memory fallback
│   ├── server.js              # Express and Socket.IO application entry point
│   ├── models/
│   │   └── Message.js         # Mongoose message schema
│   ├── routes/
│   │   └── messages.js        # REST endpoints for message history
│   └── sockets/
│       └── chat.js            # Real-time Socket.IO message handlers
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── ChatPanel.jsx  # Chat messages and message input
│   │   │   ├── ChatSidebar.jsx # User profile and connection status
│   │   │   └── JoinScreen.jsx # Username entry screen
│   │   ├── constants/
│   │   │   └── api.js         # Backend address
│   │   ├── hooks/
│   │   │   └── useChat.js     # Chat state and Socket.IO connection
│   │   ├── utils/
│   │   │   └── formatTime.js  # Message timestamp formatter
│   │   ├── App.jsx            # Main UI composition
│   │   ├── main.jsx           # React entry point
│   │   └── index.css          # Application styles
│   ├── package.json
│   └── vite.config.js
└── README.md
```
## Requirements

- Node.js **18.11 or later** (Node.js 20 LTS recommended)
- npm (included with Node.js)
- MongoDB (optional, required only for persistent storage)

Confirm your Node.js installation:

```bash
node --version
npm --version
```

## Environment configuration

Create `backend/.env` if it does not already exist:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/chat-app
```

| Variable | Required | Description | Default |
| --- | --- | --- | --- |
| `PORT` | No | Backend HTTP and Socket.IO port | `5000` |
| `MONGO_URI` | No | MongoDB connection string for persistent messages | `mongodb://127.0.0.1:27017/chat-app` |

For MongoDB Atlas, replace `MONGO_URI` with the Atlas connection string. Do not commit credentials to source control.

## Install dependencies

Run these commands from the project root:

```bash
cd backend
npm install

cd ../frontend
npm install
```

Use `npm ci` instead of `npm install` when you want a clean install that exactly follows each `package-lock.json`.

## Run locally

Start the backend in one terminal:

```bash
cd backend
npm run dev
```

The API and Socket.IO server listen at `http://localhost:5000`.

Start the frontend in a second terminal:

```bash
cd frontend
npm run dev
```

Open `http://localhost:5173` in a browser.

The frontend connects directly to `http://localhost:5000` for both REST requests and Socket.IO events. Both services must be running.

## Production build / compilation

Compile the frontend static assets:

```bash
cd frontend
npm run build
```

The compiled files are written to `frontend/dist/`. Preview them locally with:

```bash
npm run preview
```

Run the backend in non-development mode with:

```bash
cd backend
npm start
```

## Available commands

| Directory | Command | Purpose |
| --- | --- | --- |
| `backend` | `npm run dev` | Start backend with automatic restart (nodemon) |
| `backend` | `npm start` | Start backend with Node.js |
| `frontend` | `npm run dev` | Start Vite development server |
| `frontend` | `npm run build` | Compile a production frontend build |
| `frontend` | `npm run preview` | Serve the compiled frontend locally |
| `frontend` | `npm run lint` | Run ESLint checks |

## API and real-time events

- `GET /api/messages` — returns saved messages in chronological order.
- `POST /api/messages` — saves a message. Body: `{ "username": "Alex", "message": "Hello" }`.
- Socket.IO event `chatMessage` — sends and broadcasts a message in real time.

## Notes

- The Vite development server runs on port `5173` and the backend allows origins from `localhost:5173` and `127.0.0.1:5173`.
- Dummy usernames are stored in the browser's local storage; there is no password-based authentication.
- If MongoDB is offline, the backend prints a warning and continues with temporary in-memory storage.



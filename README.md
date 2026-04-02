# Smart Waste Management Dashboard

Hackathon-ready real-time dashboard built with React, Vite, Tailwind CSS, Chart.js, and WebSockets.

## What this project does

This project shows live smart dustbin data in a responsive dashboard.

Each bin can display:
- Fill level in percent
- Gas level
- Live alerts
- Real-time chart history

The frontend connects to:

```txt
ws://localhost:8080
```

and updates automatically whenever new WebSocket messages arrive.

## Current status

This project is working as a frontend dashboard.

Right now, `npm run server` starts a **mock WebSocket server** that sends sample bin data for demo/testing.

That means:
- The dashboard UI works
- Real-time updates work
- Charts and alerts work
- The current server is not yet a real ESP32 receiver

## Tech stack

- React
- Vite
- Tailwind CSS
- Chart.js
- Native WebSocket
- Node.js `ws` for the mock server

## Project structure

```text
.
|-- server
|   `-- mockSocketServer.js
|-- src
|   |-- components
|   |   |-- AlertPanel.jsx
|   |   |-- BinCard.jsx
|   |   `-- ChartPanel.jsx
|   |-- hooks
|   |   `-- useWebSocket.js
|   |-- App.jsx
|   |-- index.css
|   `-- main.jsx
|-- index.html
|-- package.json
|-- postcss.config.js
|-- tailwind.config.js
`-- vite.config.js
```

## Expected WebSocket payload

The dashboard expects messages like this:

```json
{
  "bin1": { "level": 75, "gas": 120 },
  "bin2": { "level": 40, "gas": 20 }
}
```

You can add more bins using the same format:

```json
{
  "bin1": { "level": 75, "gas": 120 },
  "bin2": { "level": 40, "gas": 20 },
  "bin3": { "level": 55, "gas": 15 }
}
```

## How to run the project

### 1. Install dependencies

```bash
npm install
```

### 2. Start the mock WebSocket server

```bash
npm run server
```

This starts a local WebSocket server at `ws://localhost:8080`.

### 3. Start the frontend

Open a second terminal and run:

```bash
npm run dev
```

### 4. Open the app

Vite will print a local URL, usually:

```txt
http://localhost:5173
```

Open that in your browser.

## How the dashboard works

### Bin cards

Each card shows:
- Bin name
- Fill level
- Gas level
- Status
- Animated progress bar

### Alerts

The alert panel shows:
- `Bin Full` when fill level is above 80%
- `Gas Detected` when gas is 80 or higher

### Charts

The chart section shows:
- Fill level over time
- Gas level over time
- Only recent points are stored to keep the app smooth

### Connection handling

The custom WebSocket hook:
- connects to `ws://localhost:8080`
- updates live on new messages
- reconnects automatically if the socket drops

## ESP32 connection guide

There are 2 ways to use an ESP32 with this project.

### Option 1: Recommended for hackathon

Use the **laptop as the WebSocket server** and let the ESP32 send sensor data to it.

Flow:

```txt
ESP32 -> local WebSocket server -> React dashboard
```

Why this is best:
- Easier to debug
- More stable during demo
- Keeps the frontend unchanged

Important:
- Your ESP32 and laptop must be on the same Wi-Fi
- The ESP32 must send data to your laptop's local IP
- The React app still reads from `ws://localhost:8080`

### Option 2

Make the ESP32 itself host the WebSocket server.

If you do that, you must change the frontend socket URL from:

```txt
ws://localhost:8080
```

to something like:

```txt
ws://192.168.1.50:8080
```

where `192.168.1.50` is the ESP32 IP address.

## Important note about ESP32 support right now

At the moment, this repo contains a **mock server only**:

[`server/mockSocketServer.js`](c:/Users/sahil/OneDrive/Desktop/Hackethon%20test/server/mockSocketServer.js)

So if you want to connect a real ESP32, the next step is to:

1. Update the Node server to accept real ESP32 messages
2. Broadcast those messages to the dashboard
3. Write ESP32 code that sends the correct JSON payload

## Useful commands

```bash
npm install
npm run server
npm run dev
npm run build
```

## Build check

The project has been built successfully with:

```bash
npm run build
```

So the frontend is compiling correctly.

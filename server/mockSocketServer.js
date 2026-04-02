import { WebSocketServer } from "ws";

const wss = new WebSocketServer({ port: 8080 });
const ESP_ID = "ESP-01";

const bins = {
  bin1: { level: 35, gas: 15 },
  bin2: { level: 62, gas: 22 },
};

function mutateValue(value, min, max, delta) {
  const next = value + Math.round((Math.random() - 0.5) * delta * 2);
  return Math.max(min, Math.min(max, next));
}

function generatePayload() {
  Object.keys(bins).forEach((binId) => {
    bins[binId] = {
      level: mutateValue(bins[binId].level, 10, 100, 8),
      gas: mutateValue(bins[binId].gas, 0, 130, 18),
    };
  });

  return JSON.stringify(bins);
}

wss.on("connection", (socket) => {
  socket.send(generatePayload());

  const interval = setInterval(() => {
    if (socket.readyState === socket.OPEN) {
      socket.send(generatePayload());
    }
  }, 1200);

  socket.on("close", () => {
    clearInterval(interval);
  });
});

console.log(`Mock WebSocket server running on ws://localhost:8080 for ${ESP_ID} with 2 bins`);

const express = require("express");
const http = require("http");
const path = require("path");
const { ExpressPeerServer } = require("peer");

const app = express();
const server = http.createServer(app);
const onlinePlayers = new Map();
const presenceTtlMs = 20_000;

app.use(express.json({ limit: "4kb" }));
app.use(
  "/vendor/peerjs",
  express.static(path.join(__dirname, "node_modules/peerjs/dist"))
);
function removeExpiredPlayers() {
  const cutoff = Date.now() - presenceTtlMs;
  for (const [peerId, player] of onlinePlayers) {
    if (player.updatedAt < cutoff) onlinePlayers.delete(peerId);
  }
}

app.get("/healthz", (_req, res) => res.status(200).send("ok"));

app.get("/api/players", (_req, res) => {
  removeExpiredPlayers();
  res.json([...onlinePlayers.values()]);
});

app.post("/api/presence", (req, res) => {
  const { peerId, name, status } = req.body || {};
  if (
    typeof peerId !== "string" ||
    !/^[A-Za-z0-9_-]{1,128}$/.test(peerId) ||
    typeof name !== "string" ||
    !["available", "busy"].includes(status)
  ) {
    return res.status(400).json({ error: "Invalid presence data" });
  }

  onlinePlayers.set(peerId, {
    peerId,
    name: name.trim().slice(0, 24) || "Người chơi",
    status,
    updatedAt: Date.now()
  });
  return res.status(204).end();
});

app.post("/api/presence/:peerId/leave", (req, res) => {
  onlinePlayers.delete(req.params.peerId);
  res.status(204).end();
});

app.use("/peerjs", ExpressPeerServer(server, {
  allow_discovery: true,
  proxied: true
}));

app.get(["/", "/index.html"], (_req, res) => res.sendFile(path.join(__dirname, "index.html")));

const port = Number(process.env.PORT) || 3000;
server.listen(port, "0.0.0.0", () => {
  console.log(`Snake game server listening on ${port}`);
});

import express from "express";
import http from "http";
import cors from "cors";
import { Server } from "socket.io";

const app = express();
app.use(cors({ origin: process.env.CLIENT_ORIGIN?.split(",") || "*" }));
app.get("/health", (_req, res) => res.json({ status: "ok", game: "GOA LIFE", multiplayer: true }));
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: process.env.CLIENT_ORIGIN?.split(",") || "*", methods: ["GET", "POST"] } });
const players = new Map();
io.on("connection", socket => {
  socket.on("player:join", payload => {
    const player = { id: socket.id, name: String(payload?.name || "Traveler").slice(0, 20), x: 0, z: -48, color: ["#e95c42", "#46b5d4", "#8cdb74", "#c78de0"][players.size % 4] };
    players.set(socket.id, player);
    socket.emit("player:welcome", { id: socket.id, players: [...players.values()] });
    io.emit("players:update", [...players.values()]);
  });
  socket.on("player:move", payload => {
    const p = players.get(socket.id); if (!p) return;
    const x = Number(payload?.x), z = Number(payload?.z);
    if (Number.isFinite(x) && Number.isFinite(z)) { p.x = Math.max(-55, Math.min(55, x)); p.z = Math.max(-75, Math.min(75, z)); }
    socket.broadcast.emit("player:moved", p);
  });
  socket.on("disconnect", () => { players.delete(socket.id); io.emit("players:update", [...players.values()]); });
});
const port = Number(process.env.PORT || 2567);
server.listen(port, "0.0.0.0", () => console.log(`GOA LIFE multiplayer server listening on ${port}`));

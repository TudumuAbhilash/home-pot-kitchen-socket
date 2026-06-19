const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "*",
  },
});

// ---------------- SOCKET CONNECTION ----------------
io.on("connection", (socket) => {
  console.log("User connected:", socket.id);

  socket.on("disconnect", () => {
    console.log("User disconnected:", socket.id);
  });
});

// ---------------- ORDER EVENTS ----------------

// New order created
app.post("/order-created", (req, res) => {
  const order = req.body;

  io.emit("order-created", order);

  res.send({ success: true });
});

// Order status updated
app.post("/order-updated", (req, res) => {
  const order = req.body;

  io.emit("order-updated", order);

  res.send({ success: true });
});

server.listen(5001, () => {
  console.log("🚀 Socket server running on port 5001");
});
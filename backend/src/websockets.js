const { Server } = require("socket.io");
const { setIO } = require("./services/complements/emitter");
const userLocateInfo = require("./services/complements/userLocateData.js");

let io = null;

function initWebSocket(server) {
  io = new Server(server, { cors: { origin: "*" } });

  setIO(io); // <<<<<< Aquí conectas el IO al emisor global

  io.on("connection", (socket) => {
    console.log("Cliente conectado:", socket.id);
  });
}

async function emit(event, data) {
  try {
    const response = await userLocateInfo.DataLocate(data);
    io.emit(event, { ok: true, data: response });
  } catch (err) {
    io.emit(event, { ok: false, error: err.message });
  }
}

module.exports = { initWebSocket, emit };

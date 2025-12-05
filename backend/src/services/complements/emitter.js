let io = null;

function setIO(instance) {
  io = instance;
}

function emitSimple(event, data) {
  if (!io) return console.warn("WebSocket no inicializado aún.");
  io.emit(event, { ok: true, data });
}

module.exports = { setIO, emitSimple };

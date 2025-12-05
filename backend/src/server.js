const app = require('./app.js');
const http = require('http');
const { initMQTT } = require('./mqtt.js')
const { initWebSocket } = require('./websockets.js')

const dotenv = require('dotenv');
dotenv.config();

const server = http.createServer(app);

initWebSocket(server);
initMQTT();

const PORT = process.env.PORT || 3000;
server.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
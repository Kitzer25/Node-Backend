// mqttService.js
const mqtt = require("mqtt");
const dotenv = require("dotenv");
const { emit } = require("./websockets");
dotenv.config();

let clientInstance = null;

function initMQTT() {
  if (clientInstance) return clientInstance;

  const HOST = process.env.MQTT_HOST;
  const USER = process.env.MQTT_USER;
  const PASS = process.env.MQTT_PASSWORD;
  const TOPIC = process.env.MQTT_TOPIC;

  const options = {
    clientId: "nodejs_localhost_01",
    username: USER,
    password: PASS,
    clean: true,
    reconnectPeriod: 2000,
  };

  const client = mqtt.connect(HOST, options);
  clientInstance = client;

  client.on("connect", () => {
    console.log("Conectado al broker MQTT");

    client.subscribe(TOPIC, { qos: 1 }, (err) => {
      if (!err) console.log("Suscrito a:", TOPIC);
      else console.error("Error al suscribirse:", err);
    });
  });

  client.on("message", (topic, message) => {
    try {
      const payload = JSON.parse(message.toString());
      console.log("MQTT recibido:", payload);

      emit("mqtt_data", payload);

    } catch (err) {
      console.error("Error procesando JSON:", err.message);
    }
  });

  client.on("reconnect", () => console.warn("Reconectando MQTT..."));
  client.on("close", () => console.warn("Conexión MQTT cerrada"));
  client.on("offline", () => console.warn("Cliente MQTT offline"));
  client.on("error", (err) => console.error("MQTT Error:", err.message));

  return client;
}

module.exports = { initMQTT };

// server.js (Node.js WebSocket Server)
const WebSocket = require('ws');
const os = require('os');
const wss = new WebSocket.Server({ host: '0.0.0.0', port: 8080 });
//const wss = new WebSocket.Server({ port: 8080 });

wss.on('connection', (ws) => {
  console.log('Client connected');
  ws.on('message', (message) => {
    console.log("Clients:", wss.clients)
    wss.clients.forEach((client) => {
      if (client.readyState === WebSocket.OPEN) {
        client.send(message);
      }
    });
  });
  ws.on('close', () => console.log('Client disconnected'));
});

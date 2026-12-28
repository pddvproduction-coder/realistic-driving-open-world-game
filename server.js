const http = require('http');
const fs = require('fs');
const path = require('path');
const { WebSocketServer } = require('ws');

const PORT = process.env.PORT || 3000;
const indexPath = path.join(__dirname, 'index.html');

const server = http.createServer((req, res) => {
  if (req.url === '/' || req.url === '/index.html') {
    fs.readFile(indexPath, (err, data) => {
      if (err) {
        res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end('index.html nahi mili');
        return;
      }
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
      res.end(data);
    });
    return;
  }
  res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
  res.end('Not found');
});

const wss = new WebSocketServer({ server });
const players = new Map();
let nextId = 1;

function clamp(value, min, max) {
  const number = Number(value);
  if (!Number.isFinite(number)) return 0;
  return Math.max(min, Math.min(max, number));
}

function cleanColor(value) {
  const color = String(value || '#e11d48');
  return /^#[0-9a-fA-F]{6}$/.test(color) ? color : '#e11d48';
}

wss.on('connection', (ws) => {
  const id = nextId++;
  ws.playerId = id;

  ws.on('message', (raw) => {
    let message;
    try {
      message = JSON.parse(raw.toString());
    } catch {
      return;
    }

    if (message.type === 'join') {
      const name = String(message.name || 'Player').trim().slice(0, 16) || 'Player';
      players.set(id, {
        id,
        name,
        color: cleanColor(message.color),
        x: 0,
        z: 18,
        ry: 0,
        speed: 0,
      });
      ws.send(JSON.stringify({ type: 'welcome', id, players: [...players.values()] }));
      return;
    }

    if (message.type === 'move' && players.has(id)) {
      const player = players.get(id);
      player.x = clamp(message.x, -180, 180);
      player.z = clamp(message.z, -180, 180);
      player.ry = clamp(message.ry, -Math.PI * 4, Math.PI * 4);
      player.speed = clamp(message.speed, -30, 90);
      player.color = cleanColor(message.color || player.color);
    }
  });

  ws.on('close', () => {
    players.delete(id);
  });

  ws.on('error', () => {
    players.delete(id);
  });
});

setInterval(() => {
  const message = JSON.stringify({ type: 'state', players: [...players.values()] });
  for (const client of wss.clients) {
    if (client.readyState === 1) client.send(message);
  }
}, 50);

server.listen(PORT, () => {
  console.log(`Realistic Driving Open World chal raha hai: http://localhost:${PORT}`);
});

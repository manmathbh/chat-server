/*
Manmath Hatte chat-server
 */

const net = require('net');
const PORT = process.env.PORT || 4000;

const users = new Map();

function broadcastAll(message) {
  for (const socket of users.values()) {
    socket.write(message);
  }
}

function broadcastExcept(message, senderSocket) {
  for (const socket of users.values()) {
    if (socket !== senderSocket) {
      socket.write(message);
    }
  }
}

function handleSocket(socket) {
  let currentUsername = null;
  const clientAddr = `${socket.remoteAddress}:${socket.remotePort}`;
  console.log(`New connection from: ${clientAddr}`);

  socket.setEncoding('utf8');

  socket.on('data', (data) => {
    const input = data.toString().trim();
    if (!input) return;

    try {
      if (currentUsername == null) {
        const parts = input.split(' ');
        const command = parts[0];
        const username = parts[1];

        if (command === 'LOGIN' && username) {
          if (users.has(username)) {
            socket.write('ERR username-taken\n');
          } else {
            currentUsername = username;
            users.set(currentUsername, socket);
            socket.write('OK\n');
            console.log(`User ${currentUsername} logged in.`);
            broadcastExcept(`INFO ${currentUsername} joined\n`, socket);
          }
        } else {
          socket.write('ERR invalid login. Use: LOGIN <username>\n');
        }
      } else {
        const parts = input.split(' ');
        const command = parts[0];

        if (command === 'MSG') {
          const text = parts.slice(1).join(' ');
          if (text) {
            const message = `MSG ${currentUsername} ${text}\n`;
            console.log(`Broadcasting from ${currentUsername}: ${text}`);
            broadcastAll(message);
          }
        } else {
          socket.write(`ERR unknown command. Use: MSG <text>\n`);
        }
      }
    } catch (err) {
      console.error(`Error processing data from ${currentUsername || clientAddr}: ${err.message}`);
      if (socket.writable) {
        socket.write('ERR An internal error occurred.\n');
      }
    }
  });

  socket.on('close', () => {
    console.log(`Connection closed: ${clientAddr}`);
    if (currentUsername != null) {
      users.delete(currentUsername);
      const message = `INFO ${currentUsername} disconnected\n`;
      console.log(`User ${currentUsername} disconnected.`);
      broadcastAll(message);
    }
  });

  socket.on('error', (err) => {
    console.error(`Socket error from ${currentUsername || clientAddr}: ${err.message}`);
  });
}

const server = net.createServer(handleSocket);

server.listen(PORT, '0.0.0.0', () => {
  console.log(`Chat server listening on port ${PORT}`);
});

server.on('error', (err) => {
  console.error(`Server error: ${err.message}`);
  if (err.code === 'EADDRINUSE') {
    console.error(`Port ${PORT} is busy. Is another server running?`);
    process.exit(1);
  }
});
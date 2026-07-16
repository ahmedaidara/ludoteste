// THIS REQUIRES NODE.JS
// Run: npm install express socket.io
const express = require('express');
const app = express();
const http = require('http').createServer(app);
const io = require('socket.io')(http);

app.use(express.static(__dirname));

io.on('connection', (socket) => {
    socket.on('move', (data) => {
        io.emit('move', data); // Broadcast to all
    });
});

http.listen(3000, () => console.log('Serveur sur http://localhost:3000'));

const socket = io(); // Connect to server
const pion = document.getElementById('pion');

// Send movement to server
document.getElementById('roll-dice').addEventListener('click', () => {
    const newPos = Math.floor(Math.random() * 200);
    socket.emit('move', { left: newPos, top: newPos });
});

// Receive movement from other player
socket.on('move', (data) => {
    pion.style.left = data.left + 'px';
    pion.style.top = data.top + 'px';
});

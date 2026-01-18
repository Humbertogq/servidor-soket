// index.js
const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');

const app = express();
app.use(cors()); // Permite conexiones desde cualquier lugar (Importante para desarrollo)

const server = http.createServer(app);

// Configuración del Socket con permisos CORS para tu Ionic
const io = new Server(server, {
    cors: {
        origin: "*", // En producción cambias esto por tu dominio real
        methods: ["GET", "POST"]
    }
});

io.on('connection', (socket) => {
    console.log('⚡ Un cliente se conectó:', socket.id);

    // Escuchar cuando el Admin envía texto
    socket.on('enviar-subtitulo', (data) => {
        console.log('Recibido:', data);

        // Reenviar a TODOS los conectados (Broadcast)
        io.emit('nuevo-subtitulo', data);
    });

    socket.on('disconnect', () => {
        console.log('❌ Cliente desconectado:', socket.id);
    });
});

server.listen(3000, () => {
    console.log('🚀 Servidor corriendo en http://localhost:3000');
});
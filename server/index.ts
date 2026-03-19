import http from 'http';
import { Server as IOServer } from 'socket.io';
import { env } from 'node:process';
import Game from './Game.ts'; // Import de la logique de jeu
import type { Direction } from '../common/types.ts';

const port = 8000;

const httpServer = http.createServer((_req, res) => {
    res.statusCode = 200;
    res.setHeader('Content-Type', 'text/plain');
    const portStr: string = env.PORT || "8000";
    res.end(`Serveur jeu en ligne sur le port ${portStr}`);
});

httpServer.listen(port, () => {
    console.log(`Server running at http://localhost:${port}/`);
});

const io = new IOServer(httpServer, { cors: { origin: true } });
const game = new Game();

io.on('connection', socket => {
    console.log(`Nouvelle connexion du client ${socket.id}`);

    socket.on('playerJoin', (username) => {
        console.log(`${username} a rejoint le jeu !`);
        game.newPlayer();
    });
    
    socket.on('disconnect', () => {
        console.log(`Déconnexion du client ${socket.id}`);
    });

    socket.on('directionUpdate', (direction) => {
        console.log("direction serveur :", direction);
    });

    
});

// Boucle de jeu côté serveur (Tick Rate : ~60 FPS)
setInterval(() => {

    updateTank();

}, 1000 / 60);

export default function updateTank(){
    if(game.tank)
        io.emit("tankUpdate", game.tank);
}
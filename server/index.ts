import http from 'http';
import { Server as IOServer } from 'socket.io';
import { env } from 'node:process';
import Game from './Game.ts';
import Rocket from '../common/Rocket.ts';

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
let gameStarted: boolean = false;

io.on('connection', socket => {
    console.log(`Nouvelle connexion du client ${socket.id}`);

    socket.on('playerJoin', (username) => {
        console.log(`${username} a rejoint le jeu !`);
        game.newPlayer();
        gameStarted = true;
    });

    socket.on('disconnect', () => {
        console.log(`Déconnexion du client ${socket.id}`);
    });

    socket.on('directionUpdate', (direction) => {
        game.updateDirection(direction);
    });


});


// Boucle de jeu côté serveur ~60 FPS
setInterval(() => {
    if (gameStarted) {
        game.update();
        if(game.tank && game.tank.durability <= 0){
            gameStarted = false;
        }
        io.emit("gameUpdate", game);
        updateTank();
        io.emit("enemiesUpdate", game.enemies);
        io.emit("rocketsUpdate", Rocket.Rockets);
    }

}, 1000 / 60);

export function updateTank(){
    if(game.tank)
        io.emit("tankUpdate", game.tank);
}

export function updateRocket(){
    io.emit("tankUpdate", Rocket.Rockets);
}

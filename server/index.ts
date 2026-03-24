import http from 'http';
import { Server as IOServer } from 'socket.io';
import { env } from 'node:process';
import Game from './Game.ts';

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

    socket.on('moveInfoUpdate', (moveInfo) => {
        game.updateMoveInfo(moveInfo);
    });


});




// Boucle de jeu côté serveur ~60 FPS
setInterval(() => {
    if (gameStarted) {
        game.update();
        if(game.tank && game.tank.durability <= 0){
            gameStarted = false;
            io.emit('score', game.score);
        }
        io.emit("gameUpdate", game);
    }

}, 1000 / 60);


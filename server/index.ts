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

io.on('connection', socket => {
    console.log(`Nouvelle connexion du client ${socket.id}`);

    socket.on('playerJoin', (username) => {
        console.log(`${username} a rejoint le jeu !`);
        game.newPlayer();
        updateBonus(); // envoyer les bonus déjà présents (si le server tournait déjà par exemple)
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
    
    game.update();
    if(game.updateBonus()) updateBonus(); // si nouveau bonus -> io.emit nouvelle liste de bonus
    updateTank();
    io.emit("enemiesUpdate", game.ennemies);
    
}, 1000 / 60);



function updateTank(){
    if(game.tank)
        io.emit("tankUpdate", game.tank);
}

function updateBonus(){
    io.emit("bonusUpdate", game.bonuses);
}




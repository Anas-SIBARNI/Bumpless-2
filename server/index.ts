import http from 'http';
import { Server as IOServer } from 'socket.io';
import { env } from 'node:process';
import Room from './Room.ts';
import Player from './src/Players.ts';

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
const activeRooms = new Map<string, Room>();

io.on('connection', socket => {
    console.log(`Nouvelle connexion du client ${socket.id}`);

    socket.on('joinRoom', (roomName: string, username: string) => {
        //  S'assurer que les données reçues ne sont pas vides
        if (!roomName || !username) {
            console.log(`Erreur : Tentative de connexion avec des données invalides par ${socket.id}`);
            return;
        }
        const oldRoom = socket.data.room;
        if (oldRoom && oldRoom !== roomName) {
            socket.leave(oldRoom); // On le sort de la room Socket.io

            const previousRoomInstance = activeRooms.get(oldRoom);
            if (previousRoomInstance) {
                previousRoomInstance.removePlayer(socket.id); // On supprime son tank
                if (previousRoomInstance.isEmpty()) {
                    activeRooms.delete(oldRoom); // On nettoie si la salle est vide
                }
            }
        }
        console.log(`${username} a rejoint la salle : ${roomName}`);

        socket.join(roomName);
        socket.data.room = roomName;

        if (!activeRooms.has(roomName)) {
            activeRooms.set(roomName, new Room(roomName, io));
            console.log(`Nouvelle salle instanciée : ${roomName}`);
        }

        const room = activeRooms.get(roomName);
        // on s'assure que la récupération de la salle a bien fonctionné
        if (room) {
            room.addPlayer(socket.id, username);
        }
    });

    socket.on('moveInfoUpdate', (moveInfo) => {
        const roomName = socket.data.room;

        // VÉRIFICATION
        if (!roomName) return;
        const room = activeRooms.get(roomName);
        if (room) {
            // VÉRIFICATION
            if (moveInfo) {
                room.handleInput(socket.id, moveInfo);
            }
        }
    });

    socket.on('getLeaderboard', () => {
        const leaderboard = Player.getLeaderboard();
        socket.emit('leaderboard', leaderboard);
    });

    socket.on('disconnect', () => {
        console.log(`Déconnexion du client ${socket.id}`);
        const roomName = socket.data.room;

        if (roomName) {
            const room = activeRooms.get(roomName);

            if (room) {
                room.removePlayer(socket.id);

                if (room.isEmpty()) {
                    activeRooms.delete(roomName);
                    console.log(`Salle fermée (vide) : ${roomName}`);
                }
            }
        }
    });
});

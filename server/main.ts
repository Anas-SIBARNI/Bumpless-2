import { keys } from '../common/variables.ts'
import http from 'http';
import process from 'node:process';
import { Server as IOServer } from 'socket.io';
import { env } from 'node:process';
const port = 8000;

const httpServer = http.createServer((_req, res) => {
 res.statusCode = 200;
 res.setHeader('Content-Type', 'text/plain');
 const port: string = env.PORT || "8000";
 res.end(`Hello ${process.argv[2]} \n env PORT ${port}`);
});

httpServer.listen(port, () => {
 console.log(`Server running at http://localhost:${port}/`);
});

const io = new IOServer(httpServer, { cors: { origin: true } });
io.on('connection', socket => {
	console.log(`Nouvelle connexion du client ${socket.id}`);
    socket.on("newMessageClientServer", (message) => {
        console.log(message);
        io.emit('newMessageServerClient', );
    });
});

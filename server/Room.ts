import { Server } from "socket.io";
import Game from "./Game.ts";
import type { MoveInfo } from "../common/types.ts";
import Player from "./src/Players.ts";

export default class Room {
    public id: string;
    private io: Server;
    private game: Game;
    private playerSockets: Set<string>;
    private loopInterval: NodeJS.Timeout | null = null;

    constructor(id: string, io: Server) {
        this.id = id;
        this.io = io;
        this.game = new Game();
        this.playerSockets = new Set();
    }

    public addPlayer(socketId: string, username: string): void {
        this.playerSockets.add(socketId);
        this.game.addPlayer(socketId, username);

        if (this.playerSockets.size === 1 && !this.loopInterval) {
            this.startGameLoop();
        }
    }

    public removePlayer(socketId: string): void {
        this.playerSockets.delete(socketId);
        this.game.removePlayer(socketId);

        if (this.playerSockets.size === 0) {
            this.stopGameLoop();
        }
    }

    public handleInput(socketId: string, direction: MoveInfo): void {
        if (this.playerSockets.has(socketId)) {
            this.game.updateDirection(socketId, direction);
        }
    }

    private startGameLoop(): void {
        this.loopInterval = setInterval(() => {
            this.tick();
        }, 1000 / 60);
    }

    public stopGameLoop(): void {
        if (this.loopInterval) {
            clearInterval(this.loopInterval);
            this.loopInterval = null;
        }
    }

    private tick(): void {
        this.game.update();

        // 2. On crée un objet "propre" contenant toutes les données nécessaires
        const gamePayload = {
            tanks: this.game.tanks,
            enemies: this.game.enemies,
            currentProjectiles: this.game.projectiles,
            bonuses: this.game.bonuses,
            gameTime: this.game.gameTime,
            nbVaincus: this.game.nbVaincus,
            isGameOver: this.game.isGameOver
        };
        for (const socketId of this.playerSockets) {
            const playerData = this.game.getPlayerData(socketId);
            this.io.to(socketId).emit("gameUpdate", {
                ...gamePayload,
                score: playerData ? Player.getScore(playerData) : 0,
                vaincus: playerData?.vaincus ?? 0,
                time: playerData ? playerData.time : 0
            });
        }

        if (this.game.isGameOver) {
            this.stopGameLoop();
        }
    }

    public isEmpty(): boolean {
        return this.playerSockets.size === 0;
    }
}
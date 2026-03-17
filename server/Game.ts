import Tank from "./Tank.ts";

export default class Game {
	players: Record<string, Tank>;
	startTime: number;

	constructor() {
		this.players = {};
		this.startTime = performance.now();
	}

	addPlayer(id: string) {
		// Fait apparaitre le joueur au centre par exemple
		this.players[id] = new Tank(500, 300);
	}

	removePlayer(id: string) {
		delete this.players[id];
	}

	updatePlayerDirection(id: string, vector: { x: number, y: number }) {
		if (this.players[id]) {
			this.players[id].setDirection(vector.x, vector.y);
			this.players[id].moveTank();
		}
	}

	update() {
		const state: Record<string, { x: number, y: number }> = {};

		for (const id in this.players) {
			this.players[id].moveTank();

			// On prépare les données à envoyer au client
			state[id] = {
				x: this.players[id].pos_x,
				y: this.players[id].pos_y
			};
		}

		return state;
	}
}
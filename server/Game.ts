import Tank from "../common/Tank.ts";

export default class Game {
	tank: Tank | null;
	startTime: number;
	
	constructor() {
		this.tank = null;
		this.startTime = performance.now();
	}
	
	
	newPlayer() {
		this.tank = new Tank(50, 50);
	}

	

	
}
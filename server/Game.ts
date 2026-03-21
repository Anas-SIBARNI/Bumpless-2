import Tank from "../common/Tank.ts";
import type { Direction } from "../common/types.ts";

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
	
	moveTank(direction: Direction) {
		if(this.tank)
			this.tank.moveTank(direction);
		else 
			console.log("déplacement impossible tank non instancié !");
	}
	
}
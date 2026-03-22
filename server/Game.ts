import Tank from "../common/Tank.ts";
import type { Direction } from "../common/types.ts";

export default class Game {
	tank: Tank | null;
	startTime: number;
	currentDirection: Direction;
	
	constructor() {
		this.tank = null;
		this.startTime = performance.now();
		this.currentDirection = {
			up: false,
			down: false,
			left: false,
			right: false
		};

		
	}
	
	newPlayer() {
		this.tank = new Tank(50, 50);
	}
	
	updateDirection(direction: Direction) {
		this.currentDirection = direction;
	}

	update() {
		if (this.tank) {
			this.moveTank(this.currentDirection);
		}
	}
	
	moveTank(direction: Direction) {
		if(this.tank)
			if(direction.mouseX == null) // si mode clavier
				this.tank.moveTankKeyboard(direction);
			else
				this.tank.moveTankMouse(direction);
		else 
			console.log("déplacement impossible tank non instancié !");
	}
	
}
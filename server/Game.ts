import Tank from "../common/Tank.ts";
import type { Direction } from "../common/types.ts";
import {BaseEnemy} from "../common/BaseEnemy.ts";
import {CANVAS_HEIGHT, CANVAS_WIDTH, SPAWN_RATE} from "../common/variables.ts";

export default class Game {
	tank: Tank | null;
	startTime: number;
	currentDirection: Direction;
	ennemies: Array<BaseEnemy>;
	lastTime: number;
	lastSpawnTime: number;
	enemyIdCounter: number;
	
	constructor() {
		this.tank = null;
		this.startTime = performance.now();
		this.currentDirection = {
			up: false,
			down: false,
			left: false,
			right: false
		};
		this.lastTime = this.startTime;
		this.lastSpawnTime = this.startTime;
		this.enemyIdCounter = 0;
		this.ennemies = [];
		
	}
	
	newPlayer() {
		this.tank = new Tank(50, 50);
	}
	
	updateDirection(direction: Direction) {
		this.currentDirection = direction;
	}

	update() {
		const currentTime = performance.now();
		const deltaTime = (currentTime - this.lastTime) / 1000;
		this.lastTime = currentTime ;
		if (this.tank) {
			this.moveTank(this.currentDirection);
		}
		if (currentTime - this.lastSpawnTime > SPAWN_RATE) {
			this.spawnEnemy();
			this.lastSpawnTime = currentTime;
		}

		for (const enemy of this.ennemies) {
			enemy.update(deltaTime);
		}

		this.ennemies = this.ennemies.filter(enemy => {
			const isOutOfBounds = enemy.y > CANVAS_HEIGHT + 100;
			return !enemy.isDead && !isOutOfBounds;
		});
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

	spawnEnemy() {
		this.enemyIdCounter++;
		const id = `enemy_${this.enemyIdCounter}`;
		const randomY = Math.random() * CANVAS_HEIGHT;
		const startX = CANVAS_WIDTH -50;
		const enemy = new BaseEnemy(id, startX, randomY);
		enemy.vx = -100;
		this.ennemies.push(enemy);
	}
	
}
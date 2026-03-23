import Tank from "../common/Tank.ts";
import type { Direction } from "../common/types.ts";
import {BaseEnemy} from "../common/BaseEnemy.ts";
import { BONUS_SIZE, CANVAS_HEIGHT, CANVAS_WIDTH, SPAWN_RATE } from "../common/variables.ts";
import SpeedBonus from "./bonus/SpeedBonus.ts";
import type Bonus from "../common/Bonus.ts";

const TAUX_BONUS = 0.01;
const NB_MAX_BONUSES = 5; // nb max de bonus en simultané

export default class Game {
	tank: Tank | null;
	startTime: number;
	currentDirection: Direction;
	ennemies: Array<BaseEnemy>;
	lastTime: number;
	lastSpawnTime: number;
	enemyIdCounter: number;
	bonuses: Bonus[];
	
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

		this.bonuses = [];
		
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
		this.checkCollisions();
		this.ennemies = this.ennemies.filter(enemy => {
			const isOutOfBounds = enemy.x < -100;
			return !enemy.isDead && !isOutOfBounds;
		});
	}

	updateBonus(): boolean {
		return this.newBonus()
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

	checkCollisions() {
		if (!this.tank) return;

		const tankHitbox = {
			minX: this.tank.pos_x,
			maxX: this.tank.pos_x + this.tank.width,
			minY: this.tank.pos_y,
			maxY: this.tank.pos_y + this.tank.height
		};
		for (const enemy of this.ennemies) {
			if (enemy.isDead) continue;

			const enemyHitbox = enemy.getHitbox();
			const isColliding = (
				tankHitbox.minX < enemyHitbox.maxX &&
				tankHitbox.maxX > enemyHitbox.minX &&
				tankHitbox.minY < enemyHitbox.maxY &&
				tankHitbox.maxY > enemyHitbox.minY
			);

			if (isColliding) {
				enemy.die();
				this.tank.takeDamage(enemy.contactDamage);
				console.log(`le joueur a ${this.tank.durability} pv` );

					// Optionnel : Gérer la mort du joueur s'il n'a plus de vies
					// if (this.tank.lives <= 0) { this.tank = null; /* ou game over */ }

			}
		}
	}
	newBonus() : boolean{
		// return true si nouveau bonus 

		if(this.bonuses.length < NB_MAX_BONUSES){
	
			if(Math.random() < TAUX_BONUS) {
				const x = Math.random() * (CANVAS_WIDTH - BONUS_SIZE);
				const y = Math.random() * (CANVAS_HEIGHT - BONUS_SIZE);
	
				const newBonus = new SpeedBonus(x, y); /// pour l'instant que bonus de speed
	
				this.bonuses.push(newBonus);
				return true;
			}

		}

		return false;
    }
	
}
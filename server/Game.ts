import { BaseEnemy } from "../common/BaseEnemy.ts";
import type Bonus from "../common/Bonus.ts";
import Rocket from "../common/Rocket.ts";
import Tank from "../common/Tank.ts";
import { isColliding } from "../common/collision.ts";
import type { Direction, Hitbox } from "../common/types.ts";
import { BONUS_SIZE, CANVAS_HEIGHT, CANVAS_WIDTH, SPAWN_RATE } from "../common/variables.ts";
import SpeedBonus from "./bonus/SpeedBonus.ts";

const TAUX_BONUS = 0.01;
const NB_MAX_BONUSES = 5; // nb max de bonus en simultané

export default class Game {
	tank: Tank | null;
	startTime: number;
	currentDirection: Direction;
	enemies: BaseEnemy[];
	bonuses: Array<Bonus>;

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
			right: false,
			shoot: false
		};
		this.lastTime = this.startTime;
		this.lastSpawnTime = this.startTime;
		this.enemyIdCounter = 0;
		this.enemies = [];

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

		for (const enemy of this.enemies) {
			enemy.update(deltaTime, this.tank!);
		}
		this.checkCollisions();

		this.enemies = this.enemies.filter(enemy => {
			const isOutOfBounds = enemy.position[0] < -100;
			return !enemy.isBroken && !isOutOfBounds;
		});

		this.newBonus();
		Rocket.ROCKETS.forEach(rocket => rocket.move());
	}

	
	moveTank(direction: Direction) {
		if(this.tank){
			// si mode clavier
			if(direction.mouseX == null){this.tank.moveTankKeyboard(direction);}
			else {this.tank.moveTankMouse(direction);}
			if(direction.shoot){new Rocket(this.tank!);}
		}else{
			console.log("déplacement impossible tank non instancié !");
		}
	}

	spawnEnemy() {
		this.enemyIdCounter++;
		const id = `enemy_${this.enemyIdCounter}`;
		const randomY = Math.random() * CANVAS_HEIGHT;
		const startX = CANVAS_WIDTH -50;
		const enemy = new BaseEnemy(id, startX, randomY);
		enemy.vector[0] = -100;
		this.enemies.push(enemy);
	}

	checkCollisions() {
		if (!this.tank) return;

		const tankHitbox : Hitbox = {
			minX: this.tank.position[0],
			maxX: this.tank.position[0] + this.tank.width,
			minY: this.tank.position[1],
			maxY: this.tank.position[1] + this.tank.height
		};

		this.checkCollisionsEnemies(tankHitbox);
		this.checkCollisionsBonus(tankHitbox);
		this.checkCollisionsRocket();
		
	}

	checkCollisionsEnemies(tankHitbox: Hitbox): void {
		if (!this.tank) return;
		for (const enemy of this.enemies.filter(e => !e.isBroken)) {
			if (isColliding(tankHitbox, enemy.getHitbox())) {
				enemy.break();
				this.tank.takeDamage(enemy.contactDamage);
			}
		}
	}

	checkCollisionsBonus(tankHitbox: Hitbox): void {
		if (!this.tank) return;
		for (const bonus of this.bonuses) {
			if (isColliding(tankHitbox, bonus.getHitbox())) {
				bonus.applyEffect(this.tank);
				this.bonuses = this.bonuses.filter(b => b !== bonus);
			}
		}
	}

	checkCollisionsRocket(): void {
		for (const rocket of Rocket.ROCKETS) {
			for (const enemy of this.enemies.filter(e => !e.isBroken)) {
				if (isColliding(rocket.getHitbox(), enemy.getHitbox())) {
					enemy.break();
					Rocket.ROCKETS = Rocket.ROCKETS.filter(r => r !== rocket);
				}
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
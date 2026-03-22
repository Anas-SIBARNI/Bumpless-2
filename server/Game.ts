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
		this.checkCollisions();
		this.ennemies = this.ennemies.filter(enemy => {
			const isOutOfBounds = enemy.x < -100;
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

	checkCollisions() {
		if (!this.tank) return;

		// 1. On définit la hitbox du tank
		// (en supposant que pos_x et pos_y représentent le coin en haut à gauche)
		const tankHitbox = {
			minX: this.tank.pos_x,
			maxX: this.tank.pos_x + this.tank.width,
			minY: this.tank.pos_y,
			maxY: this.tank.pos_y + this.tank.height
		};

		// 2. On boucle sur tous les ennemis pour vérifier s'ils touchent le tank
		for (const enemy of this.ennemies) {
			if (enemy.isDead) continue; // On ignore les ennemis déjà morts

			const enemyHitbox = enemy.getHitbox();

			// 3. Condition de collision AABB
			const isColliding = (
				tankHitbox.minX < enemyHitbox.maxX &&
				tankHitbox.maxX > enemyHitbox.minX &&
				tankHitbox.minY < enemyHitbox.maxY &&
				tankHitbox.maxY > enemyHitbox.minY
			);

			if (isColliding) {
				// L'ennemi meurt
				enemy.die();

				// Le joueur perd une vie (à adapter selon votre classe Tank)
				this.tank.takeDamage(enemy.contactDamage);

					// Optionnel : Gérer la mort du joueur s'il n'a plus de vies
					// if (this.tank.lives <= 0) { this.tank = null; /* ou game over */ }

			}
		}
	}
	
}
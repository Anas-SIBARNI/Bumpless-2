import Tank from "../common/Tank.ts";
import type { MoveInfo, Hitbox } from "../common/types.ts";
import { BaseEnemy } from "../common/BaseEnemy.ts";
import { BONUS_SIZE, CANVAS_HEIGHT, CANVAS_WIDTH, SPAWN_RATE } from "../common/variables.ts";
import SpeedBonus from "./bonus/SpeedBonus.ts";
import type Bonus from "../common/Bonus.ts";

const TAUX_BONUS = 0.01;
const NB_MAX_BONUSES = 5; // nb max de bonus en simultané

export default class Game {
	tank: Tank | null;
	startTime: number;
	currentMoveInfo: MoveInfo;
	enemies: BaseEnemy[];
	bonuses: Array<Bonus>;

	lastTime: number;
	lastSpawnTime: number;
	enemyIdCounter: number;

	constructor() {
		this.tank = null;
		this.startTime = performance.now();
		this.currentMoveInfo = {
			rotateRight: false,
			rotateLeft: false,
			moveForward: false,
			moveBack: false,

			mouseX: undefined,
			mouseY: undefined
		};
		this.lastTime = this.startTime;
		this.lastSpawnTime = this.startTime;
		this.enemyIdCounter = 0;
		this.enemies = [];

		this.bonuses = [];

	}

	newPlayer() {
		this.tank = new Tank(150, 150);
	}

	updateMoveInfo(moveInfo: MoveInfo) {
		this.currentMoveInfo = moveInfo;
	}

	update() {
		const currentTime = performance.now();
		const deltaTime = (currentTime - this.lastTime) / 1000;
		this.lastTime = currentTime;

		if (this.tank) {
			this.moveTank(this.currentMoveInfo);
		}
		if (currentTime - this.lastSpawnTime > SPAWN_RATE) {
			this.spawnEnemy();
			this.lastSpawnTime = currentTime;
		}

		for (const enemy of this.enemies) {
			enemy.update(deltaTime);
		}
		this.checkCollisions();

		this.enemies = this.enemies.filter(enemy => {
			const isOutOfBounds = enemy.x < -100;
			return !enemy.isBroken && !isOutOfBounds;
		});

		this.newBonus();
	}


	moveTank(moveInfo: MoveInfo) {
		if (this.tank)
			if (moveInfo.mouseX == null) // si mode clavier
				this.tank.moveTankKeyboard(moveInfo);
			else
				this.tank.moveTankMouse(moveInfo);
		else
			console.log("déplacement impossible tank non instancié !");
	}

	spawnEnemy() {
		this.enemyIdCounter++;
		const id = `enemy_${this.enemyIdCounter}`;
		const randomY = Math.random() * CANVAS_HEIGHT;
		const startX = CANVAS_WIDTH - 50;
		const enemy = new BaseEnemy(id, startX, randomY);
		enemy.vx = -100;
		this.enemies.push(enemy);
	}

	checkCollisions() {
		if (!this.tank) return;

		const tankHitbox: Hitbox = {
			minX: this.tank.pos_x,
			maxX: this.tank.pos_x + this.tank.width,
			minY: this.tank.pos_y,
			maxY: this.tank.pos_y + this.tank.height
		};

		this.checkCollisionsEnemies(tankHitbox);
		this.checkCollisionsBonus(tankHitbox);

	}

	checkCollisionsEnemies(tankHitbox: Hitbox) {
		if (!this.tank) return;
		for (const enemy of this.enemies) {
			if (enemy.isBroken) continue;

			const enemyHitbox = enemy.getHitbox();
			const isColliding = (
				tankHitbox.minX < enemyHitbox.maxX &&
				tankHitbox.maxX > enemyHitbox.minX &&
				tankHitbox.minY < enemyHitbox.maxY &&
				tankHitbox.maxY > enemyHitbox.minY
			);

			if (isColliding) {
				enemy.break();
				this.tank.takeDamage(enemy.contactDamage);
				console.log(`le tank a ${this.tank.durability} durabilité`);
			}
		}
	}

	checkCollisionsBonus(tankHitbox: Hitbox) {
		if (!this.tank) return;

		for (const bonus of this.bonuses) {

			const bonusHitbox = bonus.getHitbox();
			const isColliding = (
				tankHitbox.minX < bonusHitbox.maxX &&
				tankHitbox.maxX > bonusHitbox.minX &&
				tankHitbox.minY < bonusHitbox.maxY &&
				tankHitbox.maxY > bonusHitbox.minY
			);

			if (isColliding) {
				bonus.applyEffect(this.tank);
				this.bonuses = this.bonuses.filter(bonusItem => bonusItem !== bonus); // retirer le bonus de la liste des  bonuses
				console.log(`le tank a touché un BONUS !`);
			}
		}
	}

	newBonus(): boolean {
		// return true si nouveau bonus 

		if (this.bonuses.length < NB_MAX_BONUSES) {

			if (Math.random() < TAUX_BONUS) {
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
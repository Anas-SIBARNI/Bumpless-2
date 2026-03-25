import { BaseEnemy } from "../common/BaseEnemy.ts";
import type Bonus from "../common/Bonus.ts";
import Rocket from "../common/Rocket.ts";
import Tank from "../common/Tank.ts";
import type { MoveInfo, Hitbox } from "../common/types.ts";
import { isColliding } from "../common/collision.ts";
import { BONUS_SIZE, CANVAS_HEIGHT, CANVAS_WIDTH, SPAWN_RATE } from "../common/variables.ts";
import SpeedBonus from "./bonus/SpeedBonus.ts";
import DurabilityBonus from "./bonus/DurabilityBonus.ts";

const TAUX_BONUS = 0.01;
const NB_MAX_BONUSES = 5; // nb max de bonus en simultané

const ROCKET_GUIDE_FACTOR = 0.05;

const AVAILABLE_BONUS_CLASSES = [
	SpeedBonus,
	DurabilityBonus
];

export default class Game {
	tank: Tank | null;
	startTime: number;
	currentMoveInfo: MoveInfo;
	enemies: BaseEnemy[];
	bonuses: Array<Bonus>;
	currentRockets: Array<Rocket>;

	lastTime: number;
	lastSpawnTime: number;
	enemyIdCounter: number;
	gameTime:number;
	score: number;
	nbVaincus:number;
	constructor() {
		this.tank = null;
		this.startTime = performance.now();
		this.currentMoveInfo = {
			rotateRight: false,
			rotateLeft: false,
			moveForward: false,
			moveBack: false,

			shoot: false,

			mouseX: undefined,
			mouseY: undefined
		};
		this.lastTime = this.startTime;
		this.lastSpawnTime = this.startTime;
		this.enemyIdCounter = 0;
		this.enemies = [];

		this.bonuses = [];
		this.currentRockets = Rocket.ROCKETS;
		this.gameTime = 0;
		this.score = 0;
		this.nbVaincus=0;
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
		this.gameTime = Math.round((currentTime - this.startTime)/1000);
		for (const enemy of this.enemies) {
			enemy.update(deltaTime);
			enemy.setTarget(this.tank!);
		}
		this.checkCollisions();

		this.enemies = this.enemies.filter(enemy => {
			const isOutOfBounds = enemy.position[0] < -100;
			return !enemy.isBroken && !isOutOfBounds;
		});

		this.newBonus();

		if (this.enemies.length > 0) {
			Rocket.ROCKETS.forEach((rocket, i) => {
				const targetIndex = Math.min(i, this.enemies.length - 1);
				const vec = Rocket.computeVec(this.enemies[targetIndex].position, rocket.position);
				rocket.getVectorDynamic(vec, ROCKET_GUIDE_FACTOR);
				rocket.targetPosition = this.enemies[targetIndex].position;
			});
		}

		Rocket.ROCKETS.forEach(rocket => rocket.move());
		this.currentRockets = Rocket.ROCKETS;
		this.score = this.gameTime * this.nbVaincus;
	}


	moveTank(direction: MoveInfo) {
		if (this.tank) {
			// si mode clavier
			if (direction.mouseX == null) { this.tank.moveTankKeyboard(direction); }
			else { this.tank.moveTankMouse(direction); }
			if (direction.shoot) { new Rocket(this.tank!); }
		} else {
			console.log("déplacement impossible tank non instancié !");
		}
	}

	spawnEnemy() {
		this.enemyIdCounter++;
		const id = `enemy_${this.enemyIdCounter}`;
		const randomY = Math.random() * CANVAS_HEIGHT;
		const startX = CANVAS_WIDTH - 50;
		const enemy = new BaseEnemy(id, startX, randomY);
		enemy.vector[0] = -100;
		this.enemies.push(enemy);
	}

	checkCollisions() {
		if (!this.tank) return;

		const tankHitbox: Hitbox = {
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

	checkCollisionsBonus(tankHitbox: Hitbox) {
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
					this.nbVaincus++;
					Rocket.ROCKETS = Rocket.ROCKETS.filter(r => r !== rocket);
				}
			}
		}
	}

	newBonus(): boolean {
		// return true si nouveau bonus 

		if (this.bonuses.length < NB_MAX_BONUSES) {

			if (Math.random() < TAUX_BONUS) {
				const x = Math.random() * (CANVAS_WIDTH - BONUS_SIZE);
				const y = Math.random() * (CANVAS_HEIGHT - BONUS_SIZE);

				// Sélection aléatoire d'un bonus (parmi les différents type de bonus)
				const RandomBonusClass = AVAILABLE_BONUS_CLASSES[Math.floor(Math.random() * AVAILABLE_BONUS_CLASSES.length)];
				const newBonus = new RandomBonusClass(x, y);

				this.bonuses.push(newBonus);
				return true;
			}
		}
		return false;
	}

}

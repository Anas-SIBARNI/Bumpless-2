import { BaseEnemy } from "../common/BaseEnemy.ts";
import type Bonus from "../common/Bonus.ts";
import Rocket, { DELAY_ROCKET, DURATION_ROCKET, MAX_NUMBER_ROCKETS } from "../common/Rocket.ts";
import Tank from "../common/Tank.ts";
import type { MoveInfo, Hitbox } from "../common/types.ts";
import { isColliding } from "../common/collision.ts";
import { BONUS_SIZE, CANVAS_HEIGHT, CANVAS_WIDTH, SPAWN_RATE } from "../common/variables.ts";
import SpeedBonus from "./bonus/SpeedBonus.ts";
import DurabilityBonus from "./bonus/DurabilityBonus.ts";
import { EnemyMove } from "../common/EnemyMove.ts";
import { DEGATS_ROCKETS_ENNEMIE, DELAI_TIR_ENNEMIE, EnemyShoots } from "../common/EnemyShoots.ts";

const TAUX_BONUS = 0.01;
const NB_MAX_BONUSES = 5; // nb max de bonus en simultané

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
	rockets: Array<Rocket>;

	lastTime: number;
	lastSpawnTime: number;
	enemyIdCounter: number;

	started : boolean;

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
		this.rockets = [];

		this.started = false;

	}

	updateMoveInfo(moveInfo: MoveInfo) {
		this.currentMoveInfo = moveInfo;
	}

	update() {
		// TIMER
		const currentTime = performance.now();
		const deltaTime = (currentTime - this.lastTime) / 1000;
		this.lastTime = currentTime;

		// DÉPLACEMENT TANK
		if (this.tank) {
			this.moveTank(this.currentMoveInfo);
		}

		// GESTION DES TANKS ENNEMIES
		if (currentTime - this.lastSpawnTime > SPAWN_RATE) {
			this.manageNewEnemy();
			this.lastSpawnTime = currentTime;
		}

		for (const enemy of this.enemies) enemy.update(deltaTime, this.tank!);

		this.enemies = this.enemies.filter(enemy => {
			const isOutOfBounds = enemy.position[0] < -100;
			return !enemy.isBroken && !isOutOfBounds;
		});

		// BONUS
		this.manageNewBonus();

		// ROCKETS
		this.manageRockets();

		// COLLISIONS
		this.checkCollisions();

		// Fin de partie
		if(this.tank){
			if(this.tank.durability <= 0){
				this.started = false;
            	this.end();
			}
		}

	}


	moveTank(direction: MoveInfo) {
		if (this.tank) {
			// si mode clavier
			if (direction.mouseX == null) { this.tank.moveTankKeyboard(direction); }
			else { this.tank.moveTankMouse(direction); }
		} else {
			console.log("déplacement impossible tank non instancié !");
		}
	}



	checkCollisions() {
		if (!this.tank) return;

		this.checkCollisionsEnemies();
		this.checkCollisionsBonus();
		this.checkCollisionsRocket();

	}

	checkCollisionsEnemies(): void {
		if (!this.tank) return;
		for (const enemy of this.enemies.filter(e => !e.isBroken)) {
			if (isColliding(this.tank.getHitbox(), enemy.getHitbox())) {
				enemy.break();
				this.tank.takeDamage(enemy.contactDamage);
			}
		}
	}

	checkCollisionsBonus() {
		if (!this.tank) return;

		for (const bonus of this.bonuses) {
			if (isColliding(this.tank.getHitbox(), bonus.getHitbox())) {
				bonus.applyEffect(this.tank);
				this.bonuses = this.bonuses.filter(b => b !== bonus);
			}
		}
	}

	checkCollisionsRocket(): void {
		for (const rocket of this.rockets) {
			if(rocket.sender instanceof Tank){
				for (const enemy of this.enemies.filter(e => !e.isBroken)) {
					if (isColliding(rocket.getHitbox(), enemy.getHitbox())) {
						enemy.break();
						this.rockets = this.rockets.filter(rocketFilter => rocketFilter !== rocket);
					}
				}
			} else { //sender tank ennemie
				if(this.tank)
					if(isColliding(this.tank.getHitbox(), rocket.getHitbox())){
						this.tank.takeDamage(DEGATS_ROCKETS_ENNEMIE);
						this.rockets = this.rockets.filter(rocketFilter => rocketFilter !== rocket);
					}
			}
		}
	}

	manageNewPlayer() {
		this.tank = new Tank(150, 150);
	}

	manageNewBonus(): boolean {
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

	manageNewEnemy() {
		this.enemyIdCounter++;
		const id = `enemy_${this.enemyIdCounter}`;
		const randomY = Math.random() * CANVAS_HEIGHT;
		const startX = CANVAS_WIDTH - 50;

		// choisir un type de tank ennemie (50%/50% enemy qui bouge/tir)
		const enemy : BaseEnemy = Math.random() >= 0.5 ? new EnemyMove(id, startX, randomY) : new EnemyShoots(id, startX, randomY);
		enemy.vector[0] = -100;
		this.enemies.push(enemy);
	}

	manageRockets() {
		// supprimer les rockets qui ont dépassé leur temps
		this.rockets = this.rockets.filter(rocket => Date.now() - rocket.spawnTime < DURATION_ROCKET);

		// ne pas dépasser MAX_NUMBER_ROCKETS rockets dans le jeu en simultané
		if (this.rockets.length > MAX_NUMBER_ROCKETS) this.rockets.shift();
	
		// déplacement de toutes les rockets
		this.rockets.forEach(rocket => rocket.move());

		// gérer tir joueur
		if (this.currentMoveInfo.shoot){
			if (this.rockets.filter(rocket => rocket.sender === this.tank && Date.now() - rocket.spawnTime < DELAY_ROCKET).length === 0) { // ne pas tirer trop vite respecter DELAY_ROCKET
				this.rockets.push(new Rocket(this.tank!));
			}
		};

		// gérer tir tank ennemies
		for(const enemy of this.enemies) {
			if(enemy instanceof EnemyShoots){
				const now = performance.now();
				if(now - enemy.lastShootTime >= DELAI_TIR_ENNEMIE){
					this.rockets.push(new Rocket(enemy));
					enemy.lastShootTime = now;
				}
			}
		}
	}

	end() {
		this.tank = null;
		this.enemies = [];
		this.bonuses = [];
		this.rockets = [];
	}

}

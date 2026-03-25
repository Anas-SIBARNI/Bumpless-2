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
	// MODIFICATION : Remplacement du tank unique par une Map de tanks
	tanks: Map<string, Tank>;
	// AJOUT : Map pour stocker les inputs de chaque joueur séparément
	playerMoveInfos: Map<string, MoveInfo>;
	// AJOUT : Variable pour dire à la Room si la partie est finie
	isGameOver: boolean = false;

	startTime: number;
	// MODIFICATION : Renommé 'enemies' en 'ennemies' pour matcher l'appel de Room.ts
	ennemies: BaseEnemy[];
	bonuses: Array<Bonus>;
	currentRockets: Array<Rocket>;
	currentMoveInfo: MoveInfo;
	lastTime: number;
	lastSpawnTime: number;
	enemyIdCounter: number;
	gameTime:number;
	score: number;
	nbVaincus:number;
	constructor() {
		// MODIFICATION : Initialisation des Maps multi-joueurs
		this.tanks = new Map();
		this.playerMoveInfos = new Map();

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
		this.ennemies = [];

		this.bonuses = [];
		this.currentRockets = [];
		this.gameTime = 0;
		this.score = 0;
		this.nbVaincus=0;
	}

	// AJOUT : Remplace l'ancien newPlayer(). Gère l'ajout via l'ID de Socket.
	addPlayer(id: string) {
		this.tanks.set(id, new Tank(150, 150));
		// On initialise ses touches à "false" par défaut
		this.playerMoveInfos.set(id, {
			rotateRight: false, rotateLeft: false, moveForward: false,
			moveBack: false, shoot: false, mouseX: undefined, mouseY: undefined
		});
	}

	// AJOUT : Gère la déconnexion d'un joueur
	removePlayer(id: string) {
		this.tanks.delete(id);
		this.playerMoveInfos.delete(id);

		// S'il n'y a plus de tanks en vie ou connectés, la partie s'arrête
		if (this.tanks.size === 0) {
			this.isGameOver = true;
		}
	}

	// MODIFICATION : Prend désormais l'ID du joueur dont on met à jour les inputs
	updateDirection(id: string, moveInfo: MoveInfo) {
		if (this.playerMoveInfos.has(id)) {
			this.playerMoveInfos.set(id, moveInfo);
		}
	}

	update() {
		// AJOUT : Bloque l'update si le jeu est fini
		if (this.isGameOver) return;

		const currentTime = performance.now();
		const deltaTime = (currentTime - this.lastTime) / 1000;
		this.lastTime = currentTime;

		//  On boucle sur tous les tanks pour les faire bouger
		for (const [id, tank] of this.tanks.entries()) {
			const moveInfo = this.playerMoveInfos.get(id);
			if (moveInfo) {
				this.moveTank(tank, moveInfo);
			}
		}
		if (currentTime - this.lastSpawnTime > SPAWN_RATE) {
			this.spawnEnemy();
			this.lastSpawnTime = currentTime;
		}
		this.gameTime = Math.round((currentTime - this.startTime)/1000);
		// 1. On transforme les valeurs de la Map en tableau UNE SEULE FOIS avant la boucle
		const availableTanks = Array.from(this.tanks.values());

		for (const enemy of this.ennemies) {
			enemy.update(deltaTime);

            // On s'assure qu'il y a au moins un joueur
			if (availableTanks.length > 0) {
				// 1. On prend le premier tank par défaut
				let closestTank = availableTanks[0];

				// On calcule sa distance
				let dx = closestTank.position[0] - enemy.position[0];
				let dy = closestTank.position[1] - enemy.position[1];
				let minDistanceSquared = dx * dx + dy * dy;

				// 2. On boucle sur le RESTE des tanks (en commençant à l'index 1)
				for (let i = 1; i < availableTanks.length; i++) {
					const tank = availableTanks[i];
					const currentDx = tank.position[0] - enemy.position[0];
					const currentDy = tank.position[1] - enemy.position[1];
					const distanceSquared = currentDx * currentDx + currentDy * currentDy;

					// Si on trouve plus proche, on met à jour
					if (distanceSquared < minDistanceSquared) {
						minDistanceSquared = distanceSquared;
						closestTank = tank;
					}
				}

				// On assigne la cible finale
				enemy.setTarget(closestTank);
			}
		}
		this.checkCollisions();

		// MODIFICATION : Renommé enemies en ennemies
		this.ennemies = this.ennemies.filter(enemy => {
			const isOutOfBounds = enemy.position[0] < -100;
			return !enemy.isBroken && !isOutOfBounds;
		});

		this.newBonus();

		if (this.ennemies.length > 0) {
			Rocket.ROCKETS.forEach((rocket, i) => {
				const targetIndex = Math.min(i, this.ennemies.length - 1);
				const vec = Rocket.computeVec(this.ennemies[targetIndex].position, rocket.position);
				rocket.getVectorDynamic(vec, ROCKET_GUIDE_FACTOR);
				rocket.targetPosition = this.ennemies[targetIndex].position;
			});
		}

		Rocket.ROCKETS.forEach(rocket => rocket.move());
		this.currentRockets = Rocket.ROCKETS;
		this.score = this.gameTime * this.nbVaincus;
	}

	// MODIFICATION : Reçoit explicitement le "tank" à faire bouger en paramètre
	moveTank(tank: Tank, direction: MoveInfo) {
		if (direction.mouseX == null) { tank.moveTankKeyboard(direction); }
		else { tank.moveTankMouse(direction); }
		if (direction.shoot) { new Rocket(tank); }
	}

	spawnEnemy() {
		this.enemyIdCounter++;
		const id = `enemy_${this.enemyIdCounter}`;
		const randomY = Math.random() * CANVAS_HEIGHT;
		const startX = CANVAS_WIDTH - 50;
		const enemy = new BaseEnemy(id, startX, randomY);
		enemy.vector[0] = -100;
		this.ennemies.push(enemy); // MODIFICATION : renommé
	}

	checkCollisions() {
		for (const [id, tank] of this.tanks.entries()) {
			const tankHitbox: Hitbox = {
				minX: tank.position[0],
				maxX: tank.position[0] + tank.width,
				minY: tank.position[1],
				maxY: tank.position[1] + tank.height
			};


			this.checkCollisionsEnemies(id, tankHitbox);

			// on ne vérifie les bonus QUE si le tank est toujours en vie
			if (this.tanks.has(id)) {
				this.checkCollisionsBonus(tank, tankHitbox);
			}
		}

		this.checkCollisionsRocket();
    }
	checkCollisionsEnemies(tankId: string, tankHitbox: Hitbox): void {
		// 1. On récupère le tank à jour depuis la Map
		const tank = this.tanks.get(tankId);

		// S'il n'existe pas (ou plus), on arrête tout de suite
		if (!tank) return;

		for (const enemy of this.ennemies.filter(e => !e.isBroken)) {
			if (isColliding(tankHitbox, enemy.getHitbox())) {
				enemy.break();
				tank.takeDamage(enemy.contactDamage);

				if (tank.durability <= 0) {
					this.removePlayer(tankId);

					// 2. TRÈS IMPORTANT : On sort de la boucle des ennemis !
					// Le tank est détruit, il ne peut plus subir d'autres collisions cette frame-ci.
					break;
				}
			}
		}
	}


	// MODIFICATION : Reçoit le tank concerné en paramètre
	checkCollisionsBonus(tank: Tank, tankHitbox: Hitbox) {
		for (const bonus of this.bonuses) {
			if (isColliding(tankHitbox, bonus.getHitbox())) {
				bonus.applyEffect(tank); // Applique le bonus au bon joueur !
				this.bonuses = this.bonuses.filter(b => b !== bonus);
			}
		}
	}

	checkCollisionsRocket(): void {
		for (const rocket of Rocket.ROCKETS) {
			for (const enemy of this.ennemies.filter(e => !e.isBroken)) {
				if (isColliding(rocket.getHitbox(), enemy.getHitbox())) {
					enemy.break();
					this.nbVaincus++;
					Rocket.ROCKETS = Rocket.ROCKETS.filter(r => r !== rocket);
				}
			}
		}
	}

	newBonus(): boolean {
		if (this.bonuses.length < NB_MAX_BONUSES) {
			if (Math.random() < TAUX_BONUS) {
				const x = Math.random() * (CANVAS_WIDTH - BONUS_SIZE);
				const y = Math.random() * (CANVAS_HEIGHT - BONUS_SIZE);

				const RandomBonusClass = AVAILABLE_BONUS_CLASSES[Math.floor(Math.random() * AVAILABLE_BONUS_CLASSES.length)];
				const newBonus = new RandomBonusClass(x, y);

				this.bonuses.push(newBonus);
				return true;
			}
		}
		return false;
	}

}
import { BaseEnemy, SPAWN_RATE } from "./src/Enemy/BaseEnemy.ts";
import type Bonus from "./src/Bonus/Bonus.ts";
import Rocket from "./src/Projectile/Rocket.ts";
import type { MoveInfo, Hitbox } from "../common/types.ts";
import { CANVAS_HEIGHT, CANVAS_WIDTH } from "../common/variables.ts";
import SpeedBonus from "./src/Bonus/SpeedBonus.ts";
import DurabilityBonus from "./src/Bonus/DurabilityBonus.ts";
import { DEGATS_ROCKETS_ENNEMIE, DELAI_TIR_ENNEMIE, EnemyShoots } from "./src/Enemy/EnemyShoots.ts";
import { DEFAULT_BONUS_SIZE } from "./src/Bonus/Bonus.ts";
import TankPlayer from "./src/Tank/TankPlayer.ts";
import {type EnemyDifficultyType, EnemyFactory} from "./src/Enemy/EnemyFactory.ts";
import VisualEntityTools from "./src/VisualEntityTools.ts";
import type Tank from "./src/Tank/Tank.ts";

const TAUX_BONUS = 0.01;
const NB_MAX_BONUSES = 5; // nb max de bonus en simultané
const MAX_NUMBER_ROCKETS = 500;

const AVAILABLE_BONUS_CLASSES = [
	SpeedBonus,
	DurabilityBonus
];

export default class Game {
	tanks: Map<string, TankPlayer>;
	playerMoveInfos: Map<string, MoveInfo>;
	isGameOver: boolean = false;

	startTime: number;
	enemies: BaseEnemy[];
	bonuses: Array<Bonus>;

	lastTime: number;
	lastSpawnTime: number;
	enemyIdCounter: number;
	gameTime:number;
	score: number;
	nbVaincus:number;
	rockets: Array<Rocket>;



	constructor() {
		this.tanks = new Map();
		this.playerMoveInfos = new Map();

		this.startTime = performance.now();
		
		this.lastTime = this.startTime;
		this.lastSpawnTime = this.startTime;
		this.enemyIdCounter = 0;

		this.enemies = [];
		this.bonuses = [];
		this.rockets = [];

		this.gameTime = 0;
		this.score = 0;
		this.nbVaincus = 0;

	}

	addPlayer(id: string) {
		this.tanks.set(id, new TankPlayer(150, 150));
		// On initialise ses touches à "false" par défaut
		this.playerMoveInfos.set(id, {
			rotateRight: false, rotateLeft: false, moveForward: false,
			moveBack: false, shoot: false, mouseX: undefined, mouseY: undefined
		});
		this.rockets = [];
	}

	// AJOUT : Gère la déconnexion d'un joueur
	removePlayer(id: string) {
		this.tanks.delete(id);
		this.playerMoveInfos.delete(id);

		// S'il n'y a plus de tanks avec de la durabilité ou connectés, la partie s'arrête
		if (this.tanks.size === 0) {
			this.isGameOver = true;
		}
	}

	updateDirection(id: string, moveInfo: MoveInfo) {
		if (this.playerMoveInfos.has(id)) {
			this.playerMoveInfos.set(id, moveInfo);
		}
	}

	update() {
		// Fin
		if (this.isGameOver) return;

		// Timer
		const currentTime = performance.now();
		const deltaTime = (currentTime - this.lastTime) / 1000;
		this.lastTime = currentTime;
		this.gameTime = Math.round((currentTime - this.startTime)/1000);

		// Tanks (Joueurs)
		this.moveTanks();
		
		// Ennemies
		this.dynamicSpawnRate()
		this.setEachEnemyTarget(deltaTime);
		this.deleteEnemy();

		// Collisions
		this.checkCollisions();

		// Bonus
		this.manageNewBonus();

		// Rockets
		this.manageRockets();
		
		// Score
		this.computeScore();
	}

	moveTank(tank: TankPlayer, direction: MoveInfo) {
		if (direction.mouseX == null) { tank.moveTankKeyboard(direction); }
		else { tank.moveTankMouse(direction); }
		if (direction.shoot) { new Rocket(tank); }
	}

	moveTanks(){		
		// boucler sur tous les tanks pour les faire bouger
		for (const [id, tank] of this.tanks.entries()) {
			const moveInfo = this.playerMoveInfos.get(id);
			if (moveInfo) {
				this.moveTank(tank, moveInfo);
			}
		}
	}

	checkCollisions() {
		for (const [id, tank] of this.tanks.entries()) {
			this.checkCollisionsEnemies(id, tank.getHitbox());

			// on ne vérifie les bonus QUE si le tank est toujours en vie
			if (this.tanks.has(id)) {
				this.checkCollisionsBonus(tank);
			}
		}

		this.checkCollisionsRocket();
    }
	
	checkCollisionsEnemies(tankId: string, tankHitbox: Hitbox): void {
		// 1. On récupère le tank à jour depuis la Map
		const tank = this.tanks.get(tankId);

		// S'il n'existe pas (ou plus), on arrête tout de suite
		if (!tank) return;

		for (const enemy of this.enemies.filter(e => !e.isBroken)) {
			if (enemy.isColliding(tankHitbox)) {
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


	checkCollisionsBonus(tank: TankPlayer) {
		for (const bonus of this.bonuses) {
			if (tank.isColliding(bonus.getHitbox())) {
				bonus.applyEffect(tank); 
				this.bonuses = this.bonuses.filter(b => b !== bonus);
			}
		}
	}

	checkCollisionsRocket(): void {
		for (const rocket of this.rockets) {
			if(rocket.sender instanceof TankPlayer){
				for (const enemy of this.enemies.filter(e => !e.isBroken)) {
					if (rocket.isColliding(enemy.getHitbox())) {
						enemy.break();
						this.nbVaincus++
						this.rockets = this.rockets.filter(rocketFilter => rocketFilter !== rocket);
					}
				}
			} else { //sender tank ennemie
				for (const [, tank] of this.tanks.entries()) {
					if(tank.isColliding(rocket.getHitbox())){
						tank.takeDamage(DEGATS_ROCKETS_ENNEMIE);
						this.rockets = this.rockets.filter(rocketFilter => rocketFilter !== rocket);
					}
				}
			
			}
		}
	}

	dynamicSpawnRate(){
		const dynamicSpawnRate = Math.max(100, SPAWN_RATE - (this.gameTime * 15));

		if (this.lastTime - this.lastSpawnTime > dynamicSpawnRate) {
			this.manageNewEnemy();
			this.lastSpawnTime = this.lastTime;
		}
	}

	setEachEnemyTarget(deltaTime: number) {
		// On transforme les valeurs de la Map en tableau une seule fois avant la boucle
		const availableTanks = Array.from(this.tanks.values());

		for (const enemy of this.enemies) {
			// On s'assure qu'il y a au moins un joueur disponible
			if (availableTanks.length > 0) {
				const closestTank = VisualEntityTools.findClosest(enemy, availableTanks) as Tank;
				enemy.update(deltaTime, closestTank);
				enemy.setTarget(closestTank);
			}
		}
	}


	manageNewBonus(): boolean {
		// return true si nouveau bonus 

		if (this.bonuses.length < NB_MAX_BONUSES) {
			if (Math.random() < TAUX_BONUS) {
				const x = Math.random() * (CANVAS_WIDTH - DEFAULT_BONUS_SIZE);
				const y = Math.random() * (CANVAS_HEIGHT - DEFAULT_BONUS_SIZE);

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
		let typeDemande: EnemyDifficultyType = "basic";
		const jetDeDe = Math.random();

		// --- PALIER 3 : Après 90 secondes (Le Cauchemar) ---
		if (this.gameTime >= 90) {
			// 20% Tireur, 20% Blindé, 30% Rapide, 30% Basique
			if (jetDeDe < 0.20) {
				typeDemande = "shoot";
			} else if (jetDeDe < 0.40) { // 0.20 + 0.20 = 0.40
				typeDemande = "armored";
			} else if (jetDeDe < 0.70) { // 0.40 + 0.30 = 0.70
				typeDemande = "fast";
			} else {
				typeDemande = "basic";
			}
		}
		// --- PALIER 2 : Après 60 secondes (Le chaos commence) ---
		else if (this.gameTime >= 60) {
			// 20% Blindé, 30% Rapide, 50% Basique (pas encore de tireurs ici)
			if (jetDeDe < 0.20) {
				typeDemande = "armored";
			} else if (jetDeDe < 0.50) { // 0.20 + 0.30 = 0.50
				typeDemande = "fast";
			} else {
				typeDemande = "basic";
			}
		}
		// --- PALIER 1 : Après 30 secondes (On chauffe) ---
		else if (this.gameTime >= 30) {
			// 30% Rapide, 70% Basique
			if (jetDeDe < 0.30) {
				typeDemande = "fast";
			} else {
				typeDemande = "basic";
			}
		}
		const enemy = EnemyFactory.createEnemy(typeDemande, startX, randomY, id);
		enemy.vector[0] = -100;
		this.enemies.push(enemy);
	}

	deleteEnemy(){
		this.enemies = this.enemies.filter(enemy => {
			const isOutOfBounds = enemy.position[0] < -100;
			return !enemy.isBroken && !isOutOfBounds;
		});
	}

	manageRockets() {
		// supprimer les rockets qui ont dépassé leur temps
		this.rockets = this.rockets.filter(rocket => Date.now() - rocket.spawnTime < rocket.liveTime);

		// ne pas dépasser MAX_NUMBER_ROCKETS rockets dans le jeu en simultané
		if (this.rockets.length > MAX_NUMBER_ROCKETS) this.rockets.shift();
	
		// déplacement de toutes les rockets
		this.rockets.forEach(rocket => rocket.move());

		// gérer tir joueurs
		for (const [id, moveInfo] of this.playerMoveInfos.entries()) {
			const tank = this.tanks.get(id);
			if(!tank) {
				console.log("tank non trouvé par rapport à moveInfo id");
				continue;
			}
			if (moveInfo.shoot){
				if (this.rockets.filter(rocket => rocket.sender === tank && Date.now() - rocket.spawnTime < rocket.delay).length === 0) { // ne pas tirer trop vite respecter DELAY_ROCKET
					this.rockets.push(new Rocket(tank));
				}
			};
		}

		// gérer tir tank enemies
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

	computeScore(){
		this.score = this.gameTime * this.nbVaincus;
	}

	end() {
		this.enemies = [];
		this.bonuses = [];
		this.rockets = [];
	}

}

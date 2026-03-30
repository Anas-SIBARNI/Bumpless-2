import { availableMemory } from "node:process";
import type { MoveInfo } from "../common/types.ts";
import { CANVAS_HEIGHT, CANVAS_WIDTH } from "../common/variables.ts";
import Bonus, { DEFAULT_BONUS_SIZE } from "./src/Bonus/Bonus.ts";
import DurabilityBonus from "./src/Bonus/DurabilityBonus.ts";
import HomingMissileBonus from "./src/Bonus/HomingMissileBonus.ts";
import LaserBonus from "./src/Bonus/LaserBonus.ts";
import SpeedBonus from "./src/Bonus/SpeedBonus.ts";
import { BaseEnemy, SPAWN_RATE } from "./src/Enemy/BaseEnemy.ts";
import { type EnemyDifficultyType, EnemyFactory } from "./src/Enemy/EnemyFactory.ts";
import { DEGATS_ROCKETS_ENNEMIE, DELAI_TIR_ENNEMIE, EnemyShoots } from "./src/Enemy/EnemyShoots.ts";
import Player, { type PlayerData } from "./src/Players.ts";
import HomingMissile from "./src/Projectile/HomingMissile.ts";
import Laser from "./src/Projectile/Laser.ts";
import type Projectile from "./src/Projectile/Projectile.ts";
import Rocket from "./src/Projectile/Rocket.ts";
import Tank from "./src/Tank/Tank.ts";
import TankPlayer from "./src/Tank/TankPlayer.ts";

const TAUX_BONUS = 0.004;
const NB_MAX_BONUSES = 7;
const MAX_NUMBER_PROJECTILES = 1500;

const AVAILABLE_BONUS_CLASSES: Array<new (x: number, y: number) => Bonus> = [SpeedBonus];

export default class Game {
    tanks: TankPlayer[];
    playerMoveInfos: Map<string, MoveInfo>;
    playerDataMap: Map<string, PlayerData> = new Map();
    isGameOver: boolean = false;
    startTime: number;
    enemies: BaseEnemy[];
    bonuses: Array<Bonus>;
    lastTime: number;
    lastSpawnTime: number;
    enemyIdCounter: number;
    gameTime: number;
    score: number;
    nbVaincus: number;
    projectiles: Array<Projectile>;

    constructor() {
        this.tanks = [];
        this.playerMoveInfos = new Map();
        this.startTime = performance.now();
        this.lastTime = this.startTime;
        this.lastSpawnTime = this.startTime;
        this.enemyIdCounter = 0;
        this.enemies = [];
        this.bonuses = [];
        this.projectiles = [];
        this.gameTime = 0;
        this.score = 0;
        this.nbVaincus = 0;
    }

    update() {
        if (this.isGameOver) return;
        const deltaTime = this.updateTimer();
        this.moveTanks();
        this.dynamicSpawnRate();
        this.setEachEnemyTarget(deltaTime);
        this.deleteEnemy();
        this.checkCollisions();
        this.manageNewBonus();
        this.manageProjectiles();
        this.computeScore();
    }

    updateTimer(): number {
        const currentTime = performance.now();
        const deltaTime = (currentTime - this.lastTime) / 1000;
        this.lastTime = currentTime;
        this.gameTime = Math.round((currentTime - this.startTime) / 1000);
        return deltaTime;
    }

    moveTank(tank: TankPlayer, direction: MoveInfo) {
        if (direction.mouseX == null) { tank.moveTankKeyboard(direction); }
        else { tank.moveTankMouse(direction); }
    }

    addPlayer(id: string, username: string) {
        const tank = new TankPlayer(150, 150, id, username);
        this.tanks.push(tank);
        this.playerDataMap.set(id, tank.playerData);
        this.playerMoveInfos.set(id, {
            rotateRight: false, rotateLeft: false, moveForward: false,
            moveBack: false, shoot: false, mouseX: undefined, mouseY: undefined
        });
        this.projectiles = [];
    }

    removePlayer(id: string) {
        this.tanks = this.tanks.filter(tank => tank.id !== id);
        this.playerMoveInfos.delete(id);
        if (this.tanks.length === 0) this.isGameOver = true;
    }

    updateDirection(id: string, moveInfo: MoveInfo) {
        if (this.playerMoveInfos.has(id)) this.playerMoveInfos.set(id, moveInfo);
    }

    moveTanks() {
        for (const tank of this.tanks) {
            const moveInfo = this.playerMoveInfos.get(tank.id);
            if (moveInfo) this.moveTank(tank, moveInfo);
        }
    }

    checkCollisions() {
        for (const tank of this.tanks) {
            this.checkCollisionsEnemies(tank.id, tank);
            if (this.tanks.some(t => t.id === tank.id)) {
                this.checkCollisionsBonus(tank);
            }
        }
        this.checkCollisionsProjectile();
    }

    checkCollisionsEnemies(tankId: string, tank: TankPlayer): void {
        if (!this.tanks.some(t => t.id === tankId)) return;

        const hit = tank.findCollisions(this.enemies.filter(e => !e.isBroken));
        for (const enemy of hit) {
            enemy.break();
            tank.takeDamage(enemy.contactDamage);
            if (tank.durability <= 0) {
                this.removePlayer(tankId);
                break;
            }
            tank.position[0] = tank.initial_x;
            tank.position[1] = tank.initial_y;
        }
    }

    checkCollisionsBonus(tank: TankPlayer): void {
        const hit = tank.findCollisions(this.bonuses);
        for (const bonus of hit) bonus.applyEffect(tank);
        this.bonuses = this.bonuses.filter(b => !hit.includes(b));
    }

    checkCollisionsProjectile(): void {
        for (const rocket of [...this.projectiles]) {
            const hit = rocket.sender instanceof TankPlayer
                ? this.breakEnemiesOnHit(rocket)
                : this.damageTanksOnHit(rocket);
            if (hit) this.projectiles = this.projectiles.filter(r => r !== rocket);
        }
    }

    breakEnemiesOnHit(projectile: Projectile): boolean {
        const hit = projectile.findCollisions(this.enemies.filter(e => !e.isBroken));
        if (hit.length === 0) return false;

        for (const enemy of hit) {
            enemy.takeDamage(1);
            this.nbVaincus++;
            if (projectile.sender instanceof TankPlayer) {
                projectile.sender.addVaincus();
            }
        }
        return true;
    }

    damageTanksOnHit(projectile: Projectile): boolean {
        const hit = projectile.findCollisions(this.tanks);
        if (hit.length === 0) return false;
        for (const tank of hit){
            tank.takeDamage(DEGATS_ROCKETS_ENNEMIE);
            if (tank.durability <= 0) {
                this.removePlayer(tank.id);
                break;
            }
        } 
        return true;
    }

    dynamicSpawnRate() {
        const rate = Math.max(10, SPAWN_RATE - (this.gameTime * 30));
        if (this.lastTime - this.lastSpawnTime > rate) {
            this.manageNewEnemy();
            this.lastSpawnTime = this.lastTime;
        }
    }

    setEachEnemyTarget(deltaTime: number) {
        if (this.tanks.length === 0) return;
        for (const enemy of this.enemies) {
            const closestTank = enemy.findClosest(this.tanks) as Tank;
            enemy.update(deltaTime, closestTank);
            enemy.setTarget(closestTank);
        }
    }

    manageNewBonus(): boolean {
        if (this.bonuses.length < NB_MAX_BONUSES && Math.random() < TAUX_BONUS) {
            const x = Math.random() * (CANVAS_WIDTH - DEFAULT_BONUS_SIZE);
            const y = Math.random() * (CANVAS_HEIGHT - DEFAULT_BONUS_SIZE);
            const Cls = AVAILABLE_BONUS_CLASSES[Math.floor(Math.random() * AVAILABLE_BONUS_CLASSES.length)];
            this.bonuses.push(new Cls(x, y));
            return true;
        }
        return false;
    }

    manageNewEnemy() {
        this.enemyIdCounter++;
        const enemy = EnemyFactory.createEnemy(
            this.selectEnemyType(),
            CANVAS_WIDTH - 50,
            Math.random() * CANVAS_HEIGHT,
            `enemy_${this.enemyIdCounter}`
        );
        enemy.vector[0] = -100;
        this.enemies.push(enemy);
    }

    private selectEnemyType(): EnemyDifficultyType {
        const roll = Math.random();
        if (this.gameTime >= 90) {
            if (!AVAILABLE_BONUS_CLASSES.includes(LaserBonus)){
                AVAILABLE_BONUS_CLASSES.push(LaserBonus); 
            }
            if (roll < 0.30) return "shoot";
            if (roll < 0.60) return "armored";
            return "fast";
        }
        if (this.gameTime >= 60) {            
            if (!AVAILABLE_BONUS_CLASSES.includes(HomingMissileBonus)){
                AVAILABLE_BONUS_CLASSES.push(HomingMissileBonus); 
            }
            if (roll < 0.20) return "shoot";
            if (roll < 0.40) return "armored";
            if (roll < 0.70) return "fast";
            return "basic";
        }
        if (this.gameTime >= 40) {
            if (!AVAILABLE_BONUS_CLASSES.includes(DurabilityBonus)){
                AVAILABLE_BONUS_CLASSES.push(DurabilityBonus); 
            }
            if (roll < 0.20) return "armored";
            if (roll < 0.50) return "fast";
            return "basic";
        }
        if (this.gameTime >= 20) return roll < 0.30 ? "fast" : "basic";
        return "basic";
    }

    deleteEnemy() {
        this.enemies = this.enemies.filter(e => !e.isBroken && e.position[0] >= -100);
    }

    manageProjectiles() {
        this.cleanupProjectiles();
        this.moveProjectiles();
        this.handlePlayerShoots();
        this.handleEnemyShoots();
    }

    private cleanupProjectiles(): void {
        this.projectiles = this.projectiles.filter(r => Date.now() - r.spawnTime < r.liveTime);
        if (this.projectiles.length > MAX_NUMBER_PROJECTILES) this.projectiles.shift();
    }

    private moveProjectiles(): void {
        for (const projectile of this.projectiles) {
            if (projectile instanceof HomingMissile) {
                const target = projectile.findClosestTarget(this.enemies.filter(e => !e.isBroken));
                if (target) projectile.steerToward(target);
            }
            projectile.move();
        }
    }

    private handlePlayerShoots(): void {
        for (const [id, moveInfo] of this.playerMoveInfos.entries()) {
            const tank = this.tanks.find(t => t.id === id);
            if (!tank) { console.log("tank non trouvé par rapport à moveInfo id"); continue; }
            if (moveInfo.shoot) {
                const alreadyShooting = this.projectiles.some(r => r.sender === tank && Date.now() - r.spawnTime < r.delay);
                if (!alreadyShooting) this.projectiles.push(this.spawnProjectile(tank));
            }
        }
    }

    private handleEnemyShoots(): void {
        for (const enemy of this.enemies) {
            if (enemy instanceof EnemyShoots) {
                const now = performance.now();
                if (now - enemy.lastShootTime >= DELAI_TIR_ENNEMIE) {
                    this.projectiles.push(this.spawnProjectile(enemy));
                    enemy.lastShootTime = now;
                }
            }
        }
    }

    private spawnProjectile(sender: Tank): Projectile {
        switch (sender.weaponType) {
            case "HomingMissile": return new HomingMissile(sender);
            case "Laser": return new Laser(sender);
            case "Rocket":
            default:              return new Rocket(sender);
        }
    }

    computeScore() {
        for (const tank of this.tanks) {
            tank.setTime();
        }
        if (this.tanks.length > 0) {
            this.score = Player.getScore(this.tanks[0].playerData);
        }
    }

    getPlayerData(id: string) {
        return this.playerDataMap.get(id);
    }

    end() {
        this.enemies = [];
        this.bonuses = [];
        this.projectiles = [];
    }
}
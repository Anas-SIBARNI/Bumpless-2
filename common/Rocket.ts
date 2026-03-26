import type { EnemyShoots } from "../server/emenies/EnemyShoots.ts";
import type Tank from "./Tank.ts";
import type { Hitbox } from "./types.ts";

export const SPEED_ROCKET = 5;
export const DELAY_ROCKET = 100; // in ms
export const DURATION_ROCKET = 5000; // in ms
export const MAX_NUMBER_ROCKETS = 50;

export default class Rocket {

    sender: Tank | EnemyShoots;
    position: [number, number];
    vector: [number, number];
    width: number;
    height: number;
    spawnTime: number;

    targetPosition: [number, number] | null = null;

    constructor(sender: Tank | EnemyShoots) {
        this.spawnTime = Date.now();
        this.sender = sender;
        this.width = 25;
        this.height = 25;
        this.position = [
            this.sender.position[0] + this.sender.width / 2,
            this.sender.position[1] + this.sender.height / 2
        ];
        this.vector = this.getVector(this.sender.angle);
    }

    move(): void {
        this.position[0] += this.vector[0] * SPEED_ROCKET;
        this.position[1] += this.vector[1] * SPEED_ROCKET;
    }

    getVector(angle: number): [number, number] {
        return [Math.cos(angle), Math.sin(angle)];
    }

    getVectorDynamic(target: [number, number], factor: number): void {
        this.vector[0] += (target[0] - this.vector[0]) * factor;
        this.vector[1] += (target[1] - this.vector[1]) * factor;
    }

    getAngle(): number {
        return Math.atan2(this.vector[1], this.vector[0]);
    }

    setAngle(angle: number): void {
        this.vector = this.getVector(angle);
    }

    static computeVec(a: [number, number], b: [number, number]): [number, number] {
        const dx = a[0] - b[0];
        const dy = a[1] - b[1];
        const length = Math.sqrt(dx * dx + dy * dy);
        return [dx / length, dy / length];
    }

    public getHitbox(): Hitbox {
        return {
            minX: this.position[0],
            maxX: this.position[0] + this.width,
            minY: this.position[1],
            maxY: this.position[1] + this.height
        };
    }
}

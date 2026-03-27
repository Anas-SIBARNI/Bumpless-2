import type { EnemyShoots } from "../Enemy/EnemyShoots.ts";
import type Tank from "../Tank/Tank.ts";
import { VisualEntity } from "../../../common/VisualEntity.ts";

export const SPEED_ROCKET = 5;
export const DELAY_ROCKET = 100; // in ms
export const DURATION_ROCKET = 5000; // in ms
export const MAX_NUMBER_ROCKETS = 50;
const DEFAULT_SIZE_ROCKETS = 25; 

export default class Rocket extends VisualEntity {

    sender: Tank | EnemyShoots;
    
    spawnTime: number;

    targetPosition: [number, number] | null = null;

    constructor(sender: Tank | EnemyShoots) {
        const initial_x = sender.position[0] + sender.width / 2;
        const initial_y = sender.position[1] + sender.height / 2;
        super(initial_x, initial_y);
        this.entityType = "Rocket";
        this.sender = sender;

        this.spawnTime = Date.now();

        this.width = DEFAULT_SIZE_ROCKETS;
        this.height = DEFAULT_SIZE_ROCKETS;
        this.angle = this.getAngle();
        this.vector = this.getVector(this.sender.angle);
    }

    move(): void {
        this.position[0] += this.vector[0] * SPEED_ROCKET;
        this.position[1] += this.vector[1] * SPEED_ROCKET;
        this.angle = this.getAngle();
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
}

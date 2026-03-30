import { VisualEntity } from "../../../common/VisualEntity.ts";
import type Tank from "../Tank/Tank.ts";

export default class Projectile extends VisualEntity {

    sender: Tank;

    spawnTime: number;
    liveTime: number = 5000;
    delay: number = 2000;

    speed: number = 25;
    size: number = 40; 
    targetPosition: [number, number] | null = null;

    constructor(sender: Tank) {
        const initial_x = sender.position[0] + sender.width/2;
        const initial_y = sender.position[1] + sender.height/2;
        super(initial_x, initial_y);
        this.spawnTime = Date.now();

        this.sender=sender;

        this.width = this.size;
        this.height = this.size;
        this.angle = this.getAngle();
        this.vector = this.getVector(this.sender.angle);
    }

    move(): void {
        this.position[0] += this.vector[0] * this.speed;
        this.position[1] += this.vector[1] * this.speed;
        this.angle = this.getAngle();
    }

    getVector(angle: number): [number, number] {
        return [Math.cos(angle), Math.sin(angle)];
    }

    getAngle(): number {
        return Math.atan2(this.vector[1], this.vector[0]);
    }

    setAngle(angle: number): void {
        this.vector = this.getVector(angle);
    }
}

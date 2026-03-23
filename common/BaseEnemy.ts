import type Tank from "./Tank.ts";
import type {Hitbox} from "./types.ts";
export class BaseEnemy {
    public id: string;
    public type: string = "base";

    public position: [number, number];
    public vector: [number, number];

    public width: number = 30;
    public height: number = 30;

    public durability: number = 2;
    public maxDurability: number = 2;
    public contactDamage: number = 1;
    public scoreValue: number = 50;

    public isBroken: boolean = false;

    public SPEED: number = 180;

    constructor(id: string, x: number, y: number) {
        this.id = id;
        this.position = [x, y];
        this.vector = [0, 0];
    }

    public update(deltaTime: number, target: Tank): void {
        if (this.isBroken) return;

        this.setTarget(target);
        this.position[0] += this.vector[0] * deltaTime * this.SPEED;
        this.position[1] += this.vector[1] * deltaTime * this.SPEED;
    }

    public takeDamage(amount: number): void {
        if (this.isBroken) return;

        this.durability -= amount;

        if (this.durability <= 0) {
            this.durability = 0;
            this.break();
        }
    }

    public break(): void {
        this.isBroken = true;
    }

    public getHitbox(): Hitbox {
        return {
            minX: this.position[0] - this.width,
            maxX: this.position[0] + this.width,
            minY: this.position[1] - this.height,
            maxY: this.position[1] + this.height
        };
    }

    setTarget(target: Tank): void {
        const dx = target.position[0] - this.position[0];
        const dy = target.position[1] - this.position[1];
        const length = Math.sqrt(dx * dx + dy * dy);
        this.vector = [dx / length, dy / length];
    }

    getAngle(): number {
        return Math.atan2(this.vector[0], this.vector[1]);
    }
}
import type {Hitbox} from "./types.ts";
export class BaseEnemy {
    public id: string;
    public type: string = "base";

    public x: number;
    public y: number;
    public vx: number = 0;
    public vy: number = 0;

    public width: number = 30;
    public height: number = 30;

    public durability: number = 2;
    public maxDurability: number = 2;
    public contactDamage: number = 10;
    public scoreValue: number = 50;

    public isDead: boolean = false;

    constructor(id: string, x: number, y: number) {
        this.id = id;
        this.x = x;
        this.y = y;
    }

    public update(deltaTime: number): void {
        if (this.isDead) return;

        this.x += this.vx * deltaTime;
        this.y += this.vy * deltaTime;
    }

    public takeDamage(amount: number): void {
        if (this.isDead) return;

        this.durability -= amount;

        if (this.durability <= 0) {
            this.durability = 0;
            this.break();
        }
    }

    public break(): void {
        this.isDead = true;
    }

    public getHitbox(): Hitbox {
        return {
            minX: this.x - this.width / 2,
            maxX: this.x + this.width / 2,
            minY: this.y - this.height / 2,
            maxY: this.y + this.height / 2
        };
    }
}
import type Tank from "./Tank.ts";
import type {Hitbox} from "./types.ts";


export abstract class BaseEnemy {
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

    

    constructor(id: string, x: number, y: number) {
        this.id = id;
        this.position = [x, y];
        this.vector = [0, 0];
    }

    public abstract update(deltaTime: number, target: Tank): void;
    public abstract setTarget(target: Tank): void;

    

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
            minX: this.position[0],
            maxX: this.position[0] + this.width,
            minY: this.position[1],
            maxY: this.position[1] + this.height
        };
    }


    
}
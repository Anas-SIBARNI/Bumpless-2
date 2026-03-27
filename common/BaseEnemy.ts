import type Tank from "./Tank.ts";
import { VisualEntity } from "./VisualEntity.ts";

export const SPAWN_RATE = 200;

export abstract class BaseEnemy extends VisualEntity{
    public id: string;
    public type: string = "base";

    public durability: number = 2;
    public maxDurability: number = 2;
    public contactDamage: number = 1;
    public scoreValue: number = 50;

    public isBroken: boolean = false;

    constructor(initial_x: number, initial_y: number, id: string) {
        super(initial_x, initial_y);
        this.id = id;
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
}
import Tank from "../Tank/Tank.ts";

export const SPAWN_RATE = 2000;

export abstract class BaseEnemy extends Tank{
    public id: string;

    public contactDamage: number = 1;
    public scoreValue: number = 50;

    public isBroken: boolean = false;

    constructor(initial_x: number, initial_y: number, id: string) {
        super(initial_x, initial_y);
        this.entityType = "Ennemie";
        this.id = id;
        this.durability = 1;
        this.width = 90;
        this.height = 90;
    }

    public abstract update(deltaTime: number, target: Tank): void;
    public abstract setTarget(target: Tank): void;

    

    public takeDamage(damage: number): void {
        if (this.isBroken) return;
        
        super.takeDamage(damage);

        if (this.durability <= 0) this.break();
    }

    public break(): void {
        this.durability = 0;
        this.isBroken = true;
    }    
}
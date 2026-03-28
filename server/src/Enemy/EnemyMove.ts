import { BaseEnemy } from "../Enemy/BaseEnemy.ts";
import type Tank from "../Tank/Tank.ts";

export const DEFAULT_SPEED = 50;

export class EnemyMove extends BaseEnemy {

    public vector: [number, number];
    public speed: number;
    public angle: number;    

    constructor(x : number, y : number, id : string){
        super(x, y, id);
        this.entityType = "Ennemie";

        this.vector = [0, 0];
        this.speed = DEFAULT_SPEED;
        this.angle = Math.atan2(this.vector[1], this.vector[0]);

    }

    public update(deltaTime: number, target: Tank): void {
        if (this.isBroken) return;

        this.setTarget(target);
        this.position[0] += this.vector[0] * deltaTime * this.speed;
        this.position[1] += this.vector[1] * deltaTime * this.speed;
    }

    public setTarget(target: Tank): void {
        const dx = target.position[0] - this.position[0];
        const dy = target.position[1] - this.position[1];
        const length = Math.sqrt(dx * dx + dy * dy);
        this.vector = [dx / length, dy / length];
        this.angle = Math.atan2(this.vector[1], this.vector[0]);
    }

    

}
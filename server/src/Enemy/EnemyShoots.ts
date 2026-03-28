import { EnemyMove } from "./EnemyMove.ts";

export const DELAI_TIR_ENNEMIE = 2000; // en ms
export const DEGATS_ROCKETS_ENNEMIE = 1;

export class EnemyShoots extends EnemyMove {
    lastShootTime : number

    constructor(x : number, y : number, id : string){
        super(x, y, id);
        this.entityType = "ShootEnemy";

        this.lastShootTime = 0;
    }
}
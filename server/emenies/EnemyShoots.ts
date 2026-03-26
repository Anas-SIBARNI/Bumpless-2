import { EnemyMove } from "./EnemyMove.ts";

export const DELAI_TIR_ENNEMIE = 2000; // en ms
export const DEGATS_ROCKETS_ENNEMIE = 1;

export class EnemyShoots extends EnemyMove {
    lastShootTime : number

    constructor(id : string, x : number, y : number){
        super(id, x, y);

        this.lastShootTime = 0;
    }
}
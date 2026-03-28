import { BaseEnemy } from "./BaseEnemy.ts";
import { EnemyMove } from "./EnemyMove.ts";
import { FastEnemy } from "./FastEnemy.ts";
import { ArmoredEnemy } from "./ArmoredEnemy.ts";
import {EnemyShoots} from "./EnemyShoots.ts";

// On définit les types possibles pour éviter les fautes de frappe
export type EnemyDifficultyType = "basic" | "fast" | "armored" | "shoot";

export class EnemyFactory {

    static createEnemy(type: EnemyDifficultyType, x: number, y: number, id: string): BaseEnemy {

        switch (type) {
            case "fast":
                return new FastEnemy(x, y, id);

            case "armored":
                return new ArmoredEnemy(x, y, id);
            case "shoot":
                return  new  EnemyShoots(x,y,id);
            case "basic":
            default:
                // Si on demande "basic" ou un type inconnu, on renvoie un tank standard
                return new EnemyMove(x, y, id);
        }
    }
}
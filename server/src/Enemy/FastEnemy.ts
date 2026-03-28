import {DEFAULT_SPEED, EnemyMove} from "./EnemyMove.ts"; // Ajustez le chemin si nécessaire

export class FastEnemy extends EnemyMove {
    constructor(initial_x: number, initial_y: number, id: string) {
        super(initial_x, initial_y, id);

        this.entityType = "FastEnemy";
        this.speed = DEFAULT_SPEED *2;
        this.durability = 10;
        this.scoreValue = 100;


        this.width = 40;
        this.height = 40;
    }
}
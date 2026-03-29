import {DEFAULT_SPEED, EnemyMove} from "./EnemyMove.ts"; // Ajustez le chemin si nécessaire

export class ArmoredEnemy extends EnemyMove {
    constructor(initial_x: number, initial_y: number, id: string) {
        super(initial_x, initial_y, id);
        this.entityType ="ArmoredEnemy";
        this.speed = DEFAULT_SPEED/2;
        this.durability = 200;
        this.contactDamage = 3;
        this.scoreValue = 250;
        this.width = 70;
        this.height = 70;
    }
}
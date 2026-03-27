import type Tank from "./Tank.ts";
import type { BonusType, Hitbox } from "./types.ts";
import { BONUS_SIZE } from "./variables.ts";
import { VisualEntity } from "./VisualEntity.ts";


export default abstract class Bonus extends VisualEntity{

    type: BonusType;

    constructor(initial_x: number, initial_y: number, type: BonusType) {
        super(initial_x, initial_y);

        // redéfinir taille bonus
        this.width = BONUS_SIZE;
        this.height = BONUS_SIZE;

        this.type = type;

    }


    public abstract applyEffect(tank : Tank): void;

}

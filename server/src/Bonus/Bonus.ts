import type Tank from "../Tank/Tank.ts";
import type { BonusType } from "../../../common/types.ts";
import { VisualEntity } from "../../../common/VisualEntity.ts";

export const DEFAULT_BONUS_SIZE = 30;

export default abstract class Bonus extends VisualEntity{

    type: BonusType;

    constructor(initial_x: number, initial_y: number, type: BonusType) {
        super(initial_x, initial_y);

        // redéfinir taille bonus
        this.width = DEFAULT_BONUS_SIZE;
        this.height = DEFAULT_BONUS_SIZE;

        this.type = type;

    }


    public abstract applyEffect(tank : Tank): void;

}

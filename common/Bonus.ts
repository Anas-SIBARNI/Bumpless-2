import type Tank from "./Tank.ts";
import type { BonusType, Hitbox } from "./types.ts";
import { BONUS_SIZE } from "./variables.ts";

const DEFAULT_ANGLE = 0;

export default abstract class Bonus {

    pos_x: number;
    pos_y: number;
    angle: number;

    width: number;
    height: number;

    type: BonusType;

    constructor(initial_x: number, initial_y: number, type: BonusType) {
        this.pos_x = initial_x;
        this.pos_y = initial_y;
        this.angle = DEFAULT_ANGLE;

        this.width = BONUS_SIZE;
        this.height = BONUS_SIZE;

        this.type = type;

    }

    public getHitbox(): Hitbox {
        return {
            minX: this.pos_x,
            maxX: this.pos_x + this.width,
            minY: this.pos_y - this.height,
            maxY: this.pos_y + this.height
        };
    }

    public abstract applyEffect(tank : Tank): void;

}

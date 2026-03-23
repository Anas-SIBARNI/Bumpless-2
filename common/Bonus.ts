import type Tank from "./Tank.ts";
import type { BonusType, Hitbox } from "./types.ts";
import { BONUS_SIZE } from "./variables.ts";

const DEFAULT_ANGLE = 0;

export default abstract class Bonus {

    position: [number, number];

    angle: number;

    width: number;
    height: number;

    type: BonusType;

    constructor(initial_x: number, initial_y: number, type: BonusType) {
        this.position = [initial_x, initial_y];
        this.angle = DEFAULT_ANGLE;

        this.width = BONUS_SIZE;
        this.height = BONUS_SIZE;

        this.type = type;

    }

    public getHitbox(): Hitbox {
        return {
            minX: this.position[0],
            maxX: this.position[0] + this.width,
            minY: this.position[1] - this.height,
            maxY: this.position[1] + this.height
        };
    }

    public abstract applyEffect(tank : Tank): void;

}

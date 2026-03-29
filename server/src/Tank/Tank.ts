import type { MoveInfo, WeaponType } from "../../../common/types.ts";
import { VisualEntity } from "../../../common/VisualEntity.ts";

export const MAX_DURABILITY = 20;

const MIN_SPEED = 7;

export const ROTATION_SPEED = 0.11;

const DEFAULT_SIZE_TANK = 110;

export default class Tank extends VisualEntity{

    static TANKS: Tank[] = new Array<Tank>();
    durability: number;
    speed: number;
    rotation_speed: number;
    lastMoveInfo: MoveInfo;
    weaponType: WeaponType = "rocket";

    constructor(initial_x: number, initial_y: number) {
        super(initial_x, initial_y);

        this.durability = MAX_DURABILITY;
        this.speed = MIN_SPEED;
        this.rotation_speed = ROTATION_SPEED;

        this.width = DEFAULT_SIZE_TANK;
        this.height = DEFAULT_SIZE_TANK;

        this.lastMoveInfo = {
            rotateRight: false,
            rotateLeft: false,
            moveForward: false,
            moveBack: false,

            shoot: false,

            mouseX: 0,
            mouseY: 0
        };
    }

    takeDamage(damage: number) {
        this.durability -= damage;

    }

}
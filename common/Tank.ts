import type { Direction } from "./types.ts";
import { CANVAS_WIDTH, CANVAS_HEIGHT } from "./variables.ts";

const MAX_DURABILITY = 100;
const SPEED = 1;
const MAX_SPEED = 20;
const ROTATION_SPEED = 5;

const DEFAULT_ANGLE = 0;

export default class Tank {
    durability: number;
    speed: number;
    pos_x: number;
    pos_y: number;
    rotation_speed: number;
    angle: number;



    width: number;
    height: number;

    constructor(initial_x: number, initial_y: number) {
        this.durability = MAX_DURABILITY;
        this.speed = SPEED;
        this.pos_x = initial_x;
        this.pos_y = initial_y;
        this.rotation_speed = ROTATION_SPEED;
        this.angle = DEFAULT_ANGLE;
        this.width = 50;
        this.height = 50;
    }



    incrementSpeed() {
        if (this.speed < MAX_SPEED) {
            this.speed += 0.25;
        }
    }

    decelerate() {
        if (this.speed > SPEED) {
            this.speed = this.speed * 0.75;
        }
        if (this.speed < SPEED) {
            this.speed = SPEED;
        }
    }

    moveTank(direction: Direction) {
        if(direction.right) if(this.pos_x + this.width < CANVAS_WIDTH) {
            this.pos_x += this.speed;
            this.incrementSpeed();
        }

        if(direction.left) if(this.pos_x > 0) {
            this.pos_x -= this.speed;
            this.incrementSpeed();
        }

        if(direction.up) if(this.pos_y > 0) {
            this.pos_y -= this.speed;
            this.incrementSpeed();
        }

        if(direction.down) if(this.pos_y + this.height < CANVAS_HEIGHT) {
            this.pos_y += this.speed;
            this.incrementSpeed();
        }


    }
}
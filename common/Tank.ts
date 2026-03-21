import type { Direction } from "./types.ts";
import { CANVAS_WIDTH, CANVAS_HEIGHT } from "./variables.ts";

const MAX_DURABILITY = 100;

const MIN_SPEED = 1;
const MAX_SPEED = 20;
const DECELERATION = 0.25;
const ACCELERATION = 0.10;

const ROTATION_SPEED = 5;

const DEFAULT_ANGLE = 0;

export default class Tank {
    durability: number;
    speed: number;
    pos_x: number;
    pos_y: number;
    rotation_speed: number;
    angle: number;

    lastDirection: Direction;

    width: number;
    height: number;

    constructor(initial_x: number, initial_y: number) {
        this.durability = MAX_DURABILITY;
        this.speed = MIN_SPEED;
        this.pos_x = initial_x;
        this.pos_y = initial_y;
        this.rotation_speed = ROTATION_SPEED;
        this.angle = DEFAULT_ANGLE;
        this.width = 50;
        this.height = 50;

        this.lastDirection = {
			up: false,
			down: false,
			left: false,
			right: false
		};
    }



    accelerate() {
        if(this.speed + ACCELERATION <= MAX_SPEED){
            this.speed += ACCELERATION
        }
    }

    decelerate() {
        if(this.speed - DECELERATION >= 0){
            this.speed -= DECELERATION
        }
    }

    moveTank(direction: Direction) {

        if(direction.up || direction.down || direction.right || direction.left){
            // si le tank est en train de bouger accélération
            this.accelerate();
            
            if(direction.right && this.pos_x + this.width < CANVAS_WIDTH) {
                this.pos_x += this.speed;
            }
    
            if(direction.left && this.pos_x > 0) {
                this.pos_x -= this.speed;
            }
    
            if(direction.up && this.pos_y > 0) {
                this.pos_y -= this.speed;
            }
    
            if(direction.down && this.pos_y + this.height < CANVAS_HEIGHT) {
                this.pos_y += this.speed;
            }
            this.lastDirection = direction;
        }

        else {
            // sinon décélération
            this.decelerate();

            if(this.lastDirection.right && this.pos_x + this.width < CANVAS_WIDTH) {
                this.pos_x += this.speed;
            }
    
            if(this.lastDirection.left && this.pos_x > 0) {
                this.pos_x -= this.speed;
            }
    
            if(this.lastDirection.up && this.pos_y > 0) {
                this.pos_y -= this.speed;
            }
    
            if(this.lastDirection.down && this.pos_y + this.height < CANVAS_HEIGHT) {
                this.pos_y += this.speed;
            }
        }



    }
}
import type { Direction } from "./types.ts";
import { CANVAS_WIDTH, CANVAS_HEIGHT } from "./variables.ts";

const MAX_DURABILITY = 5;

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
			right: false,
            shoot: false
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

    moveTankKeyboard(direction: Direction) {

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

    moveTankMouse(direction : Direction){
        // si on est ici forcément mouseX et mouseY sont définis

        // calcul du déplacement vers la souris
        let newX = this.pos_x + (direction.mouseX! - this.pos_x) * 0.05;
        let newY = this.pos_y + (direction.mouseY! - this.pos_y) * 0.05;

        // empêcher de sortir du canvas
        newX = Math.max(0, Math.min(CANVAS_WIDTH - this.width, newX));
        newY = Math.max(0, Math.min(CANVAS_HEIGHT - this.height, newY));

        // appliquer la position
        this.pos_x = newX;
        this.pos_y = newY;

        const tankCenterX = this.pos_x + this.width / 2;
        const tankCenterY = this.pos_y + this.height / 2;

        this.angle = Math.atan2(direction.mouseY! - tankCenterY, direction.mouseX! - tankCenterX) + Math.PI / 2;


    }

    takeDamage(damage:number){
        this.durability -= damage;
    }
}
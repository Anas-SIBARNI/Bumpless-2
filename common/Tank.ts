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

    static TANKS: Tank[] = new Array<Tank>();

    durability: number;
    speed: number;
    position: [number, number];
    rotation_speed: number;
    angle: number;

    lastDirection: Direction;

    width: number;
    height: number;

    constructor(initial_x: number, initial_y: number) {
        this.durability = MAX_DURABILITY;
        this.speed = MIN_SPEED;
        this.position = [initial_x, initial_y];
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
            
            if(direction.right && this.position[0] + this.width < CANVAS_WIDTH) {
                this.position[0] += this.speed;
            }
    
            if(direction.left && this.position[0] > 0) {
                this.position[0] -= this.speed;
            }
    
            if(direction.up && this.position[1] > 0) {
                this.position[1] -= this.speed;
            }
    
            if(direction.down && this.position[1] + this.height < CANVAS_HEIGHT) {
                this.position[1] += this.speed;
            }
            this.lastDirection = direction;
        }

        else {
            // sinon décélération
            this.decelerate();

            if(this.lastDirection.right && this.position[0] + this.width < CANVAS_WIDTH) {
                this.position[0] += this.speed;
            }
    
            if(this.lastDirection.left && this.position[0] > 0) {
                this.position[0] -= this.speed;
            }
    
            if(this.lastDirection.up && this.position[1] > 0) {
                this.position[1] -= this.speed;
            }
    
            if(this.lastDirection.down && this.position[1] + this.height < CANVAS_HEIGHT) {
                this.position[1] += this.speed;
            }
        }
    }

    moveTankMouse(direction : Direction){
        // si on est ici forcément mouseX et mouseY sont définis

        // calcul du déplacement vers la souris
        let newX = this.position[0] + (direction.mouseX! - this.position[0]) * 0.05;
        let newY = this.position[1] + (direction.mouseY! - this.position[1]) * 0.05;

        // empêcher de sortir du canvas
        newX = Math.max(0, Math.min(CANVAS_WIDTH - this.width, newX));
        newY = Math.max(0, Math.min(CANVAS_HEIGHT - this.height, newY));

        // appliquer la position
        this.position[0] = newX;
        this.position[1] = newY;

        const tankCenterX = this.position[0] + this.width / 2;
        const tankCenterY = this.position[1] + this.height / 2;

        this.angle = Math.atan2(direction.mouseY! - tankCenterY, direction.mouseX! - tankCenterX) + Math.PI / 2;


    }

    takeDamage(damage:number){
        this.durability -= damage;
    }
}
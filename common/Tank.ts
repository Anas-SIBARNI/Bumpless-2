import type { MoveInfo } from "./types.ts";
import { CANVAS_WIDTH, CANVAS_HEIGHT } from "./variables.ts";

const MAX_DURABILITY = 5;

const MIN_SPEED = 1;
const MAX_SPEED = 20;
const DECELERATION = 0.25;
const ACCELERATION = 0.10;

const ROTATION_SPEED = 0.05;

const DEFAULT_ANGLE = 0;

export default class Tank {
    durability: number;
    speed: number;
    pos_x: number;
    pos_y: number;
    rotation_speed: number;
    angle: number;

    lastMoveInfo: MoveInfo;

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

        this.lastMoveInfo = {
			rotateRight: false,
			rotateLeft: false,
			moveForward: false,
			moveBack: false,

			mouseX: 0,
			mouseY: 0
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

    moveTankKeyboard(moveInfo: MoveInfo) {
        
        if(moveInfo.rotateLeft) this.angle -= ROTATION_SPEED;
        if(moveInfo.rotateRight) this.angle += ROTATION_SPEED;

        if(moveInfo.moveBack || moveInfo.moveForward){
            // si le tank est en train de bouger accélération
            this.accelerate();

            if(moveInfo.moveForward){
                this.pos_x += Math.cos(this.angle) * this.speed;
                this.pos_y += Math.sin(this.angle) * this.speed;
            }

            if(moveInfo.moveBack){
                this.pos_x -= Math.cos(this.angle) * this.speed;
                this.pos_y -= Math.sin(this.angle) * this.speed;
            }

            // limites canvas
            this.pos_x = Math.max(0, Math.min(CANVAS_WIDTH - this.width, this.pos_x));
            this.pos_y = Math.max(0, Math.min(CANVAS_HEIGHT - this.height, this.pos_y));

            this.lastMoveInfo = moveInfo;
        }

        // else {
        //     // sinon décélération
        //     this.decelerate();

        //     if(this.lastMoveInfo.right && this.pos_x + this.width < CANVAS_WIDTH) {
        //         this.pos_x += this.speed;
        //     }
    
        //     if(this.lastMoveInfo.left && this.pos_x > 0) {
        //         this.pos_x -= this.speed;
        //     }
    
        //     if(this.lastMoveInfo.up && this.pos_y > 0) {
        //         this.pos_y -= this.speed;
        //     }
    
        //     if(this.lastMoveInfo.down && this.pos_y + this.height < CANVAS_HEIGHT) {
        //         this.pos_y += this.speed;
        //     }
        // }
    }

    moveTankMouse(moveInfo : MoveInfo){
        // si on est ici forcément mouseX et mouseY sont définis

        // calcul du déplacement vers la souris
        let newX = this.pos_x + (moveInfo.mouseX! - this.pos_x) * 0.05;
        let newY = this.pos_y + (moveInfo.mouseY! - this.pos_y) * 0.05;

        // empêcher de sortir du canvas
        newX = Math.max(0, Math.min(CANVAS_WIDTH - this.width, newX));
        newY = Math.max(0, Math.min(CANVAS_HEIGHT - this.height, newY));

        // appliquer la position
        this.pos_x = newX;
        this.pos_y = newY;

        const tankCenterX = this.pos_x + this.width / 2;
        const tankCenterY = this.pos_y + this.height / 2;

        this.angle = Math.atan2(moveInfo.mouseY! - tankCenterY, moveInfo.mouseX! - tankCenterX);


    }

    takeDamage(damage:number){
        this.durability -= damage;
    }
}
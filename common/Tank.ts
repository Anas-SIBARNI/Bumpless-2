import type { Hitbox, MoveInfo } from "./types.ts";
import { CANVAS_WIDTH, CANVAS_HEIGHT } from "./variables.ts";
import { VisualEntity } from "./VisualEntity.ts";

const MAX_DURABILITY = 20;

const MIN_SPEED = 7;
const MAX_SPEED = 20;
const DECELERATION = 0.25;
const ACCELERATION = 0.10;

const ROTATION_SPEED = 0.11;

const DEFAULT_SIZE_TANK = 50;

export default class Tank extends VisualEntity{

    static TANKS: Tank[] = new Array<Tank>();

    durability: number;
    speed: number;
    rotation_speed: number;

    lastMoveInfo: MoveInfo;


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



    accelerate() {
        if (this.speed + ACCELERATION <= MAX_SPEED) {
            this.speed += ACCELERATION
        }
    }

    decelerate() {
        if (this.speed - DECELERATION >= 0) {
            this.speed -= DECELERATION
        }
    }

    moveTankKeyboard(moveInfo: MoveInfo) {

        if (moveInfo.rotateLeft) this.angle -= ROTATION_SPEED;
        if (moveInfo.rotateRight) this.angle += ROTATION_SPEED;

        if (moveInfo.moveBack || moveInfo.moveForward) {
            // si le tank est en train de bouger accélération
            this.accelerate();

            if (moveInfo.moveForward) {
                this.position[0] += Math.cos(this.angle) * this.speed;
                this.position[1] += Math.sin(this.angle) * this.speed;
            }

            if (moveInfo.moveBack) {
                this.position[0] -= Math.cos(this.angle) * this.speed;
                this.position[1] -= Math.sin(this.angle) * this.speed;
            }

            this.lastMoveInfo = moveInfo;
        }

        else {
            // sinon décélération
            this.decelerate();

            if (this.lastMoveInfo.moveForward) {
                this.position[0] += Math.cos(this.angle) * this.speed;
                this.position[1] += Math.sin(this.angle) * this.speed;
            }

            if (this.lastMoveInfo.moveBack) {
                this.position[0] -= Math.cos(this.angle) * this.speed;
                this.position[1] -= Math.sin(this.angle) * this.speed;
            }

        }

        // limites canvas
        this.position[0] = Math.max(0, Math.min(CANVAS_WIDTH - this.width, this.position[0]));
        this.position[1] = Math.max(0, Math.min(CANVAS_HEIGHT - this.height, this.position[1]));
    }

    moveTankMouse(moveInfo: MoveInfo) {
        // si on est ici forcément mouseX et mouseY sont définis

        // calcul du déplacement vers la souris
        let newX = this.position[0] + (moveInfo.mouseX! - this.position[0]) * 0.05;
        let newY = this.position[1] + (moveInfo.mouseY! - this.position[1]) * 0.05;

        // empêcher de sortir du canvas
        newX = Math.max(0, Math.min(CANVAS_WIDTH - this.width, newX));
        newY = Math.max(0, Math.min(CANVAS_HEIGHT - this.height, newY));

        // appliquer la position
        this.position[0] = newX;
        this.position[1] = newY;

        const tankCenterX = this.position[0] + this.width / 2;
        const tankCenterY = this.position[1] + this.height / 2;

        this.angle = Math.atan2(moveInfo.mouseY! - tankCenterY, moveInfo.mouseX! - tankCenterX);


    }

    takeDamage(damage: number) {
        this.durability -= damage;
    }

}
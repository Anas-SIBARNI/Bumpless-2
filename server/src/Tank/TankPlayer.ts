import Tank, { ROTATION_SPEED } from "../Tank/Tank.ts";
import type { MoveInfo } from "../../../common/types.ts";
import { CANVAS_HEIGHT, CANVAS_WIDTH } from "../../../common/variables.ts";
import Player, { type PlayerData } from "../Players.ts";

const MAX_SPEED = 20;
const DECELERATION = 0.25;
const ACCELERATION = 0.10;

export default class TankPlayer extends Tank {
    id: string;
    initial_x:number;
    initial_y:number;
    playerData: PlayerData = {name: "UNKNOWN", vaincus: 0, Date: new Date(), time: 0};

    constructor(initial_x: number, initial_y: number, id:string, username: string) {
        super(initial_x, initial_y);
        this.initial_x = initial_x;
        this.initial_y = initial_y;
        this.entityType = "Player";
        this.id = id;
        this.playerData.name = username;

        Player.players.push(this.playerData);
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
        super.takeDamage(damage);
        this.position[0] = this.initial_x;
        this.position[1] = this.initial_y;
    }
    
    addVaincus() {
        this.playerData.vaincus++;
    }

    setTime() {
        this.playerData.time = Math.round((Date.now() - this.playerData.Date.getTime()));
    }
}
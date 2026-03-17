const MAX_DURABILITY = 100;
const SPEED = 1;
const MAX_SPEED = 20;
const ROTATION_SPEED = 5;

// Valeurs par défaut du canvas (à adapter selon ton jeu)
const CANVAS_WIDTH = 1024;
const CANVAS_HEIGHT = 768;

export default class Tank {
    durability: number;
    speed: number;
    pos_x: number;
    pos_y: number;
    rotation_speed: number;

    // Nouveaux attributs pour stocker l'input du client
    vectorX: number = 0;
    vectorY: number = 0;

    constructor(initial_x: number, initial_y: number) {
        this.durability = MAX_DURABILITY;
        this.speed = SPEED;
        this.pos_x = initial_x;
        this.pos_y = initial_y;
        this.rotation_speed = ROTATION_SPEED;
    }

    setDirection(x: number, y: number) {
        this.vectorX = x;
        this.vectorY = y;
    }

    move() {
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

    moveTank() {
        if (this.vectorX !== 0 || this.vectorY !== 0) {
            this.move();
            this.pos_x += this.vectorX * this.speed;
            this.pos_y += this.vectorY * this.speed;
        } else {
            this.decelerate();
        }

        // Limites du canvas
        this.pos_x = Math.max(0, Math.min(CANVAS_WIDTH - 100, this.pos_x));
        this.pos_y = Math.max(0, Math.min(CANVAS_HEIGHT - 100, this.pos_y));
    }
}
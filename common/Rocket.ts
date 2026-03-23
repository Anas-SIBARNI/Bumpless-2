import type Tank from "./Tank.ts";
import type { Hitbox } from "./types.ts";

export default class Rocket {

    static ROCKETS: Rocket[] = new Array<Rocket>();
    static SPEED = 5;
    static DELAY = 100; // in ms
    static LIFETIME = 5000; // in ms
    static MAX_NUMBER_ROCKETS = 50;

    sender: Tank;
    position: [number, number];
    vector: [number, number];
    width: number;
    height: number;
    spawnTime: number;

    constructor(sender: Tank) {
        this.spawnTime = Date.now();
        this.sender = sender;
        this.width = 30;
        this.height = 30;
        this.position = [
            this.sender.pos_x + this.sender.width / 2,
            this.sender.pos_y + this.sender.height / 2
        ];
        this.vector = this.getVector(this.sender.angle);

        if (Rocket.ROCKETS.filter(r => r.sender === this.sender && Date.now() - r.spawnTime < Rocket.DELAY).length === 0) {
            Rocket.ROCKETS.push(this);
        }

        Rocket.limitRockets();
    }

    move(): void {
        Rocket.limitLifeTime();
        this.position[0] += this.vector[0] * Rocket.SPEED;
        this.position[1] += this.vector[1] * Rocket.SPEED;
    }

    getVector(angle: number): [number, number] {
        const corrected = angle - Math.PI / 2;
        return [Math.cos(corrected), Math.sin(corrected)];
    }

    getAngle(): number {
        return Math.atan2(this.vector[1], this.vector[0]);
    }

    static limitRockets(): void {
        if (Rocket.ROCKETS.length > Rocket.MAX_NUMBER_ROCKETS) {
            Rocket.ROCKETS.shift();
            console.log("deleted");
        }
    }

    static limitLifeTime(): void {
        Rocket.ROCKETS = Rocket.ROCKETS.filter(rocket => Date.now() - rocket.spawnTime < Rocket.LIFETIME);
    }

    public getHitbox(): Hitbox {
        return {
            minX: this.position[0] - this.width,
            maxX: this.position[0] + this.width,
            minY: this.position[1] - this.height,
            maxY: this.position[1] + this.height
        };
    }
}

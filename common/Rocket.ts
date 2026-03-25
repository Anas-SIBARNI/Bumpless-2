import type Tank from "./Tank.ts";
import type { Hitbox } from "./types.ts";

export default class Rocket {

    static ROCKETS: Rocket[] = new Array<Rocket>();
    static SPEED = 15;
    static DELAY = 140; // in ms
    static LIFETIME = 2000; // in ms
    static MAX_NUMBER_ROCKETS = 20;

    sender: Tank;
    position: [number, number];
    vector: [number, number];
    width: number;
    height: number;
    spawnTime: number;

    constructor(sender: Tank) {
        this.spawnTime = Date.now();
        this.sender = sender;
        this.width = 25;
        this.height = 25;
        this.position = [
            this.sender.position[0] + this.sender.width / 2,
            this.sender.position[1] + this.sender.height / 2
        ];
        this.vector = Rocket.getVector(this.sender.angle + (Math.random() * 1) - 0.05);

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
        return [Math.cos(angle), Math.sin(angle)];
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

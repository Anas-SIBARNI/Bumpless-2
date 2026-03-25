import type Tank from "./Tank.ts";
import type { Hitbox } from "./types.ts";

const SPEED = 5;
const DELAY = 100; // in ms
const DURATION = 5000; // in ms
const MAX_NUMBER_ROCKETS = 50;

export default class Rocket {

    static ROCKETS: Rocket[] = new Array<Rocket>();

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
            this.sender.position[0] + this.sender.width / 2,
            this.sender.position[1] + this.sender.height / 2
        ];
        this.vector = this.getVector(this.sender.angle);

        if (Rocket.ROCKETS.filter(r => r.sender === this.sender && Date.now() - r.spawnTime < DELAY).length === 0) {
            Rocket.ROCKETS.push(this);
        }

        Rocket.limitRockets();
    }

    move(): void {
        Rocket.limitDuration();
        this.position[0] += this.vector[0] * SPEED;
        this.position[1] += this.vector[1] * SPEED;
    }

    getVector(angle: number): [number, number] {
        return [Math.cos(angle), Math.sin(angle)];
    }

    getAngle(): number {
        return Math.atan2(this.vector[1], this.vector[0]);
    }

    static limitRockets(): void {
        if (Rocket.ROCKETS.length > MAX_NUMBER_ROCKETS) {
            Rocket.ROCKETS.shift();
            console.log("deleted");
        }
    }

    static limitDuration(): void {
        Rocket.ROCKETS = Rocket.ROCKETS.filter(rocket => Date.now() - rocket.spawnTime < DURATION);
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

import type Tank from "./Tank.ts";


export default class Rocket{
    /**
     * Rocket
    */
   
    static Rockets: Rocket[] = new Array<Rocket>;
    static SPEED = 5;
    sender: Tank;
    position:[number, number];
    vector: [number, number];

    width: number;
    height: number;

    constructor(sender: Tank){
        this.sender = sender;
        this.position = [
            this.sender.pos_x + this.sender.width / 2,
            this.sender.pos_y + this.sender.height / 2
        ];
        this.vector = this.getVector(this.sender.angle);
        console.log("Rocket from " + this.sender);
        Rocket.Rockets.push(this);
        this.limitRockets();

        this.width = 30;
        this.height = 30;
    }

    move(): void {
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

    limitRockets():void {
        if(Rocket.Rockets.length > 50){
            Rocket.Rockets.shift();
            console.log("deleted")
        }
    }
}
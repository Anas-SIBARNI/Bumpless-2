import type Tank from "../../common/Tank.ts";


export default class Rocket{
    /**
     * Rocket
    */
   
    static Rockets: Rocket[] = new Array<Rocket>;
    sender: Tank;
    position:[number, number];
    vector: [number, number];
    static SPEED = 5;

    constructor(sender: Tank){
        this.sender = sender;
        this.position = [this.sender.pos_x, this.sender.pos_y];
        this.vector = [1,0];
        
        Rocket.Rockets.push(this);
    }

    move(): void {
        this.position[0] += this.vector[0] * Rocket.SPEED;
        this.position[1] += this.vector[1] * Rocket.SPEED;
    }

    getVector(): [number, number] {
        const angleRad = this.sender.angle * (Math.PI / 180);
        return [Math.cos(angleRad), Math.sin(angleRad)];
    }

    getAngle(): number {
        return Math.atan2(this.vector[0], this.vector[1]); // retourne en radians
    }

}
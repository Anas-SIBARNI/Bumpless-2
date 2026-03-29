import type Tank from "../Tank/Tank.ts";
import Projectile from "./Projectile.ts";

export default class Laser extends Projectile {

    constructor(sender: Tank) {
        super(sender);
        this.liveTime = 700; // dur 0.7s
        this.speed = 80;
        this.delay = 1;
        this.width = 20;
        this.height = 2;
        this.entityType = "Laser";
    }
}

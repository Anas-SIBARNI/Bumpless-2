import type Tank from "../Tank/Tank.ts";
import Projectile from "./Projectile.ts";

export default class Rocket extends Projectile {

    constructor(sender: Tank) {
        super(sender);
        this.delay = 300;
        this.entityType = "Rocket";
    }
}

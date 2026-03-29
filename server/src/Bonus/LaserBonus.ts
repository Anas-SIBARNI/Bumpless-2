import Bonus from "./Bonus.ts";
import type Tank from "../Tank/Tank.ts";

export default class LaserBonus extends Bonus {
   
    constructor(initial_x: number, initial_y: number) {
        super(initial_x, initial_y, "durability");
        this.entityType = "LaserBonus";
        this.height = 4;
        this.width = 25;
    }

    public applyEffect(tank: Tank): void {
        tank.weaponType = "Laser";
    }
}
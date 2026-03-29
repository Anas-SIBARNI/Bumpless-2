import Bonus from "./Bonus.ts";
import type Tank from "../Tank/Tank.ts";

export default class HomingMissileBonus extends Bonus {
   
    constructor(initial_x: number, initial_y: number) {
        super(initial_x, initial_y, "durability");
        this.entityType = "HomingMissileBonus";
    }

    public applyEffect(tank: Tank): void {
        tank.weaponType = "HomingMissile";
    }
}
import Bonus from "../../common/Bonus.ts";
import type Tank from "../../common/Tank.ts";

export const DEFAULT_AMOUNT = 2;

export default class SpeedBonus extends Bonus {
    amount: number; // incrément tank.speed avec amount
    
    constructor(initial_x: number, initial_y: number) {
        super(initial_x, initial_y, "speed");
        this.amount = DEFAULT_AMOUNT;
    }

    public applyEffect(tank: Tank): void {
        tank.speed += this.amount;
        console.log("bonus de speed appliquée");
    }
}
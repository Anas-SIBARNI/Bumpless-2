import Bonus from "../../common/Bonus.ts";
import type Tank from "../../common/Tank.ts";

export const DEFAULT_AMOUNT = 2;

export default class DurabilityBonus extends Bonus {
    amount: number; // incrément tank.durability avec amount
    
    constructor(initial_x: number, initial_y: number) {
        super(initial_x, initial_y, "durability");
        this.amount = DEFAULT_AMOUNT;
    }

    public applyEffect(tank: Tank): void {
        // console.log(`durability avant bonus : ${tank.durability}`);

        tank.durability += this.amount;
        
        // console.log("bonus de durabilité appliquée");
        // console.log(`durability après bonus : ${tank.durability}`);

    }
}
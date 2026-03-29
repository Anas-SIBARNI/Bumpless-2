import Bonus from "../Bonus/Bonus.ts";
import type Tank from "../Tank/Tank.ts";
import { MAX_DURABILITY } from "../Tank/Tank.ts";

export const DEFAULT_AMOUNT = 2;

export default class DurabilityBonus extends Bonus {
    amount: number; // incrément tank.durability avec amount
    
    constructor(initial_x: number, initial_y: number) {
        super(initial_x, initial_y, "durability");
        this.entityType = "DurabilityBonus";
        this.amount = DEFAULT_AMOUNT;
    }

    public applyEffect(tank: Tank): void {
        if(tank.durability + this.amount > MAX_DURABILITY) tank.durability = MAX_DURABILITY; 
        else tank.durability += this.amount;
    }
}
import type Tank from "../Tank";
import Bonus from "./Bonus";

export const DEFAULT_AMOUNT = 1;

export default class SpeedBonus extends Bonus {
    amount: number; // incrément tank.speed avec amount
    constructor(initial_x: number, initial_y: number, imageSrc?: string) {
        super(initial_x, initial_y, imageSrc);
        this.amount = DEFAULT_AMOUNT;
    }

    bonusEffect(tank: Tank){
        tank.speedBonus(this.amount);
    }
}
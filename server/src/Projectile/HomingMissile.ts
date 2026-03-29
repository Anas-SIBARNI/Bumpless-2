import type Tank from "../Tank/Tank.ts";
import Projectile from "./Projectile.ts";

export default class HomingMissile extends Projectile {

    factor:number = 0.05; 

    constructor(sender: Tank) {
        super(sender);
        this.entityType = "HomingMissile";
    }

    computeVec(target: Tank): [number, number] {
        const dx = target.position[0] - this.position[0];
        const dy = target.position[1] - this.position[1];
        const length = Math.sqrt(dx * dx + dy * dy);
        return [dx / length, dy / length];
    }

    getVectorDynamic(target: Tank): void {
        const targetVec = this.computeVec(target);
        this.vector[0] += (targetVec[0] - this.vector[0]) * this.factor;
        this.vector[1] += (targetVec[1] - this.vector[1]) * this.factor;
    }
}

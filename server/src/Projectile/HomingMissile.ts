import Tank from "../Tank/Tank.ts";
import Projectile from "./Projectile.ts";

export default class HomingMissile extends Projectile {

    steeringFactor: number = 0.05;

    constructor(sender: Tank) {
        super(sender);
        this.entityType = "HomingMissile";
        this.delay = 1000;
        this.speed = 40;
    }

    computeVec(target: Tank): [number, number] {
        return this.normalizedDirectionTo(target);
    }

    steerToward(target: Tank): void {
        const targetVec = this.computeVec(target);
        this.vector[0] += (targetVec[0] - this.vector[0]) * this.steeringFactor;
        this.vector[1] += (targetVec[1] - this.vector[1]) * this.steeringFactor;
    }

    findClosestTarget(targets: Tank[]): Tank | null {
        return this.findClosest(targets);
    }
}
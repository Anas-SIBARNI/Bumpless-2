import Tank from "../Tank/Tank.ts";
import Projectile from "./Projectile.ts";

export default class HomingMissile extends Projectile {

    steeringFactor:number = 0.05; 

    constructor(sender: Tank) {
        super(sender);
        this.entityType = "HomingMissile";
    }

    distanceVec(target : Tank) : [number, number]{
        const dx = target.position[0] - this.position[0];
        const dy = target.position[1] - this.position[1];
        return [dx, dy];
    }

    distance(target : Tank) : number{
        const d = this.distanceVec(target);
        return length = Math.sqrt(d[0] * d[0] + d[1] * d[1]);
    }

    computeVec(target: Tank): [number, number] {
        const d = this.distanceVec(target);
        const length = Math.sqrt(d[0] * d[0] + d[1] * d[1]);
        return [d[0] / length, d[1] / length];
    }

    steerToward(target: Tank): void {
        const targetVec = this.computeVec(target);
        this.vector[0] += (targetVec[0] - this.vector[0]) * this.steeringFactor;
        this.vector[1] += (targetVec[1] - this.vector[1]) * this.steeringFactor;
    }

    findClosestTarget(targets: Array<Tank>): Tank {
        let closest: Tank = targets[0];
        let closestDist = this.distance(closest);
        
        targets.forEach((target) => {
            const d = this.distance(target);
            if (d < closestDist) {
                closest = target;
                closestDist = d;
            }
        });
        
        return closest;
    }
}

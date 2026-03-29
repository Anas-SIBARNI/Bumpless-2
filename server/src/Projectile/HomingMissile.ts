import Tank from "../Tank/Tank.ts";
import VisualEntityTools from "../VisualEntityTools.ts";
import Projectile from "./Projectile.ts";

export default class HomingMissile extends Projectile {

    steeringFactor:number = 0.05; 

    constructor(sender: Tank) {
        super(sender);
        this.entityType = "HomingMissile";
    }

    distanceVec(target : Tank) : [number, number]{  
        return VisualEntityTools.directionTo(this, target);
    }

    distance(target : Tank) : number{
        return VisualEntityTools.distance(this, target);
    }

    computeVec(target: Tank): [number, number] {
        return VisualEntityTools.normalizedDirectionTo(this, target);
    }

    steerToward(target: Tank): void {
        const targetVec = this.computeVec(target);
        this.vector[0] += (targetVec[0] - this.vector[0]) * this.steeringFactor;
        this.vector[1] += (targetVec[1] - this.vector[1]) * this.steeringFactor;
    }

    findClosestTarget(targets: Array<Tank>): Tank | null {
        return VisualEntityTools.findClosest(this, targets) as Tank | null;
    }
}
import type { VisualEntity } from "../../common/VisualEntity";

export default class VisualEntityTools {

    static directionTo(from: VisualEntity, to: VisualEntity): [number, number] {
        const dx = to.position[0] - from.position[0];
        const dy = to.position[1] - from.position[1];
        return [dx, dy];
    }

    static distance(a: VisualEntity, b: VisualEntity): number {
        const d = VisualEntityTools.directionTo(a, b);
        return Math.sqrt(d[0] * d[0] + d[1] * d[1]);
    }

    static distanceSquared(a: VisualEntity, b: VisualEntity): number {
        const d = VisualEntityTools.directionTo(a, b);
        return d[0] * d[0] + d[1] * d[1];
    }

    static normalizedDirectionTo(from: VisualEntity, to: VisualEntity): [number, number] {
        const d = VisualEntityTools.directionTo(from, to);
        const length = Math.sqrt(d[0] * d[0] + d[1] * d[1]);
        return [d[0] / length, d[1] / length];
    }

    static findClosest(from: VisualEntity, targets: VisualEntity[]): VisualEntity | null {
        if (targets.length === 0) return null;

        let closest = targets[0];
        let minDist = VisualEntityTools.distanceSquared(from, closest);

        for (let i = 1; i < targets.length; i++) {
            const d = VisualEntityTools.distanceSquared(from, targets[i]);
            if (d < minDist) {
                minDist = d;
                closest = targets[i];
            }
        }

        return closest;
    }
}
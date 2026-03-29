// VisualEntity.ts
import type { Hitbox, VisualEntityType } from "./types.ts";

const DEFAULT_ANGLE = 0;
const DEFAULT_SIZE = 50;

export abstract class VisualEntity {

    public position: [number, number];
    public vector: [number, number];
    public width: number;
    public height: number;
    public angle: number;
    public entityType: VisualEntityType | undefined;

    constructor(initial_x: number, initial_y: number) {
        this.position = [initial_x, initial_y];
        this.angle = DEFAULT_ANGLE;
        this.width = DEFAULT_SIZE;
        this.height = DEFAULT_SIZE;
        this.vector = [0, 0];
    }

    // --- Hitbox & Collisions ---

    public getHitbox(): Hitbox {
        return {
            minX: this.position[0],
            maxX: this.position[0] + this.width,
            minY: this.position[1],
            maxY: this.position[1] + this.height
        };
    }

    isColliding(other: Hitbox): boolean {
        const hitbox = this.getHitbox();
        return (
            hitbox.minX < other.maxX &&
            hitbox.maxX > other.minX &&
            hitbox.minY < other.maxY &&
            hitbox.maxY > other.minY
        );
    }

    static collides(a: VisualEntity, b: VisualEntity): boolean {
        return a.isColliding(b.getHitbox());
    }

    findCollisions<T extends VisualEntity>(targets: T[]): T[] {
        return targets.filter(target => this.isColliding(target.getHitbox()));
    }

    // --- Spatial (ex-VisualEntityTools) ---

    directionTo(other: VisualEntity): [number, number] {
        const dx = other.position[0] - this.position[0];
        const dy = other.position[1] - this.position[1];
        return [dx, dy];
    }

    distanceSquaredTo(other: VisualEntity): number {
        const d = this.directionTo(other);
        return d[0] * d[0] + d[1] * d[1];
    }

    distanceTo(other: VisualEntity): number {
        return Math.sqrt(this.distanceSquaredTo(other));
    }

    normalizedDirectionTo(other: VisualEntity): [number, number] {
        const d = this.directionTo(other);
        const length = this.distanceTo(other);
        return [d[0] / length, d[1] / length];
    }

    findClosest<T extends VisualEntity>(targets: T[]): T | null {
        if (targets.length === 0) return null;

        let closest = targets[0];
        let minDist = this.distanceSquaredTo(closest);

        for (let i = 1; i < targets.length; i++) {
            const d = this.distanceSquaredTo(targets[i]);
            if (d < minDist) {
                minDist = d;
                closest = targets[i];
            }
        }

        return closest;
    }
}
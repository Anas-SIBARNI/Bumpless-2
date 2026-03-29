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

    static findCollisions(entity: VisualEntity, targets: VisualEntity[]): VisualEntity[] {
        return targets.filter(target => entity.isColliding(target.getHitbox()));
    }
}
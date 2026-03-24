import type { Hitbox } from "./types";

export function isColliding(a: Hitbox, b: Hitbox): boolean {
    return (
        a.minX < b.maxX &&
        a.maxX > b.minX &&
        a.minY < b.maxY &&
        a.maxY > b.minY
    );
}

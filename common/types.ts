import type View from "../client/src/views/View";

export type BonusType = "speed" | "durability";

export type VisualEntityType = "Player" | "Ennemie" | "Rocket" | "Laser" | "HomingMissile" | "LaserBonus" | "DurabilityBonus" | "HomingMissileBonus" | "SpeedBonus" | "ArmoredEnemy" | "FastEnemy" | "ShootEnemy";

export interface Route {
    path: string;
    view: View;
    title: string
}

export type WeaponType = "Rocket" | "HomingMissile" | "Laser";

export interface MoveInfo {
    rotateRight: boolean,
    rotateLeft: boolean,
    moveForward: boolean,
    moveBack: boolean,

    shoot: boolean,
    
    mouseX?: number,
    mouseY?: number
}

export interface Hitbox {
    minX: number;
    maxX: number;
    minY: number;
    maxY: number;
}
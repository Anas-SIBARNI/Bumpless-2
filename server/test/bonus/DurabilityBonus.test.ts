import assert from "node:assert";
import { describe, it } from "node:test";
import type { Hitbox } from "../../../common/types.ts";
import DurabilityBonus from "../../src/Bonus/DurabilityBonus.ts";
import { DEFAULT_BONUS_SIZE } from "../../src/Bonus/Bonus.ts";
import Tank, { MAX_DURABILITY } from "../../src/Tank/Tank.ts";

describe("DurabilityBonus - Initialisation", () => {
    it("doit avoir les bonnes coordonnées X et Y à l'instanciation", () => {
        const bonus = new DurabilityBonus(150, 250);
        assert.strictEqual(bonus.position[0], 150);
        assert.strictEqual(bonus.position[1], 250);
    });

    it("doit être du type 'durability'", () => {
        const bonus = new DurabilityBonus(0, 0);
        assert.strictEqual(bonus.type, "durability");
    });

    it("doit avoir les dimensions par défaut", () => {
        const bonus = new DurabilityBonus(0, 0);
        assert.strictEqual(bonus.width, DEFAULT_BONUS_SIZE);
        assert.strictEqual(bonus.height, DEFAULT_BONUS_SIZE);
    });

    it("doit avoir une hitbox cohérente avec sa position", () => {
        const x = 50, y = 50;
        const bonus = new DurabilityBonus(x, y);
        const hitbox: Hitbox = bonus.getHitbox();
        assert.strictEqual(hitbox.minX, x);
        assert.strictEqual(hitbox.maxX, x + DEFAULT_BONUS_SIZE);
        assert.strictEqual(hitbox.minY, y);
        assert.strictEqual(hitbox.maxY, y + DEFAULT_BONUS_SIZE);
    });
});

describe("DurabilityBonus - Effets et Collision", () => {
    it("durabilité du tank devrait augmenter après l'application de l'effet", () => {
        const tank = new Tank(0, 0);
        tank.takeDamage(15); // 20 -> 5
        const initialDurability = tank.durability;
        const bonus = new DurabilityBonus(100, 100);

        bonus.applyEffect(tank);

        assert.strictEqual(tank.durability, initialDurability + bonus.amount);
    });

    it("durabilité ne devrait pas dépasser le maximum", () => {
        const tank = new Tank(0, 0); // 20
        const bonus = new DurabilityBonus(100, 100);

        bonus.applyEffect(tank);

        assert.strictEqual(tank.durability, MAX_DURABILITY);
    });

    it("devrait détecter collision tank avec bonus quand contact", () => {
        const tank = new Tank(50, 50);
        const bonus = new DurabilityBonus(75, 75);

        assert.strictEqual(tank.isColliding(bonus.getHitbox()), true);
    });

    it("ne devrait pas détecter collision tank avec bonus quand pas de contact", () => {
        const tank = new Tank(0, 0);
        const bonus = new DurabilityBonus(200, 200);

        assert.strictEqual(tank.isColliding(bonus.getHitbox()), false);
    });
});
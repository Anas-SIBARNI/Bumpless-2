import assert from "node:assert";
import { describe, it } from "node:test";
import type { Hitbox } from "../../../common/types.ts"; // Ajustez le chemin
import { FastEnemy } from "../../src/Enemy/FastEnemy.ts"; // Ajustez le chemin
import { DEFAULT_SPEED } from "../../src/Enemy/EnemyMove.ts"; // Ajustez le chemin

describe("FastEnemy - Initialisation", () => {
    it("doit avoir les bonnes coordonnées et le bon ID à l'instanciation", () => {
        const enemy = new FastEnemy(100, 100, "fast_1");
        assert.strictEqual(enemy.position[0], 100);
        assert.strictEqual(enemy.position[1], 100);
        assert.strictEqual(enemy.id, "fast_1");
    });

    it("doit avoir les statistiques spécifiques au Tank Rapide (Surcharge)", () => {
        const enemy = new FastEnemy(0, 0, "fast_2");

        assert.strictEqual(enemy.entityType, "FastEnemy");
        assert.strictEqual(enemy.speed, DEFAULT_SPEED * 2); // Doit être 2x plus rapide
        assert.strictEqual(enemy.durability, 10); // Très fragile
        assert.strictEqual(enemy.scoreValue, 100); // Rapporte 100 points
    });

    it("doit avoir les dimensions réduites du Tank Rapide (40x40)", () => {
        const enemy = new FastEnemy(0, 0, "fast_3");
        assert.strictEqual(enemy.width, 40);
        assert.strictEqual(enemy.height, 40);
    });

    it("doit avoir une hitbox cohérente avec ses dimensions réduites", () => {
        const x = 20, y = 20;
        const enemy = new FastEnemy(x, y, "fast_4");
        const hitbox: Hitbox = enemy.getHitbox();

        assert.strictEqual(hitbox.minX, x);
        assert.strictEqual(hitbox.maxX, x + 40);
        assert.strictEqual(hitbox.minY, y);
        assert.strictEqual(hitbox.maxY, y + 40);
    });
});
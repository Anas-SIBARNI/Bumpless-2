import assert from "node:assert";
import { describe, it } from "node:test";
import type { Hitbox } from "../../../common/types.ts";
import { ArmoredEnemy } from "../../src/Enemy/ArmoredEnemy.ts";
import { DEFAULT_SPEED } from "../../src/Enemy/EnemyMove.ts"

describe("ArmoredEnemy - Initialisation", () => {
    it("doit avoir les bonnes coordonnées et le bon ID à l'instanciation", () => {
        const enemy = new ArmoredEnemy(300, 400, "armored_1");
        assert.strictEqual(enemy.position[0], 300);
        assert.strictEqual(enemy.position[1], 400);
        assert.strictEqual(enemy.id, "armored_1");
    });

    it("doit avoir les statistiques spécifiques au Tank Blindé (Surcharge)", () => {
        const enemy = new ArmoredEnemy(0, 0, "armored_2");

        assert.strictEqual(enemy.entityType, "ArmoredEnemy");
        assert.strictEqual(enemy.speed, DEFAULT_SPEED / 2);
        assert.strictEqual(enemy.durability, 200);
        assert.strictEqual(enemy.contactDamage, 3);
        assert.strictEqual(enemy.scoreValue, 250);
    });

    it("doit avoir les dimensions spécifiques du Tank Blindé (70x70)", () => {
        const enemy = new ArmoredEnemy(0, 0, "armored_3");
        assert.strictEqual(enemy.width, 70);
        assert.strictEqual(enemy.height, 70);
    });

    it("doit avoir une hitbox cohérente avec ses grandes dimensions", () => {
        const x = 50, y = 50;
        const enemy = new ArmoredEnemy(x, y, "armored_4");
        const hitbox: Hitbox = enemy.getHitbox();

        // On vérifie que la hitbox prend bien en compte la largeur de 70 et non la largeur par défaut de 50
        assert.strictEqual(hitbox.minX, x);
        assert.strictEqual(hitbox.maxX, x + 70);
        assert.strictEqual(hitbox.minY, y);
        assert.strictEqual(hitbox.maxY, y + 70);
    });
});
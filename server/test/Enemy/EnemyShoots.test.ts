import assert from "node:assert";
import { describe, it } from "node:test";
import { EnemyShoots, DELAI_TIR_ENNEMIE, DEGATS_ROCKETS_ENNEMIE } from "../../src/Enemy/EnemyShoots.ts"; // Ajustez le chemin

describe("EnemyShoots - Initialisation", () => {
    it("doit s'initialiser avec le bon type et le bon délai de tir", () => {
        const enemy = new EnemyShoots(200, 300, "shoot_1");

        assert.strictEqual(enemy.position[0], 200);
        assert.strictEqual(enemy.position[1], 300);
        assert.strictEqual(enemy.id, "shoot_1");

        assert.strictEqual(enemy.entityType, "ShootEnemy");
        assert.strictEqual(enemy.lastShootTime, 0);
    });

    it("doit bien exposer les constantes de combat", () => {
        assert.strictEqual(DELAI_TIR_ENNEMIE, 2000);
        assert.strictEqual(DEGATS_ROCKETS_ENNEMIE, 1);
    });
});


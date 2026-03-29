import assert from "node:assert";
import { describe, it } from "node:test";

import { EnemyFactory } from "../../src/Enemy/EnemyFactory.ts"
import { FastEnemy } from "../../src/Enemy/FastEnemy.ts";
import { ArmoredEnemy } from "../../src/Enemy/ArmoredEnemy.ts";
import { EnemyShoots } from "../../src/Enemy/EnemyShoots.ts";
import { EnemyMove } from "../../src/Enemy/EnemyMove.ts";

describe("EnemyFactory - createEnemy", () => {

    const x = 150;
    const y = 250;
    const id = "factory_test_1";

    it("doit transmettre correctement les coordonnées X, Y et l'ID à l'instance créée", () => {
        const enemy = EnemyFactory.createEnemy("basic", x, y, id);

        assert.strictEqual(enemy.position[0], x);
        assert.strictEqual(enemy.position[1], y);
        assert.strictEqual(enemy.id, id);
    });

    it("doit instancier un FastEnemy quand le type demandé est 'fast'", () => {
        const enemy = EnemyFactory.createEnemy("fast", x, y, id);

        assert.strictEqual(enemy instanceof FastEnemy, true);
        assert.strictEqual(enemy.entityType, "FastEnemy");
    });

    it("doit instancier un ArmoredEnemy quand le type demandé est 'armored'", () => {
        const enemy = EnemyFactory.createEnemy("armored", x, y, id);

        assert.strictEqual(enemy instanceof ArmoredEnemy, true);
        assert.strictEqual(enemy.entityType, "ArmoredEnemy");
    });

    it("doit instancier un EnemyShoots quand le type demandé est 'shoot'", () => {
        const enemy = EnemyFactory.createEnemy("shoot", x, y, id);

        assert.strictEqual(enemy instanceof EnemyShoots, true);
        assert.strictEqual(enemy.entityType, "ShootEnemy");
    });

    it("doit instancier un EnemyMove classique quand le type demandé est 'basic'", () => {
        const enemy = EnemyFactory.createEnemy("basic", x, y, id);

        // On vérifie que c'est bien la classe de base, et SURTOUT que ce n'est pas une de ses sous-classes
        assert.strictEqual(enemy instanceof EnemyMove, true);
        assert.strictEqual(enemy instanceof FastEnemy, false);
        assert.strictEqual(enemy instanceof ArmoredEnemy, false);
        assert.strictEqual(enemy instanceof EnemyShoots, false);

        assert.strictEqual(enemy.entityType, "Ennemie");
    });
});
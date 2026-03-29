import assert from "node:assert";
import { describe, it } from "node:test";
import { EnemyMove, DEFAULT_SPEED } from "../../src/Enemy/EnemyMove.ts";
import Tank from "../../src/Tank/Tank.ts";

describe("EnemyMove - Initialisation", () => {
    it("doit s'initialiser avec les valeurs par défaut de mouvement", () => {
        const enemy = new EnemyMove(50, 50, "move_1");

        assert.strictEqual(enemy.entityType, "Ennemie");
        assert.strictEqual(enemy.speed, DEFAULT_SPEED);
        assert.deepStrictEqual(enemy.vector, [0, 0]);
        assert.strictEqual(typeof enemy.angle, "number");
    });
});

describe("EnemyMove - Déplacements et Ciblage", () => {
    it("doit calculer un vecteur normalisé pointant vers la cible (setTarget)", () => {
        const enemy = new EnemyMove(0, 0, "move_2");
        const target = new Tank(100, 0);

        enemy.setTarget(target);


        assert.strictEqual(enemy.vector[0], 1);
        assert.strictEqual(enemy.vector[1], 0);
    });

    it("doit se déplacer vers la cible en fonction du deltaTime (update)", () => {
        const enemy = new EnemyMove(0, 0, "move_3");
        const target = new Tank(100, 0);

        const deltaTime = 1;
        enemy.update(deltaTime, target);
        assert.strictEqual(enemy.position[0], 50);
        assert.strictEqual(enemy.position[1], 0);
    });

    it("ne doit pas se déplacer si le tank est cassé (isBroken)", () => {
        const enemy = new EnemyMove(0, 0, "move_4");
        const target = new Tank(100, 0);

        enemy.break();
        enemy.update(1, target);

        // Sa position doit rester inchangée (0, 0)
        assert.strictEqual(enemy.position[0], 0);
        assert.strictEqual(enemy.position[1], 0);
    });
});
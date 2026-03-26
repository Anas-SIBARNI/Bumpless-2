import assert from "node:assert";
import {describe , it} from "node:test";
import { EnemyMove } from "../emenies/EnemyMove.ts";

describe("BaseEnemy", () => {
    describe("Initialisation", () => {
        it("devrait initialiser l'ennemi avec les bonnes valeurs", () => {
            const enemy = new EnemyMove("test_enemy_1", 100, 200);

            assert.equal(enemy.id, "test_enemy_1");
            assert.equal(enemy.x, 100);
            assert.equal(enemy.y, 200);
            assert.equal(enemy.durability, 2);
            assert.equal(enemy.isBroken, false);
            assert.equal(enemy.vx, 0);
            assert.equal(enemy.vy, 0);
        });
    });

    describe("Déplacement (update)", () => {
        it("devrait mettre à jour la position en fonction de la vélocité et du deltaTime", () => {
            const enemy = new EnemyMove("test_enemy_1", 100, 200);
            enemy.vx = 50;
            enemy.vy = -10;

            enemy.update(0.5);

            assert.equal(enemy.x, 125);
            assert.equal(enemy.y, 195);
        });

        it("ne devrait pas bouger si le tank ennemie est détruit", () => {
            const enemy = new EnemyMove("test_enemy_1", 100, 200);
            enemy.vx = 50;
            enemy.break();
            enemy.update(1);

            assert.equal(enemy.x, 100);
        });
    });

    describe("Système de dégâts (takeDamage & break)", () => {
        it("devrait réduire la durabilité", () => {
            const enemy = new EnemyMove("test_enemy_1", 100, 200);
            enemy.takeDamage(1);

            assert.equal(enemy.durability, 1);
            assert.equal(enemy.isBroken, false);
        });

        it("devrait casser et bloquer la durabilité à 0 si les dégâts sont décisifs", () => {
            const enemy = new EnemyMove("test_enemy_1", 100, 200);
            enemy.takeDamage(5);

            assert.equal(enemy.durability, 0);
            assert.equal(enemy.isBroken, true);
        });

        it("ne devrait pas prendre de dégâts s'il est déjà détruit", () => {
            const enemy = new EnemyMove("test_enemy_1", 100, 200);
            enemy.break();
            enemy.takeDamage(1);

            assert.equal(enemy.durability, 2);
        });
    });

    describe("Hitbox (getHitbox)", () => {
        it("devrait calculer la bonne hitbox centrée sur l'ennemi", () => {
            const enemy = new EnemyMove("test_enemy_1", 100, 200);
            const hitbox = enemy.getHitbox();

            assert.equal(hitbox.minX, 85);
            assert.equal(hitbox.maxX, 115);
            assert.equal(hitbox.minY, 185);
            assert.equal(hitbox.maxY, 215);
        });
    });
});
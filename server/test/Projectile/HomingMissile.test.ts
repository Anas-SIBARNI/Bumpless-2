import assert from "node:assert";
import { describe, it } from "node:test";
import HomingMissile from "../../src/Projectile/HomingMissile.ts";
import Tank from "../../src/Tank/Tank.ts";

describe("HomingMissile - Initialisation", () => {
    it("doit avoir le bon type et les bons paramètres", () => {
        const sender = new Tank(50, 50);

        const missile = new HomingMissile(sender);

        assert.strictEqual(missile.entityType, "HomingMissile");
        assert.strictEqual(missile.delay, 1000);
        assert.strictEqual(missile.speed, 40);
    });
});

describe("HomingMissile - Ciblage", () => {
    it("doit trouver la cible la plus proche", () => {
        const sender = new Tank(0, 0);
        const missile = new HomingMissile(sender);

        const target1 = new Tank(100, 0);
        const target2 = new Tank(20, 0);

        const closest = missile.findClosestTarget([target1, target2]);

        assert.strictEqual(closest, target2);
    });

    it("doit orienter son vecteur vers la cible", () => {
        const sender = new Tank(0, 0);
        const missile = new HomingMissile(sender);

        const target = new Tank(100, 0);
        missile.steerToward(target);

        assert.strictEqual(missile.vector[0] > 0, true);
        assert.strictEqual(typeof missile.vector[1], "number");
    });
});
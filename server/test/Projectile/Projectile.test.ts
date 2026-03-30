import assert from "node:assert";
import { describe, it } from "node:test";
import Projectile from "../../src/Projectile/Projectile.ts";
import Tank from "../../src/Tank/Tank.ts";

describe("Projectile - Initialisation", () => {
    it("doit s'initialiser à partir du tank sender", () => {
        const sender = new Tank(100, 200);
        sender.angle = Math.PI / 2;

        const projectile = new Projectile(sender);

        assert.strictEqual(projectile.sender, sender);
        assert.strictEqual(projectile.entityType, undefined);
        assert.strictEqual(projectile.position[0], sender.position[0] + sender.width / 2);
        assert.strictEqual(projectile.position[1], sender.position[1] + sender.height / 2);
        assert.strictEqual(projectile.width, 40);
        assert.strictEqual(projectile.height, 40);
        assert.strictEqual(projectile.speed, 25);
        assert.strictEqual(projectile.delay, 500);
        assert.strictEqual(projectile.liveTime, 5000);
    });
});

describe("Projectile - Mouvement", () => {
    it("doit avancer selon son vecteur", () => {
        const sender = new Tank(0, 0);
        sender.angle = 0;

        const projectile = new Projectile(sender);
        const startX = projectile.position[0];
        const startY = projectile.position[1];

        projectile.move();

        assert.strictEqual(projectile.position[0], startX + 25);
        assert.strictEqual(projectile.position[1], startY);
    });

    it("doit recalculer l'angle après déplacement", () => {
        const sender = new Tank(0, 0);
        sender.angle = 0;

        const projectile = new Projectile(sender);
        projectile.move();

        assert.strictEqual(typeof projectile.angle, "number");
    });
});
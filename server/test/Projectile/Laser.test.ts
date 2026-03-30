import assert from "node:assert";
import { describe, it } from "node:test";
import Laser from "../../src/Projectile/Laser.ts";
import Tank from "../../src/Tank/Tank.ts";

describe("Laser - Initialisation", () => {
    it("doit avoir le bon type et les bons paramètres", () => {
        const sender = new Tank(50, 50);

        const laser = new Laser(sender);

        assert.strictEqual(laser.entityType, "Laser");
        assert.strictEqual(laser.liveTime, 700);
        assert.strictEqual(laser.speed, 45);
        assert.strictEqual(laser.delay, 5);
        assert.strictEqual(laser.width, 30);
        assert.strictEqual(laser.height, 2);
    });
});
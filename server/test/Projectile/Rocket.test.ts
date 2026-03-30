import assert from "node:assert";
import { describe, it } from "node:test";
import Rocket from "../../src/Projectile/Rocket.ts";
import Tank from "../../src/Tank/Tank.ts";

describe("Rocket - Initialisation", () => {
    it("doit avoir le bon type et les bons paramètres", () => {
        const sender = new Tank(50, 50);

        const rocket = new Rocket(sender);

        assert.strictEqual(rocket.entityType, "Rocket");
        assert.strictEqual(rocket.delay, 300);
        assert.strictEqual(rocket.liveTime, 5000);
        assert.strictEqual(rocket.speed, 25);
        assert.strictEqual(rocket.width, 40);
        assert.strictEqual(rocket.height, 40);
    });
});
import assert from "node:assert";
import { describe, it } from "node:test";
import type { Hitbox } from "../../../common/types.ts";
import SpeedBonus from "../../src/Bonus/SpeedBonus.ts";
import { DEFAULT_BONUS_SIZE } from "../../src/Bonus/Bonus.ts";
import Tank from "../../src/Tank/Tank.ts";

describe("SpeedBonus - Initialisation", () => {
    it("doit avoir les bonnes coordonnées X et Y à l'instanciation", () => {
        const bonus = new SpeedBonus(100, 200);
        assert.strictEqual(bonus.position[0], 100);
        assert.strictEqual(bonus.position[1], 200);
    });

    it("doit être du type 'speed'", () => {
        const bonus = new SpeedBonus(0, 0);
        assert.strictEqual(bonus.type, "speed");
    });

    it("doit avoir les dimensions par défaut", () => {
        const bonus = new SpeedBonus(0, 0);
        assert.strictEqual(bonus.width, DEFAULT_BONUS_SIZE);
        assert.strictEqual(bonus.height, DEFAULT_BONUS_SIZE);
    });

    it("doit avoir une hitbox cohérente avec sa position", () => {
        const x = 50, y = 50;
        const bonus = new SpeedBonus(x, y);
        const hitbox : Hitbox = bonus.getHitbox();
        assert.strictEqual(hitbox.minX, x);
        assert.strictEqual(hitbox.maxX, x + DEFAULT_BONUS_SIZE);
        assert.strictEqual(hitbox.minY, y);
        assert.strictEqual(hitbox.maxY, y + DEFAULT_BONUS_SIZE);
    });
});

describe("SpeedBonus - Effets et Collisions", () => {
    it("vitesse du tank devrait augmenter après l'application de l'effet", () => {
        const tank = new Tank(0, 0);
        const initialSpeed = tank.speed;
        const bonus = new SpeedBonus(100, 100);
        
        bonus.applyEffect(tank);
        
        assert.strictEqual(tank.speed, initialSpeed + bonus.amount);
    });

    it("devrait détecter collision tank avec bonus quand contact", () => {
        const tank = new Tank(50, 50); 
        const bonus = new SpeedBonus(75, 75);
        
        assert.strictEqual(tank.isColliding(bonus.getHitbox()), true);
    });

    it("ne devrait pas détecter collision tank avec bonus quand pas de contact", () => {
        const tank = new Tank(0, 0);
        const bonus = new SpeedBonus(200, 200);
        
        assert.strictEqual(tank.isColliding(bonus.getHitbox()), false);
    });
});
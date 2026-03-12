import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import Tank, { DEFAULT_SPEED } from '../Tank.ts';




describe('speedBonus', () => {
	it('should start with default speed (tank)', () => {
		const tank = new Tank(0, 0);
		
        assert.strictEqual(tank.speed, DEFAULT_SPEED)

	});
});

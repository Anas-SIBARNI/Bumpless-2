import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import Tank, { DEFAULT_SPEED } from '../Tank.ts';
import SpeedBonus, { DEFAULT_AMOUNT } from './SpeedBonus.ts';




describe('speedBonus', () => {
	// à mettre dans class test class tank !
	// it('should start with default speed (tank)', () => {
	// 	const tank = new Tank(0, 0);
    //     assert.strictEqual(tank.speed, DEFAULT_SPEED)
	// });

	it('should increment speed after bonus', () => {
		const speedBonus = new SpeedBonus(0, 0);
		const tank = new Tank(0, 0);
		speedBonus.speedBonus(tank);
        assert.strictEqual(tank.speed, DEFAULT_SPEED + DEFAULT_AMOUNT)
	});
});

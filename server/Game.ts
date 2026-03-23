import type Bonus from "../common/Bonus.ts";
import Tank from "../common/Tank.ts";
import type { Direction } from "../common/types.ts";
import { BONUS_SIZE, CANVAS_HEIGHT, CANVAS_WIDTH } from "../common/variables.ts";
import SpeedBonus from "./bonus/SpeedBonus.ts";

const TAUX_BONUS = 0.01;
const NB_MAX_BONUSES = 5; // nb max de bonus en simultané

export default class Game {
	tank: Tank | null;
	startTime: number;
	currentDirection: Direction;
	bonuses: Bonus[];
	
	constructor() {
		this.tank = null;
		this.startTime = performance.now();
		this.currentDirection = {
			up: false,
			down: false,
			left: false,
			right: false
		};

		this.bonuses = [];
		
	}
	
	newPlayer() {
		this.tank = new Tank(50, 50);
	}
	
	updateDirection(direction: Direction) {
		this.currentDirection = direction;
	}

	updateTank() {
		if (this.tank) {
			this.moveTank(this.currentDirection);
		}
	}

	updateBonus(): boolean {
		return this.newBonus()
	}
	
	moveTank(direction: Direction) {
		if(this.tank)
			if(direction.mouseX == null) // si mode clavier
				this.tank.moveTankKeyboard(direction);
			else
				this.tank.moveTankMouse(direction);
		else 
			console.log("déplacement impossible tank non instancié !");
	}

	newBonus() : boolean{
		// return true si nouveau bonus 

		if(this.bonuses.length < NB_MAX_BONUSES){
	
			if(Math.random() < TAUX_BONUS) {
				const x = Math.random() * (CANVAS_WIDTH - BONUS_SIZE);
				const y = Math.random() * (CANVAS_HEIGHT - BONUS_SIZE);
	
				const newBonus = new SpeedBonus(x, y); /// pour l'instant que bonus de speed
	
				this.bonuses.push(newBonus);
				return true;
			}

		}

		return false;
    }
	
}
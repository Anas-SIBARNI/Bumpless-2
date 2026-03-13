import Tank from "./Tank.ts"


export default class Game{

	userName: string;
	tank: Tank;
	
	// TIMER
	startTime: number;
	elapsedTime: number; // temps écoulé en secondes

	constructor(){
		this.userName = "noName"
		this.tank = new Tank(0, 0);
		this.startTime = performance.now();
		this.elapsedTime = 0;
	}



	private gameLoop = () => {
		
		// TIMER
		const now = performance.now();
		this.elapsedTime = Math.round((now - this.startTime) / 1000);

		this.tank.moveTank();
	}
} 



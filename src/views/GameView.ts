import Tank from '../Tank.ts';
import View from './View.ts';

import { keys } from '../game.ts';

export default class GameView extends View {
	/**
	 * Page de jeu
	 * @param {Element} element balise HTML dans laquelle la vue peut s'afficher
	 */

	tank: Tank;
	gameCanvas: HTMLCanvasElement;
	gameContext: CanvasRenderingContext2D;

	constructor(element: HTMLElement) {
		super(element);

		this.gameCanvas = this.element.querySelector<HTMLCanvasElement>('.gameCanvas')!;
		this.gameContext = this.gameCanvas.getContext('2d')!;


		this.tank = new Tank(100, 100);
	}

	private gameLoop = () => {
		this.draw();
		this.moveTank();
		requestAnimationFrame(this.gameLoop);
	}


	private draw() {
		this.gameContext.clearRect(0, 0, this.gameCanvas.width, this.gameCanvas.height);
		this.tank.render(this.gameContext);
	}

	show(){
		super.show();
		requestAnimationFrame(this.gameLoop);
	}

	moveTank(){
    
        if(keys.ArrowRight) if(this.tank.pos_x + 100 < this.gameCanvas.width) this.tank.pos_x += this.tank.speed;
        if(keys.ArrowLeft) if(this.tank.pos_x > 0) this.tank.pos_x -= this.tank.speed;
    
        if(keys.ArrowUp) if(this.tank.pos_y > 0) this.tank.pos_y -= this.tank.speed;
        if(keys.ArrowDown) if(this.tank.pos_y + 100 < this.gameCanvas.height) this.tank.pos_y += this.tank.speed;
        
    }

}
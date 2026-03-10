import Tank from '../Tank.ts';
import View from './View.ts';

import { keys } from '../game.ts';
let mouse = { x: 0, y: 0 };
let mode = "keyboard";

export default class GameView extends View {
	/**
	 * Page de jeu
	 * @param {Element} element balise HTML dans laquelle la vue peut s'afficher
	 */

	tank: Tank;
	gameCanvas: HTMLCanvasElement;
	gameContext: CanvasRenderingContext2D;
	controlSwitch: HTMLButtonElement;

	constructor(element: HTMLElement) {
		super(element);

		this.gameCanvas = this.element.querySelector<HTMLCanvasElement>('.gameCanvas')!;
		this.gameContext = this.gameCanvas.getContext('2d')!;
		// @ts-ignore
		this.controlSwitch = this.element.querySelector<HTMLButtonElement>('.controlSwitch');
		this.gameCanvas.addEventListener('mousemove', (e:MouseEvent) => {
			mouse.x = e.offsetX;
			mouse.y = e.offsetY;
		})
		this.controlSwitch.addEventListener("click", () => {
			if (mode === "keyboard") {
				mode = "mouse";
				this.controlSwitch.textContent = "Mode : Souris";
			} else {
				mode = "keyboard";
				this.controlSwitch.textContent = "Mode : Clavier";
			}
		});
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
    	if(mode === "keyboard"){
			if(keys.ArrowRight) if(this.tank.pos_x + 100 < this.gameCanvas.width) this.tank.pos_x += this.tank.speed;
			if(keys.ArrowLeft) if(this.tank.pos_x > 0) this.tank.pos_x -= this.tank.speed;

			if(keys.ArrowUp) if(this.tank.pos_y > 0) this.tank.pos_y -= this.tank.speed;
			if(keys.ArrowDown) if(this.tank.pos_y + 100 < this.gameCanvas.height) this.tank.pos_y += this.tank.speed;
		}
		if(mode === "mouse"){
			// calcul du déplacement vers la souris
			let newX = this.tank.pos_x + (mouse.x - this.tank.pos_x) * 0.05;
			let newY = this.tank.pos_y + (mouse.y - this.tank.pos_y) * 0.05;
			// empêcher de sortir du canvas
			newX = Math.max(0, Math.min(this.gameCanvas.width - 100, newX));
			newY = Math.max(0, Math.min(this.gameCanvas.height - 100, newY));
			// appliquer la position
			this.tank.pos_x = newX;
			this.tank.pos_y = newY;

			const tankCenterX = this.tank.pos_x + this.tank.width / 2;
            const tankCenterY = this.tank.pos_y + this.tank.height / 2;

            this.tank.angle = Math.atan2(mouse.y - tankCenterY, mouse.x - tankCenterX) + Math.PI / 2;

		}

    }

}
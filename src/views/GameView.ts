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
			let active:boolean = false;
			if(keys.ArrowRight || keys.ArrowDown || keys.ArrowUp || keys.ArrowLeft){
				if(keys.ArrowRight) if(this.tank.pos_x + 100 < this.gameCanvas.width) {
					if(active) {
						this.tank.pos_x += this.tank.speed;
					}else{
						this.tank.pos_x += this.tank.move();
					}
					active = true;
				}
				if(keys.ArrowLeft) if(this.tank.pos_x > 0){ 
					if(active) {
						this.tank.pos_x -= this.tank.speed;
					}else{
						this.tank.pos_x -= this.tank.move();
					}
					active = true
				
				}
				if(keys.ArrowUp) if(this.tank.pos_y > 0) {
					if(active) {
						this.tank.pos_y -= this.tank.speed;
					}else{
						this.tank.pos_y -= this.tank.move();
					}
					active = true; 
				}
				if(keys.ArrowDown) if(this.tank.pos_y + 100 < this.gameCanvas.height){ 
					if(active) {
						this.tank.pos_y += this.tank.speed;
					}else{
						this.tank.pos_y += this.tank.move();
					}
					active = true;
				}
			}else{
				active = false;
				this.tank.decelerate();
			}

		}
		if(mode === "mouse"){
			this.moveMouse();
		}

    }

	moveMouse(){
		let newX = this.tank.pos_x + (mouse.x - this.tank.pos_x) * 0.05;
		let newY = this.tank.pos_y + (mouse.y - this.tank.pos_y) * 0.05;
		newX = Math.max(0, Math.min(this.gameCanvas.width - 100, newX));
		newY = Math.max(0, Math.min(this.gameCanvas.height - 100, newY));
		this.tank.pos_x = newX;
		this.tank.pos_y = newY;
	}

}
import Tank from '../Tank.ts';
import View from './View.ts';

import { keys } from '../game.ts';
import BonusManager from '../bonus/BonusManager.ts';
let mouse = { x: 0, y: 0 };
let mode = "keyboard";

const DEFAULT_USERNAME = "Joueur1";

export default class GameView extends View {
	/**
	 * Page de jeu
	 * @param {Element} element balise HTML dans laquelle la vue peut s'afficher
	 */

	tank: Tank;
	gameCanvas: HTMLCanvasElement;
	gameContext: CanvasRenderingContext2D;
	controlSwitch: HTMLButtonElement;
	gameTimer: HTMLElement;
	startTime: number;
	elapsedTime: number; // temps écoulé en secondes
	userName: string;

	bonusManager: BonusManager;


	constructor(element: HTMLElement) {
		super(element);

		this.userName = DEFAULT_USERNAME;

		this.bonusManager = new BonusManager();

		// TIMER
		this.gameTimer = this.element.querySelector<HTMLSpanElement>("#gameTimer")!;
		this.startTime = 0;
		this.elapsedTime = 0;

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
		// TIMER
		const now = performance.now();
		this.elapsedTime = Math.round((now - this.startTime) / 1000);
		this.gameTimer.textContent = `Timer : ${this.elapsedTime}s`;

		this.draw();
		this.moveTank();
		this.bonusManager.update(this.gameContext);
		requestAnimationFrame(this.gameLoop);
	}


	private draw() {
		this.gameContext.clearRect(0, 0, this.gameCanvas.width, this.gameCanvas.height);
		this.tank.render(this.gameContext);
	}

	show(){
		super.show();

		this.bonusManager.showRandomBonus(this.gameCanvas.width, this.gameCanvas.height);

		this.userName = // récupère le nom de l'utilisateur
		// soit depuis le sessionStorage
		sessionStorage.getItem('userName') ||
		// soit depuis la popup de prompt
		window.prompt('Veuillez entrer votre pseudo', '') || 
		// soit username par défaut
		DEFAULT_USERNAME;

		// this.element.querySelector<HTMLSpanElement>('#pseudo')!.textContent = this.userName;

		// TIMER
		this.elapsedTime = 0; // reset le chrono
		this.startTime = performance.now();
		this.gameTimer.textContent = "Test "
		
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
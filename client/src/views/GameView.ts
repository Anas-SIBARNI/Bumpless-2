import View from './View.ts';

import { mouse } from '../../../common/variables.ts';

const DEFAULT_USERNAME = "Joueur1";

export default class GameView extends View {
	/**
	 * Page de jeu
	 * @param {Element} element balise HTML dans laquelle la vue peut s'afficher
	 */

	gameCanvas: HTMLCanvasElement;
	gameContext: CanvasRenderingContext2D;
	controlSwitch: HTMLButtonElement;
	gameTimer: HTMLElement;



	constructor(element: HTMLElement) {
		super(element);
		// TIMER
		this.gameTimer = this.element.querySelector<HTMLSpanElement>("#gameTimer")!;
		this.gameCanvas = this.element.querySelector<HTMLCanvasElement>('.gameCanvas')!;
		this.gameContext = this.gameCanvas.getContext('2d')!;
		this.controlSwitch = this.element.querySelector<HTMLButtonElement>('.controlSwitch')!;
		this.gameCanvas.addEventListener('mousemove', (e:MouseEvent) => {
			mouse.x = e.offsetX;
			mouse.y = e.offsetY;
		})

	}

	private draw() {
		this.gameContext.clearRect(0, 0, this.gameCanvas.width, this.gameCanvas.height);
		// this.tank.render(this.gameContext);
		requestAnimationFrame(this.draw);
	}

	show(){
		super.show();
		// soit depuis le sessionStorage
		sessionStorage.getItem('userName') ||
		// soit depuis la popup de prompt
		window.prompt('Veuillez entrer votre pseudo', '') || 
		// soit username par défaut
		DEFAULT_USERNAME;

		// this.element.querySelector<HTMLSpanElement>('#pseudo')!.textContent = this.userName;
		
		
	}

	

}
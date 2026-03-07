import Tank from '../Tank.ts';
import View from './View.ts';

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

}
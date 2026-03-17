import View from './View.ts';
import { socket } from '../main.ts';
import { initInputs } from "../input.ts";

const DEFAULT_USERNAME = "Joueur1";

export default class GameView extends View {
	gameCanvas: HTMLCanvasElement;
	gameContext: CanvasRenderingContext2D;
	controlSwitch: HTMLButtonElement;
	gameTimer: HTMLElement;

	player: { x: number, y: number } | null = null;
	tankImage: HTMLImageElement;

	constructor(element: HTMLElement) {
		super(element);

		this.gameTimer = this.element.querySelector<HTMLSpanElement>("#gameTimer")!;
		this.gameCanvas = this.element.querySelector<HTMLCanvasElement>('.gameCanvas')!;
		this.gameContext = this.gameCanvas.getContext('2d')!;
		this.controlSwitch = this.element.querySelector<HTMLButtonElement>('.controlSwitch')!;

		this.gameCanvas.width = 1024;
		this.gameCanvas.height = 768;

		this.tankImage = new Image();
		this.tankImage.src = 'assets/image/Tank/player1_step1.png';

		socket.on('gameState', (serverPlayer) => {
			this.player = serverPlayer;
		});
	}

	private draw = () => {
		this.gameContext.clearRect(0, 0, this.gameCanvas.width, this.gameCanvas.height);
		// @ts-ignore
		this.gameContext.drawImage(this.tankImage, this.player.x, this.player.y, 112, 112);
		requestAnimationFrame(this.draw);
	}

	show() {
		super.show();
		const userName = sessionStorage.getItem('userName') || window.prompt('Veuillez entrer votre pseudo', '') || DEFAULT_USERNAME;
		socket.emit('playerJoin', userName);
		initInputs();
		requestAnimationFrame(this.draw);
	}
}
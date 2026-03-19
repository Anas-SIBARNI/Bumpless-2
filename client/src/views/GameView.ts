import View from './View.ts';
import { socket } from '../main.ts';
import { initInputs } from "../input.ts";
import type Tank from '../../../common/Tank.ts';

const DEFAULT_USERNAME = "Joueur1";
const DEFAULT_IMAGE_SRC = '/img/tank.png';


export default class GameView extends View {
	gameCanvas: HTMLCanvasElement;
	gameContext: CanvasRenderingContext2D;
	controlSwitch: HTMLButtonElement;
	gameTimer: HTMLElement;

	tankImage : HTMLImageElement;

	player: { x: number, y: number } | null = null;

	constructor(element: HTMLElement) {
		super(element);

		this.gameTimer = this.element.querySelector<HTMLSpanElement>("#gameTimer")!;
		this.gameCanvas = this.element.querySelector<HTMLCanvasElement>('.gameCanvas')!;
		this.gameContext = this.gameCanvas.getContext('2d')!;
		this.controlSwitch = this.element.querySelector<HTMLButtonElement>('.controlSwitch')!;

		this.gameCanvas.width = 1024;
		this.gameCanvas.height = 768;

		this.tankImage = new Image();
		this.tankImage.src = DEFAULT_IMAGE_SRC;
		

		socket.on("tankUpdate", tank => {
			this.draw(tank);
		});
	}

	draw(tank: Tank) {
		this.gameContext.clearRect(0, 0, this.gameCanvas.width, this.gameCanvas.height);
		this.render(tank);
	}

	show() {
		super.show();
		const userName = sessionStorage.getItem('userName') || window.prompt('Veuillez entrer votre pseudo', '') || DEFAULT_USERNAME;
		socket.emit('playerJoin', userName);
		initInputs();
	}

	render(tank: Tank){
		
		this.gameContext.save();

        // Déplacer l'origine du canvas au centre du tank
        this.gameContext.translate(tank.pos_x + tank.width / 2, tank.pos_y + tank.height / 2);

        // Appliquer la rotation
        this.gameContext.rotate(tank.angle);

        // Dessiner l'image du tank, en ajustant ses coordonnées car l'origine est maintenant au centre
        this.gameContext.drawImage(
            this.tankImage,
            -tank.width / 2, // Ajuster X
            -tank.height / 2, // Ajuster Y
        );

        // Restaurer l'état précédent du canvas
        this.gameContext.restore();
	}



}



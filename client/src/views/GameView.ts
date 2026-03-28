import View from './View.ts';
import { socket } from '../main.ts';
import { initInputs } from "../input.ts";
import {CANVAS_HEIGHT, CANVAS_WIDTH} from "../../../common/variables.ts";
import { VisualEntity } from "../../../common/VisualEntity.ts";
import Router from '../Router.ts';
import type { VisualEntityType } from '../../../common/types.ts';

export default class GameView extends View {
	gameCanvas: HTMLCanvasElement;
	gameContext: CanvasRenderingContext2D;
	gameTimer: HTMLElement;
	gameDefeated: HTMLElement;
	nbVaincus: number;
	time:number;
	startTime: number;
	images!: Record<VisualEntityType, HTMLImageElement>;
	gameEntities: Array<VisualEntity>;

	constructor(element: HTMLElement) {
		super(element);

		this.gameTimer = this.element.querySelector<HTMLSpanElement>("#gameTimer")!;
		this.gameDefeated = this.element.querySelector<HTMLSpanElement>("#gameDefeated")!;
		this.gameCanvas = this.element.querySelector<HTMLCanvasElement>('.gameCanvas')!;
		this.gameContext = this.gameCanvas.getContext('2d')!;

		this.gameCanvas.width = CANVAS_WIDTH;
		this.gameCanvas.height = CANVAS_HEIGHT;

		this.gameEntities = new Array<VisualEntity>;

		this.images = {
			"Player": new Image(),
			"Ennemie": new Image(),
			"Rocket": new Image(),
			"DurabilityBonus": new Image(),
			"SpeedBonus": new Image(),
			"FastEnemy": new Image(),
			"ArmoredEnemy": new Image(),
			"ShootEnemy": new Image()
		};
		this.images["SpeedBonus"].src = '/assets/image/items/wheel.png';
		this.images["DurabilityBonus"].src = '/assets/image/items/cle.png';
		this.images["Player"].src = "/img/tank-droite.png";
		this.images["Ennemie"].src = '/img/tank-droite.png';
		this.images["Rocket"].src = "/assets/image/items/missile.png";
		this.images["FastEnemy"].src = "/img/speedtank.png";
		this.images["ArmoredEnemy"].src = "/img/bigTank.png";
		this.images["ShootEnemy"].src = "/img/shootTank.png";
		this.time = 0;
		this.nbVaincus = 0;

		// MODIFICATION : Écoute de "gameUpdate" avec la nouvelle structure

		this.startTime = performance.now();
		this.getGameUpdate();
	}

	show() {
		super.show();
		this.resizeCanvas();
		window.addEventListener('resize', () => this.resizeCanvas());
		initInputs();
	}


	draw() {
		this.gameContext.clearRect(0, 0, this.gameCanvas.width, this.gameCanvas.height);
		this.renderATH();
		this.renderCanvas();
	}

	renderATH(){
		this.gameTimer.innerText = `temps : ${this.time} s`;
		this.gameDefeated.innerText = `Vaincus : ${this.nbVaincus} ennemies`;
	}

	renderCanvas(){
		this.gameEntities.forEach((entity) => {
			this.renderVisualEntity(entity)
		});
	}

	resizeCanvas() {
		const W = window.innerWidth;
		const H = window.innerHeight;

		if (W / H > CANVAS_WIDTH / CANVAS_HEIGHT) {
			this.gameCanvas.style.height = H + 'px';
			this.gameCanvas.style.width = (H * CANVAS_WIDTH / CANVAS_HEIGHT) + 'px';
		} else {
			this.gameCanvas.style.width = W + 'px';
			this.gameCanvas.style.height = (W * CANVAS_HEIGHT / CANVAS_WIDTH) + 'px';
		}
	}

	renderVisualEntity(entity: VisualEntity){
		const img = this.images[entity.entityType!];

		this.gameContext.save();
		this.gameContext.translate(entity.position[0] + entity.width / 2, entity.position[1] + entity.height / 2);
		this.gameContext.rotate(entity.angle);
		this.gameContext.drawImage(img, -entity.width / 2, -entity.height / 2, entity.width, entity.height);
		this.gameContext.restore();
	}

	getGameUpdate(){
		socket.on("gameUpdate", game => {
			if(game.isGameOver){
				Router.navigate("/rejouer");
			} else {
				this.time = game.gameTime;
				this.nbVaincus = game.nbVaincus;
				this.gameEntities = [
					...(game.tanks),
					...(game.enemies),
					...(game.currentRockets),
					...(game.bonuses),
				];
				console.log("entityTypes reçus :", this.gameEntities.map(e => e.entityType));

				this.draw();
			}
		});
	}
}
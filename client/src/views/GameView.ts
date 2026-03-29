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
	gameDurability: HTMLElement;
	currentDurability: number;
	constructor(element: HTMLElement) {
		super(element);

		this.gameTimer = this.element.querySelector<HTMLSpanElement>("#gameTimer")!;
		this.gameDefeated = this.element.querySelector<HTMLSpanElement>("#gameDefeated")!;
		this.gameCanvas = this.element.querySelector<HTMLCanvasElement>('.gameCanvas')!;
		this.gameContext = this.gameCanvas.getContext('2d')!;
		this.gameDurability = this.element.querySelector<HTMLSpanElement>("#gameDurability")!;
		this.currentDurability = 0;
		this.gameCanvas.width = CANVAS_WIDTH;
		this.gameCanvas.height = CANVAS_HEIGHT;

		this.gameEntities = new Array<VisualEntity>;

		this.images = {
			"Player": new Image(),
			"Ennemie": new Image(),
			"Rocket": new Image(),
			"Laser": new Image(),
			"HomingMissile": new Image(),			
			"DurabilityBonus": new Image(),
			"LaserBonus": new Image(),
			"SpeedBonus": new Image(),
			"HomingMissileBonus": new Image(),			
			"FastEnemy": new Image(),
			"ArmoredEnemy": new Image(),
			"ShootEnemy": new Image(),
		};
		this.images["SpeedBonus"].src = '/assets/images/items/wheel.png';
		this.images["DurabilityBonus"].src = '/assets/images/items/cle.png';
		this.images["HomingMissileBonus"].src = '/assets/images/items/target.png';
		this.images["LaserBonus"].src = '/assets/images/items/laser.png';
		this.images["Player"].src = "/assets/images/tanks/tank1.png";
		this.images["Ennemie"].src = '/assets/images/tanks/tank-ennemie1.png';
		this.images["Rocket"].src = "/assets/images/items/missile.png";
		this.images["HomingMissile"].src = "/assets/images/items/missile2.png";
		this.images["Laser"].src = "/assets/images/items/laser.png";
		this.images["FastEnemy"].src = "/assets/images/tanks/tank-ennemie2.png";
		this.images["ArmoredEnemy"].src = "/assets/images/tanks/tank-ennemie3.png";
		this.images["ShootEnemy"].src = "/assets/images/tanks/tank-ennemie3.png";
		this.time = 0;
		this.nbVaincus = 0;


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
		this.gameDefeated.innerText = `	Vaincus : ${this.nbVaincus} ennemies`;
		if (this.gameDurability.children.length !== this.currentDurability) {

			this.gameDurability.innerHTML = '	durabilité :'; // On vide le conteneur

			// On ajoute autant d'images qu'il y a de points de durabilité
			for(let i = 0; i < this.currentDurability; i++) {
				const img = document.createElement('img');
				img.src = '/assets/images/items/cle.png';

				// Taille de l'icône (ajustez w-6 h-6 avec Tailwind si vous les voulez plus grosses)
				img.className = 'w-6 h-6 object-contain';

				this.gameDurability.appendChild(img);
			}
		}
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
				 // --- CORRECTION : Recherche de la durabilité dans le tableau ---
				if (game.tanks && socket.id) {
					// On cherche le tank dont l'id correspond à notre socket
					const monTank = game.tanks.find((t: any) => t.id === socket.id);
					if (monTank) {
						this.currentDurability = monTank.durability;
					}
				}
				this.gameEntities = [
					...(game.tanks),
					...(game.enemies),
					...(game.currentRockets),
					...(game.bonuses),
				];


				this.draw();
			}
		});
	}
}
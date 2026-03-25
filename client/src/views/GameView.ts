import View from './View.ts';
import { socket } from '../main.ts';
import { initInputs } from "../input.ts";
import type Tank from '../../../common/Tank.ts';
import type { BaseEnemy } from '../../../common/BaseEnemy.ts';
import {CANVAS_HEIGHT, CANVAS_WIDTH} from "../../../common/variables.ts";
import type Rocket from '../../../common/Rocket.ts';
import type { BonusType } from '../../../common/types.ts';
import type Bonus from '../../../common/Bonus.ts';
import Router from '../Router.ts';

const DEFAULT_USERNAME = "Joueur1";
const DEFAULT_IMAGE_SRC = '/img/tank-droite.png';
const ENEMY_IMAGE_SRC = '/img/tank.png';
const ROCKET_IMAGE_SRC = 'assets/image/items/missile.png';
const TARGET_IMAGE_SRC = 'assets/image/items/target.png';


export default class GameView extends View {
	gameCanvas: HTMLCanvasElement;
	gameContext: CanvasRenderingContext2D;
	gameTimer: HTMLElement;
	gameDefeated: HTMLElement;
	nbVaincus: number;
	tankImage : HTMLImageElement;
	time:number;
	player: { x: number, y: number } | null = null;
	enemyImage: HTMLImageElement;
	rocketImage: HTMLImageElement;
	targetImage: HTMLImageElement;
	currentTank: Tank | null = null;
	currentEnemies: Array<BaseEnemy> = [];
	currentRockets: Array<Rocket> = [];
	bonusImages: Record<BonusType, HTMLImageElement>; // https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type
	bonuses: Bonus[];
	startTime:number;
	
	constructor(element: HTMLElement) {
		super(element);

		this.gameTimer = this.element.querySelector<HTMLSpanElement>("#gameTimer")!;
		this.gameDefeated = this.element.querySelector<HTMLSpanElement>("#gameDefeated")!;
		this.gameCanvas = this.element.querySelector<HTMLCanvasElement>('.gameCanvas')!;
		this.gameContext = this.gameCanvas.getContext('2d')!;

		this.gameCanvas.width = CANVAS_WIDTH;
		this.gameCanvas.height = CANVAS_HEIGHT;

		this.tankImage = new Image();
		this.tankImage.src = DEFAULT_IMAGE_SRC;

		this.enemyImage = new Image();
		this.enemyImage.src = ENEMY_IMAGE_SRC;
		
		this.rocketImage = new Image();
		this.rocketImage.src = ROCKET_IMAGE_SRC;

		this.targetImage = new Image();
		this.targetImage.src = TARGET_IMAGE_SRC;


		// BONUS
		this.bonusImages = {
			"speed": new Image(),
			"durability": new Image()
		};

		this.bonusImages["speed"].src = '/assets/image/items/wheel.png';
		this.bonusImages["durability"].src = '/assets/image/items/cle.png';

		this.bonuses = [];
		
		this.time = 0;
		this.nbVaincus = 0;
		// events server

		socket.on("gameUpdate", game => {
			if(game.tank.durability <=0){
				Router.navigate("/rejouer");
			}else{
				this.currentTank = game.tank;
				this.currentEnemies = game.enemies as BaseEnemy[];
				this.currentRockets = game.currentRockets as Array<Rocket>;
				this.bonuses = game.bonuses as Bonus[];
				this.time = game.gameTime;
				this.nbVaincus = game.nbVaincus;
				this.drawScene();
			}

		});
		this.startTime = performance.now();
	}

	draw() {
		this.gameContext.clearRect(0, 0, this.gameCanvas.width, this.gameCanvas.height);
	}

	show() {
		super.show();
		const userName = sessionStorage.getItem('userName') || DEFAULT_USERNAME;
		socket.emit('playerJoin', userName);
		this.resizeCanvas();
    	window.addEventListener('resize', () => this.resizeCanvas());
		initInputs();
	}

	render(tank: Tank){
		this.gameContext.save();

        // Déplacer l'origine du canvas au centre du tank
        this.gameContext.translate(tank.position[0] + tank.width / 2, tank.position[1] + tank.height / 2);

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
	drawScene() {
		this.gameContext.clearRect(0, 0, this.gameCanvas.width, this.gameCanvas.height);

		if (this.currentTank) {
			this.renderTank(this.currentTank);
		}

		for (const enemy of this.currentEnemies) {
			this.renderEnemy(enemy);
		}

		this.currentRockets.forEach(rocket => this.renderRocket(rocket));

		// dessiner tous les bonus
		this.bonuses.forEach(bonus => {
			this.renderBonus(bonus);
		})	
		
		this.gameTimer.innerText = `temps : ${this.time} s`;
		this.gameDefeated.innerText = `Vaincus : ${this.nbVaincus} ennemies`;
	}

	renderTank(tank: Tank) {
		this.gameContext.save();
		this.gameContext.translate(tank.position[0] + tank.width / 2, tank.position[1] + tank.height / 2);
		this.gameContext.rotate(tank.angle);
		this.gameContext.drawImage(
			this.tankImage,
			-tank.width / 2,
			-tank.height / 2,
			tank.height,
			tank.width
		);
		this.gameContext.restore();
	}

	renderEnemy(enemy: BaseEnemy) {
		this.gameContext.save();
		this.gameContext.translate(enemy.position[0], enemy.position[1]);
		const angle = Math.atan2(enemy.vector[1], enemy.vector[0]);
		const corrected = angle + Math.PI / 2;
		this.gameContext.rotate(corrected);
		this.gameContext.drawImage(
			this.enemyImage,
			-enemy.width / 2,
			-enemy.height / 2,
			enemy.width,
			enemy.height
		);
		this.gameContext.restore();
	}

	renderRocket(rocket: Rocket) {
		this.gameContext.save();
		const angle = Math.atan2(rocket.vector[1], rocket.vector[0]);
		this.gameContext.translate(rocket.position[0], rocket.position[1]);
		this.gameContext.rotate(angle);
		this.gameContext.drawImage(
			this.rocketImage,
			rocket.width,  // dx: centré horizontalement
			-rocket.height/2,     // dy: ancre au bas (pointe vers le haut)
			rocket.width,       // dw
			rocket.height       // dh
		);
		this.gameContext.restore();

		if (rocket.targetPosition) {
			this.gameContext.save();
			this.gameContext.translate(rocket.targetPosition[0], rocket.targetPosition[1]);
			
			const pulse = 1.3 + Math.sin(Date.now() / 400) * 0.90; // oscille entre 0.8 et 1.2
			const size = rocket.width * pulse;
			
			this.gameContext.drawImage(
				this.targetImage,
				-size / 2,
				-size / 2,
				size,
				size
			);
			this.gameContext.restore();
		}

	}

	renderBonus(bonus: Bonus){
		const img: HTMLImageElement = this.bonusImages[bonus.type];

		if (img) {
			this.gameContext.save();

			// Déplacer l'origine du canvas au centre du bonus
			this.gameContext.translate(bonus.position[0] + bonus.width / 2, bonus.position[1] + bonus.height / 2);

			// Appliquer la rotation
			this.gameContext.rotate(bonus.angle);

			// Dessiner l'image du bonus, en ajustant ses coordonnées car l'origine est maintenant au centre
			this.gameContext.drawImage(
				img,
				-bonus.width / 2, // Ajuster X
				-bonus.height / 2, // Ajuster Y
				bonus.width,
				bonus.height
			);

			// Restaurer l'état précédent du canvas
			this.gameContext.restore();

		} else console.log("problème image bonus");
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

}



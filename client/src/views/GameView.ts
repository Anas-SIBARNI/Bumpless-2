import View from './View.ts';
import { socket } from '../main.ts';
import { initInputs } from "../input.ts";
import type Tank from '../../../common/Tank.ts';
<<<<<<< HEAD
import type { BaseEnemy } from '../../../common/BaseEnemy.ts';
import { CANVAS_HEIGHT, CANVAS_WIDTH } from "../../../common/variables.ts";
import type Bonus from '../../../common/Bonus.ts';
import type { BonusType } from '../../../common/types.ts';
import type { List } from 'postcss/lib/list';
import Router from '../Router.ts';
=======
import { BaseEnemy } from '../../../common/BaseEnemy.ts';
import {CANVAS_HEIGHT, CANVAS_WIDTH} from "../../../common/variables.ts";
import type Rocket from '../../../common/Rocket.ts';
>>>>>>> feature/projectile

const DEFAULT_USERNAME = "Joueur1";
const DEFAULT_IMAGE_SRC = '/img/tank.png';
const ENEMY_IMAGE_SRC = '/img/tank.png';
const ROCKET_IMAGE_SRC = 'assets/image/items/missile.png';


export default class GameView extends View {
	gameCanvas: HTMLCanvasElement;
	gameContext: CanvasRenderingContext2D;
	gameTimer: HTMLElement;

	tankImage: HTMLImageElement;

	player: { x: number, y: number } | null = null;
	enemyImage: HTMLImageElement;
	rocketImage: HTMLImageElement;
	currentTank: Tank | null = null;
	currentEnemies: Array<BaseEnemy> = [];
<<<<<<< HEAD
	bonusImages: Record<BonusType, HTMLImageElement>; // https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type
	bonuses: Bonus[];


=======
	currentRockets: Array<Rocket> = [];
>>>>>>> feature/projectile
	constructor(element: HTMLElement) {
		super(element);

		this.gameTimer = this.element.querySelector<HTMLSpanElement>("#gameTimer")!;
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



		// BONUS
		this.bonusImages = {
			"speed": new Image(),
			"damage": new Image()
		};

		this.bonusImages["speed"].src = '/assets/image/items/wheel.png';

		this.bonuses = [];


		// events server

		socket.on("gameUpdate", game => {
			if(game.tank.durability <=0){
				Router.navigate("/rejouer");
			}else{
				this.currentTank = game.tank;
				this.currentEnemies = game.enemies as BaseEnemy[];
				this.bonuses = game.bonuses as Bonus[];
				this.drawScene();
			}

		});

<<<<<<< HEAD
=======
		socket.on("enemiesUpdate", enemies => {
			this.currentEnemies = enemies;
			this.drawScene();
		});

		socket.on("rocketsUpdate", rockets => {
			this.currentRockets = rockets;
			this.drawScene();
		});
	}

	draw(tank: Tank) {
		this.gameContext.clearRect(0, 0, this.gameCanvas.width, this.gameCanvas.height);
>>>>>>> feature/projectile
	}

	show() {
		super.show();
		const userName = sessionStorage.getItem('userName') || window.prompt('Veuillez entrer votre pseudo', '') || DEFAULT_USERNAME;
		socket.emit('playerJoin', userName);
		initInputs();
	}

	render(tank: Tank) {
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
	drawScene() {
		this.gameContext.clearRect(0, 0, this.gameCanvas.width, this.gameCanvas.height);

		if (this.currentTank) {
			this.renderTank(this.currentTank);
		}

		for (const enemy of this.currentEnemies) {
			this.renderEnemy(enemy);
		}

<<<<<<< HEAD
		// dessiner tous les bonus
		this.bonuses.forEach(bonus => {
			this.renderBonus(bonus);
		})
=======
		this.currentRockets.forEach(rocket => this.renderRocket(rocket, this.currentEnemies[1]));

		
>>>>>>> feature/projectile
	}

	renderTank(tank: Tank) {
		this.gameContext.save();
		this.gameContext.translate(tank.pos_x + tank.width / 2, tank.pos_y + tank.height / 2);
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
		this.gameContext.translate(enemy.x, enemy.y);
		this.gameContext.drawImage(
			this.enemyImage,
			-enemy.width / 2,
			-enemy.height / 2,
			enemy.width,
			enemy.height
		);
		this.gameContext.restore();
	}

<<<<<<< HEAD
	renderBonus(bonus: Bonus){
		const img: HTMLImageElement = this.bonusImages[bonus.type];

		if (img) {
			this.gameContext.save();

			// Déplacer l'origine du canvas au centre du bonus
			this.gameContext.translate(bonus.pos_x + bonus.width / 2, bonus.pos_y + bonus.height / 2);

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
=======
	renderRocket(rocket: Rocket, p0: BaseEnemy) {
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
	}
}
>>>>>>> feature/projectile


}
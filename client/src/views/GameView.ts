import View from './View.ts';
import { socket } from '../main.ts';
import { initInputs } from "../input.ts";
import type Tank from '../../../common/Tank.ts';
import type Bonus from '../../../common/Bonus.ts';
import type { BonusType } from '../../../common/types.ts';

const DEFAULT_USERNAME = "Joueur1";
const DEFAULT_IMAGE_SRC = '/img/tank.png';


export default class GameView extends View {
	gameCanvas: HTMLCanvasElement;
	gameContext: CanvasRenderingContext2D;
	gameTimer: HTMLElement;

	tankImage : HTMLImageElement;

	bonusImages: Record<BonusType, HTMLImageElement>; // https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type
	bonuses: Bonus[];


	constructor(element: HTMLElement) {
		super(element);

		this.gameTimer = this.element.querySelector<HTMLSpanElement>("#gameTimer")!;
		this.gameCanvas = this.element.querySelector<HTMLCanvasElement>('.gameCanvas')!;
		this.gameContext = this.gameCanvas.getContext('2d')!;

		this.gameCanvas.width = 1024;
		this.gameCanvas.height = 768;

		this.tankImage = new Image();
		this.tankImage.src = DEFAULT_IMAGE_SRC;



		// BONUS
		this.bonusImages = {
			"speed": new Image(),
			"damage": new Image()
		};

		this.bonusImages["speed"].src = '/assets/image/items/wheel.png';

		this.bonuses = [];


		

		// events server
		socket.on("tankUpdate", tank => {
			this.draw(tank);
		});

		socket.on("bonusUpdate", bonuses => {
			console.log(bonuses);
			this.bonuses = bonuses;
		});
	}

	draw(tank: Tank) {
		// nettoyer tous le canvas
		this.gameContext.clearRect(0, 0, this.gameCanvas.width, this.gameCanvas.height);

		// dessiner tous les bonus
		this.bonuses.forEach(bonus => {
			this.renderBonus(bonus);
		})

		// dessiner le tank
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

	renderBonus(bonus: Bonus){
		const img : HTMLImageElement = this.bonusImages[bonus.type];

		if(img){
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
}



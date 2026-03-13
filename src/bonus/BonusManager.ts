import Bonus from './Bonus';
import SpeedBonus from './SpeedBonus';

export default class BonusManager {
    private bonuses: Bonus[] = [];

    constructor() {}

    /**
     * Génère un bonus à des coordonnées aléatoires
     */
    showRandomBonus(canvasWidth: number, canvasHeight: number) {
        const x = Math.random() * (canvasWidth);
        const y = Math.random() * (canvasHeight);

        // Instanciation du bonus (évolutif vers un switch/case plus tard)
        const newBonus = new SpeedBonus(x, y, '/assets/image/items/wheel.png');
        this.bonuses.push(newBonus);
    }

    /**
     * Boucle de mise à jour
     */
    update(context: CanvasRenderingContext2D) {
        for (let i = 0; i < this.bonuses.length; i++) {
            const bonus = this.bonuses[i];

            bonus.render(context);
        }
    }


    
}
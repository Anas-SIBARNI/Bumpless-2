import type Tank from "../Tank";


const DEFAULT_ANGLE = 0;
const DEFAULT_IMAGE_SRC = '/img/tank.png';

export default class Bonus {
    
    pos_x: number;
    pos_y: number;
    angle: number;

    image: HTMLImageElement | null; // image du tank
    width: number;
    height: number;

    constructor(initial_x: number, initial_y: number, imageSrc?: string) {
        this.pos_x = initial_x;
        this.pos_y = initial_y;
        this.angle = DEFAULT_ANGLE;

        this.image = typeof Image != 'undefined' ? new Image() : null;
        if(this.image) this.image.src = imageSrc ? imageSrc : DEFAULT_IMAGE_SRC;
        this.width = 0;
        this.height = 0;

        if(this.image){
            this.image.onload = () => {
                this.width = this.image!.naturalWidth;
                this.height = this.image!.naturalHeight;
            };
        }

    }

    render(context: CanvasRenderingContext2D) {
        // Sauvegarder l'état actuel du canvas
        context.save();

        // Déplacer l'origine du canvas au centre du bonus
        context.translate(this.pos_x + this.width / 2, this.pos_y + this.height / 2);

        // Appliquer la rotation
        context.rotate(this.angle);

        // Dessiner l'image du bonus, en ajustant ses coordonnées car l'origine est maintenant au centre
        context.drawImage(
            this.image!,
            -this.width / 2, // Ajuster X
            -this.height / 2, // Ajuster Y
        );

        // Restaurer l'état précédent du canvas
        context.restore();
    }

    bonusEffect(tank: Tank) {
        throw new Error('Méthode à définir dans les bonus qui extends class Bonus.');
    }
}

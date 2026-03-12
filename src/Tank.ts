
const MAX_DURABILITY = 100;
const MAX_SPEED = 20;
const ROTATION_SPEED = 5;
const DEFAULT_ANGLE = 0;
const DEFAULT_IMAGE_SRC = '/img/tank.png';
export const DEFAULT_SPEED = 1;

export default class Tank {
    durability: number;
    speed: number;
    pos_x: number;
    pos_y: number;
    rotation_speed: number;
    angle: number;
    
    image: HTMLImageElement | null; // image du tank
    width: number;
    height: number;
    
    constructor(initial_x: number, initial_y: number, imageSrc?: string) {
        this.durability = MAX_DURABILITY;
        this.speed = DEFAULT_SPEED;
        this.pos_x = initial_x;
        this.pos_y = initial_y;
        this.rotation_speed = ROTATION_SPEED;
        this.angle = DEFAULT_ANGLE;
        this.width = 0;
        this.height = 0;
        
        this.image = typeof Image != 'undefined' ? new Image() : null; // en environnement de test il n'y a pas de d'Image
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
        
        // Déplacer l'origine du canvas au centre du tank
        context.translate(this.pos_x + this.width / 2, this.pos_y + this.height / 2);

        // Appliquer la rotation
        context.rotate(this.angle);
        
        // Dessiner l'image du tank, en ajustant ses coordonnées car l'origine est maintenant au centre
        context.drawImage(
            this.image!,
            -this.width / 2, // Ajuster X
            -this.height / 2, // Ajuster Y
        );
        
        // Restaurer l'état précédent du canvas
        context.restore();
    }
    
    move(){
        if(this.speed < MAX_SPEED){
            this.speed += 0.25;
        }
        return this.speed;
    }
    
    decelerate(){
        while(this.speed > DEFAULT_SPEED){
            this.speed  = this.speed * 0.75;
        }
        if(this.speed < DEFAULT_SPEED){
            this.speed = DEFAULT_SPEED;
        }
    }
    
    speedBonus(amount: number) {
        throw new Error("Method not implemented.");
    }
    
}

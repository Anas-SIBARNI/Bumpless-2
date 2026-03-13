
const MAX_DURABILITY = 100;
const SPEED = 1;
const MAX_SPEED = 20;
const ROTATION_SPEED = 5;
const DEFAULT_ANGLE = 0;
const DEFAULT_IMAGE_SRC = '/img/tank.png';

import { CANVAS_HEIGHT, CANVAS_WIDTH, keys } from "../common/variables";
import { mouse } from "../common/variables";
import { mode } from "../common/variables";

export default class Tank {
    durability: number;
    speed: number;
    pos_x: number;
    pos_y: number;
    rotation_speed: number;
    angle: number;

    image: HTMLImageElement; // image du tank
    width: number;
    height: number;

    constructor(initial_x: number, initial_y: number, imageSrc?: string) {
        this.durability = MAX_DURABILITY;
        this.speed = SPEED;
        this.pos_x = initial_x;
        this.pos_y = initial_y;
        this.rotation_speed = ROTATION_SPEED;
        this.angle = DEFAULT_ANGLE;

        this.image = new Image();
        this.image.src = imageSrc ? imageSrc : DEFAULT_IMAGE_SRC;
        this.width = 0;
        this.height = 0;

        this.image.onload = () => {
            this.width = this.image.naturalWidth;
            this.height = this.image.naturalHeight;
        };

    }

    // render(context: CanvasRenderingContext2D) {
    //     // Sauvegarder l'état actuel du canvas
    //     context.save();

    //     // Déplacer l'origine du canvas au centre du tank
    //     context.translate(this.pos_x + this.width / 2, this.pos_y + this.height / 2);

    //     // Appliquer la rotation
    //     context.rotate(this.angle);

    //     // Dessiner l'image du tank, en ajustant ses coordonnées car l'origine est maintenant au centre
    //     context.drawImage(
    //         this.image,
    //         -this.width / 2, // Ajuster X
    //         -this.height / 2, // Ajuster Y
    //     );

    //     // Restaurer l'état précédent du canvas
    //     context.restore();
    // }

    move(){
        if(this.speed < MAX_SPEED){
            this.speed += 0.25;
        }
        return this.speed;
    }

    decelerate(){
        while(this.speed > SPEED){
            this.speed  = this.speed * 0.75;
        }
        if(this.speed < SPEED){
            this.speed = SPEED;
        }
    }

    moveTank(){
        if(mode === "keyboard"){
            let active:boolean = false;
            if(keys.ArrowRight || keys.ArrowDown || keys.ArrowUp || keys.ArrowLeft){
                if(keys.ArrowRight) if(this.pos_x + 100 < CANVAS_WIDTH) {
                    if(active) {
                        this.pos_x += this.speed;
                    }else{
                        this.pos_x += this.move();
                    }
                    active = true;
                }
                if(keys.ArrowLeft) if(this.pos_x > 0){ 
                    if(active) {
                        this.pos_x -= this.speed;
                    }else{
                        this.pos_x -= this.move();
                    }
                    active = true
                
                }
                if(keys.ArrowUp) if(this.pos_y > 0) {
                    if(active) {
                        this.pos_y -= this.speed;
                    }else{
                        this.pos_y -= this.move();
                    }
                    active = true; 
                }
                if(keys.ArrowDown) if(this.pos_y + 100 < CANVAS_HEIGHT){ 
                    if(active) {
                        this.pos_y += this.speed;
                    }else{
                        this.pos_y += this.move();
                    }
                    active = true;
                }
            }else{
                active = false;
                this.decelerate();
            }

        }
        if(mode === "mouse"){
            // calcul du déplacement vers la souris
            let newX = this.pos_x + (mouse.x - this.pos_x) * 0.05;
            let newY = this.pos_y + (mouse.y - this.pos_y) * 0.05;
            // empêcher de sortir du canvas
            newX = Math.max(0, Math.min(CANVAS_WIDTH - 100, newX));
            newY = Math.max(0, Math.min(CANVAS_HEIGHT - 100, newY));
            // appliquer la position
            this.pos_x = newX;
            this.pos_y = newY;

            const tankCenterX = this.pos_x + this.width / 2;
            const tankCenterY = this.pos_y + this.height / 2;

            this.angle = Math.atan2(mouse.y - tankCenterY, mouse.x - tankCenterX) + Math.PI / 2;

        }

    }
    
    
}

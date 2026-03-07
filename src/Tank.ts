
const MAX_DURABILITY = 100;
const SPEED = 5;
const ROTATION_SPEED = 5;
const DEFAULT_ANGLE = 0;
const DEFAULT_IMAGE_SRC = '/img/tank.png';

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

    constructor() {
        this.durability = MAX_DURABILITY;
        this.speed = SPEED;
        this.pos_x = 0;
        this.pos_y = 0;
        this.rotation_speed = ROTATION_SPEED;
        this.angle = DEFAULT_ANGLE;

        this.image = new Image();
        this.image.src = DEFAULT_IMAGE_SRC;
        this.width = 0;
        this.height = 0;

        this.image.onload = () => {
            this.width = this.image!.naturalWidth;
            this.height = this.image!.naturalHeight;
        };

    }

    

}

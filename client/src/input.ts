import type { Direction } from '../../common/types.ts';
import { socket } from './main.ts';


const direction : Direction = {
    right: false,
    left: false,
    up: false,
    down: false,
    shoot: false,
    mouseX: 0,
    mouseY: 0
}

function emitDirection() {
    socket.emit('directionUpdate', direction);
}

function handleKeyDown(event: KeyboardEvent) {
    direction.mouseX = undefined;
    direction.mouseY = undefined;

    switch (event.code) {
        case "ArrowRight":
        case "KeyD":
            direction.right = true;
            break;
        case "ArrowLeft":
        case "KeyA":
            direction.left = true;
            break;
        case "ArrowUp":
        case "KeyW":
            direction.up = true;
            break;
        case "ArrowDown":
        case "KeyS":
            direction.down = true;
            break;
        case "Space":
        case "ShiftLeft":
            direction.shoot = true;
            break;
        default:
            return;
    }
    emitDirection();
}

function handleKeyUp(event: KeyboardEvent) {
    switch (event.code) {
        case "ArrowRight":
        case "KeyD":
            direction.right = false;
            break;
        case "ArrowLeft":
        case "KeyA":
            direction.left = false;
            break;
        case "ArrowUp":
        case "KeyW":
            direction.up = false;
            break;
        case "ArrowDown":
        case "KeyS":
            direction.down = false;
            break;
        case "Space":
        case "ShiftLeft":
            direction.shoot = false;
            break;
        default:
            return;
    }
    emitDirection();
}

function handleMouseMove(event: MouseEvent){
    direction.mouseX = event.offsetX;
    direction.mouseY = event.offsetY;

    direction.up = false;
    direction.down = false;
    direction.right = false;
    direction.left = false;

    emitDirection();

}

export function initInputs() {
    document.onkeydown = handleKeyDown;
    document.onkeyup = handleKeyUp;
    document.onmousemove = handleMouseMove;
}
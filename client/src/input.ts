import type { Direction } from '../../common/types.ts';
import { socket } from './main.ts';


const direction : Direction = {
    right: false,
    left: false,
    up: false,
    down: false
}

function emitDirection() {
    socket.emit('directionUpdate', direction);
}

function handleKeyDown(event: KeyboardEvent) {
    console.log("Mode clavier !");
    delete direction.mouseX;
    delete direction.mouseY;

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
        default:
            return;
    }

    emitDirection();
}

function handleMouseMove(event: MouseEvent){
    console.log("Mode souris !");
    direction.mouseX = event.offsetX;
    direction.mouseY = event.offsetY;

    emitDirection();

}

export function initInputs() {
    document.onkeydown = handleKeyDown;
    document.onkeyup = handleKeyUp;
    document.onmousemove = handleMouseMove;
}
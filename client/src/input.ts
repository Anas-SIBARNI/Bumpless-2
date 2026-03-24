import type { MoveInfo } from '../../common/types.ts';
import { socket } from './main.ts';


const moveInfo : MoveInfo = {
    rotateRight: false,
    rotateLeft: false,
    moveForward: false,
    moveBack: false,

    mouseX: undefined,
    mouseY: undefined,

    shoot: false,

}

function emitMoveInfo() {
    socket.emit('moveInfoUpdate', moveInfo);
}

function handleKeyDown(event: KeyboardEvent) {
    moveInfo.mouseX = undefined;
    moveInfo.mouseY = undefined;

    switch (event.code) {
        case "ArrowRight":
        case "KeyD":
            moveInfo.rotateRight = true;
            break;
        case "ArrowLeft":
        case "KeyA":
            moveInfo.rotateLeft = true;
            break;
        case "ArrowUp":
        case "KeyW":
            moveInfo.moveForward = true;
            break;
        case "ArrowDown":
        case "KeyS":
            moveInfo.moveBack = true;
            break;
        case "Space":
        case "ShiftLeft":
            moveInfo.shoot = true;
            break;
        default:
            return;
    }
    emitMoveInfo();
}

function handleKeyUp(event: KeyboardEvent) {
    switch (event.code) {
        case "ArrowRight":
        case "KeyD":
            moveInfo.rotateRight = false;
            break;
        case "ArrowLeft":
        case "KeyA":
            moveInfo.rotateLeft = false;
            break;
        case "ArrowUp":
        case "KeyW":
            moveInfo.moveForward = false;
            break;
        case "ArrowDown":
        case "KeyS":
            moveInfo.moveBack = false;
            break;
        case "Space":
        case "ShiftLeft":
            moveInfo.shoot = false;
            break;
        default:
            return;
    }

    emitMoveInfo();
}

function handleMouseMove(event: MouseEvent){
    moveInfo.mouseX = event.offsetX;
    moveInfo.mouseY = event.offsetY;

    moveInfo.rotateLeft = false;
    moveInfo.rotateRight = false;
    moveInfo.moveForward = false;
    moveInfo.moveBack = false;

    emitMoveInfo();

}

export function initInputs() {
    document.onkeydown = handleKeyDown;
    document.onkeyup = handleKeyUp;
    document.onmousemove = handleMouseMove;
}
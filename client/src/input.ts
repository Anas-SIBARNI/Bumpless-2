import { keys } from '../../common/variables.ts';
import { socket } from './main.ts';



function emitKeysPressed() {
    socket.emit('keysPressed', keys);
}

function handleKeyDown(event: KeyboardEvent) {
    switch (event.code) {
        case "ArrowRight":
        case "KeyD":
            keys.ArrowRight = true;
            break;
        case "ArrowLeft":
        case "KeyA":
            keys.ArrowLeft = true;
            break;
        case "ArrowUp":
        case "KeyW":
            keys.ArrowUp = true;
            break;
        case "ArrowDown":
        case "KeyS":
            keys.ArrowDown = true;
            break;
        default:
            return;
    }
    emitKeysPressed();
}

function handleKeyUp(event: KeyboardEvent) {
    switch (event.code) {
        case "ArrowRight":
        case "KeyD":
            keys.ArrowRight = false;
            break;
        case "ArrowLeft":
        case "KeyA":
            keys.ArrowLeft = false;
            break;
        case "ArrowUp":
        case "KeyW":
            keys.ArrowUp = false;
            break;
        case "ArrowDown":
        case "KeyS":
            keys.ArrowDown = false;
            break;
        default:
            return;
    }

    emitKeysPressed();
}

export function initInputs() {
    document.onkeydown = handleKeyDown;
    document.onkeyup = handleKeyUp;
    console.log("Contrôles clavier activés !");
}
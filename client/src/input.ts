import { keys } from '../../common/variables.ts';
import { socket } from './main.ts';


let lastVector = { x: 0, y: 0 };

function emitDirectionVector() {
    let x = 0;
    let y = 0;

    if (keys.ArrowUp) y -= 1;
    if (keys.ArrowDown) y += 1;
    if (keys.ArrowLeft) x -= 1;
    if (keys.ArrowRight) x += 1;
    lastVector = { x, y };
    console.log(lastVector);
    socket.emit('playerDirection', lastVector);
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
    emitDirectionVector();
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

    emitDirectionVector();
}
export function initInputs() {
    document.onkeydown = handleKeyDown;
    document.onkeyup = handleKeyUp;
    console.log("Contrôles clavier activés !");
}
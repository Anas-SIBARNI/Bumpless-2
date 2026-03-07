document.onkeydown = handleKeyDown;
document.onkeyup = handleKeyUp;


export const keys = {
    ArrowRight: false,
    ArrowLeft: false,
    ArrowUp: false,
    ArrowDown: false
};

function handleKeyDown(event: KeyboardEvent) {
    console.log(event.code);

    switch (event.code) {
        // DROITE
        case "ArrowRight":
        case "KeyD":
            keys.ArrowRight = true;
            break;
            
        // GAUCHE (Q pour AZERTY, A pour QWERTY) : event.code (emplacement physique clavier) pas besoin de mettre Q
        case "ArrowLeft":
        case "KeyA":
            keys.ArrowLeft = true;
            break;

        // HAUT (Z pour AZERTY, W pour QWERTY) : event.code (emplacement physique) pas besoin de mettre Z
        case "ArrowUp":
        case "KeyW":
            keys.ArrowUp = true;
            break;

        // BAS
        case "ArrowDown":
        case "KeyS":
            keys.ArrowDown = true;
            break;
    }
}

function handleKeyUp(event: KeyboardEvent) {
    switch (event.code) {
        // DROITE
        case "ArrowRight":
        case "KeyD":
            keys.ArrowRight = false;
            break;

        // GAUCHE : event.code (emplacement physique clavier) pas besoin de mettre Q
        case "ArrowLeft":
        case "KeyA":
            keys.ArrowLeft = false;
            break;

        // HAUT : event.code (emplacement physique) pas besoin de mettre Z
        case "ArrowUp":
        case "KeyW":
            keys.ArrowUp = false;
            break;
            
        // BAS
        case "ArrowDown":
        case "KeyS":
            keys.ArrowDown = false;
            break;
    }
}
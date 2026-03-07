
document.onkeydown = handleKeyDown;
document.onkeyup = handleKeyUp;

export const keys = {
    ArrowRight: false,
    ArrowLeft: false,
    ArrowUp: false,
    ArrowDown: false
};

function handleKeyDown(event:KeyboardEvent){
    console.log(event.code);

    switch (event.code){
        case "ArrowRight":
            keys.ArrowRight = true;
            break;
            
        case "ArrowLeft":
            keys.ArrowLeft = true;
            break;

        
        case "ArrowUp":
            keys.ArrowUp = true;
            break;


        case "ArrowDown":
            keys.ArrowDown = true;
            break;

            
    }
}

function handleKeyUp(event:KeyboardEvent){

    switch (event.code){
        case "ArrowRight":
            keys.ArrowRight = false;
            break;


        case "ArrowLeft":
            keys.ArrowLeft = false;
            break;

        
        case "ArrowUp":
            keys.ArrowUp = false;
            break;


        case "ArrowDown":
            keys.ArrowDown = false;
            break;

            
    }

}

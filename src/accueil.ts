
document.querySelector<HTMLDivElement>('#accueil')!.innerHTML = `
    <div class="">

        
        <div class="flex gap-3 px-3 w-fit p-2 border-2 border-game-border cursor-pointer rounded-xl">
            <div class="flex items-center">
                <h1 class="text-3xl italic text-game-primary font-bold">BUMPLESS 2</h1>
            </div>
            <div class="flex h-15 ">
                <img src="img/tank.png" >
            </div>
        </div>


        <div class="grid grid-cols-2 grid-rows-[2fr_1fr] gap-4 my-5 border border-game-border rounded-xl p-5">

            <div class="border-2 border-game-border px-3 py-5 flex-col text-center rounded-lg transition delay-30 duration-150 ease-in-out hover:scale-103">

                <h3 class="text-game-primary text-3xl italic">Solo</h3>

                <div class="border-2 border-game-border rounded-lg my-2 h-35">
                    <!-- Ajouter une image du jeu solo -->
                </div>

                <button class="text-game-primary py-2 px-10 border-2 border-game-accent rounded-xl my-2 cursor-pointer"> Jouer </button>

            </div>

            <div class="border-2 border-game-border px-3 py-5 flex-col text-center rounded-lg transition delay-30 duration-150 ease-in-out hover:scale-103"">

                <h3 class="text-game-primary text-3xl italic">Multi-Joueur</h3>

                <div class="border-2 border-game-border rounded-lg my-2 h-35">
                    <!-- Ajouter une image du jeu multi -->
                </div>

                <button class="text-game-primary py-2 px-10 border-2 border-game-accent rounded-xl my-2 cursor-pointer"> Jouer </button>

            </div>

            <div class="grid grid-cols-[1fr_1fr_1fr_1.5fr] grid-rows-1 px-3 py-2 gap-3 border-2 border-game-border rounded-xl">

                <div class="flex p-2 border-2 border-game-border rounded-lg cursor-pointer">
                    <img src="img/tank.png">
                </div>

                <div class="flex p-2 border-2 border-game-border rounded-lg cursor-pointer">
                    <img src="img/tank2.png">
                </div>

                <div class="flex p-2 border-2 border-game-border rounded-lg cursor-pointer">
                    <img src="img/tank3.png">
                </div>

                <div class="flex-col p-3 text-center">
                    <h3 class="text-2xl text-game-primary mt-2">Vos Tanks</h3>

                    <button class="text-game-primary py-2 px-8 border-2 border-game-accent rounded-xl my-2 cursor-pointer"> Améliorer </button>

                </div>

            </div>

            <div class="border-2 border-game-border rounded-xl">

            </div>

        </div>
    </div>
    </div>
`


// document.querySelector<HTMLDivElement>('#accueil')!.innerHTML = `
//     <div class="">

//         <div class="flex justify-between">
//             <div class="flex gap-3 px-3 w-fit p-2 border-2 border-game-border cursor-pointer rounded-xl">
//                 <div class="flex items-center">
//                     <h1 class="text-3xl italic text-game-primary font-bold">BUMPLESS 2</h1>
//                 </div>
//                 <div class="flex h-15 ">
//                     <img src="img/tank.png" >
//                 </div>
//             </div>
//             <div class="flex gap-3 px-3 w-fit p-2 border-2 border-game-border cursor-pointer rounded-xl">
//                 <div class="flex items-center">
//                     <h1 class="text-2xl italic text-game-primary">SE CONNECTER</h1>
//                 </div>
//                 <div class="flex h-15 ">
//                     <svg width="64px" height="64px" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"> <path d="M2.00098 11.999L16.001 11.999M16.001 11.999L12.501 8.99902M16.001 11.999L12.501 14.999" stroke="#2563eb" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path> <path d="M9.00195 7C9.01406 4.82497 9.11051 3.64706 9.87889 2.87868C10.7576 2 12.1718 2 15.0002 2L16.0002 2C18.8286 2 20.2429 2 21.1215 2.87868C22.0002 3.75736 22.0002 5.17157 22.0002 8L22.0002 16C22.0002 18.8284 22.0002 20.2426 21.1215 21.1213C20.2429 22 18.8286 22 16.0002 22H15.0002C12.1718 22 10.7576 22 9.87889 21.1213C9.11051 20.3529 9.01406 19.175 9.00195 17" stroke="#2563eb" stroke-width="1.5" stroke-linecap="round"></path> </g></svg>
//                 </div>
//             </div>
//         </div>



//         <div class="grid grid-cols-2 grid-rows-[2fr_1fr] gap-4 my-5 border border-game-border rounded-xl p-5">

//             <div class="border-2 border-game-border px-3 py-5 flex-col text-center rounded-lg transition delay-30 duration-150 ease-in-out hover:scale-103">

//                 <h3 class="text-game-primary text-3xl italic">Solo</h3>

//                 <div class="border-2 border-game-border rounded-lg my-2 h-35">
//                     <!-- Ajouter une image du jeu solo -->
//                 </div>

//                 <button class="text-game-primary py-2 px-10 border-2 border-game-accent rounded-xl my-2 cursor-pointer"> Jouer </button>

//             </div>

//             <div class="border-2 border-game-border px-3 py-5 flex-col text-center rounded-lg transition delay-30 duration-150 ease-in-out hover:scale-103"">

//                 <h3 class="text-game-primary text-3xl italic">Multi-Joueur</h3>

//                 <div class="border-2 border-game-border rounded-lg my-2 h-35">
//                     <!-- Ajouter une image du jeu multi -->
//                 </div>

//                 <button class="text-game-primary py-2 px-10 border-2 border-game-accent rounded-xl my-2 cursor-pointer"> Jouer </button>

//             </div>

//             <div class="grid grid-cols-[1fr_1fr_1fr_1.5fr] grid-rows-1 px-3 py-2 gap-3 border-2 border-game-border rounded-xl">

//                 <div class="flex p-2 border-2 border-game-border rounded-lg cursor-pointer">
//                     <img src="img/tank.png">
//                 </div>

//                 <div class="flex p-2 border-2 border-game-border rounded-lg cursor-pointer">
//                     <img src="img/tank2.png">
//                 </div>

//                 <div class="flex p-2 border-2 border-game-border rounded-lg cursor-pointer">
//                     <img src="img/tank3.png">
//                 </div>

//                 <div class="flex-col p-3 text-center">
//                     <h3 class="text-2xl text-game-primary mt-2">Vos Tanks</h3>

//                     <button class="text-game-primary py-2 px-8 border-2 border-game-accent rounded-xl my-2 cursor-pointer"> Améliorer </button>

//                 </div>

//             </div>

//             <div class="px-3 py-2 gap-3 border-2 grid grid-cols-[2fr_1fr] border-game-border rounded-xl">

//                 <div class="flex flex-col items-center border-2 border-game-border rounded-lg cursor-pointer">
//                     <svg fill="#2563eb" width="100px" height="100px" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round" stroke="#CCCCCC" stroke-width="0.096"></g><g id="SVGRepo_iconCarrier"><path d="M22,7H16.333V4a1,1,0,0,0-1-1H8.667a1,1,0,0,0-1,1v7H2a1,1,0,0,0-1,1v8a1,1,0,0,0,1,1H22a1,1,0,0,0,1-1V8A1,1,0,0,0,22,7ZM7.667,19H3V13H7.667Zm6.666,0H9.667V5h4.666ZM21,19H16.333V9H21Z"></path></g></svg>                    
//                     <span class="text-game-primary">Tableau des scores</span>
//                 </div>

//                 <div class="flex flex-col items-center border-2 border-game-border rounded-lg cursor-pointer">
//                     <svg width="100px" height="100px" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" stroke="#2563eb"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"> <path d="M3.5 11V14C3.5 17.7712 3.5 19.6569 4.67157 20.8284C5.84315 22 7.72876 22 11.5 22H12.5C16.2712 22 18.1569 22 19.3284 20.8284M20.5 11V14C20.5 15.1698 20.5 16.1581 20.465 17" stroke="#2563eb" stroke-width="1.5" stroke-linecap="round"></path> <path d="M9.50002 2H14.5M9.50002 2L8.84828 8.51737C8.66182 10.382 10.1261 12 12 12C13.874 12 15.3382 10.382 15.1518 8.51737L14.5 2M9.50002 2H7.41771C6.50969 2 6.05567 2 5.66628 2.10675C4.84579 2.33168 4.15938 2.89439 3.77791 3.65484M9.50002 2L8.77549 9.24527C8.61911 10.8091 7.30318 12 5.73155 12C3.8011 12 2.35324 10.2339 2.73183 8.34093L2.80002 8M14.5 2H16.5823C17.4904 2 17.9444 2 18.3338 2.10675C19.1542 2.33168 19.8407 2.89439 20.2221 3.65484C20.4032 4.01573 20.4922 4.46093 20.6703 5.35133L21.2682 8.34093C21.6468 10.2339 20.1989 12 18.2685 12C16.6969 12 15.3809 10.8091 15.2245 9.24527L14.5 2Z" stroke="#2563eb" stroke-width="1.5" stroke-linecap="round"></path> <path d="M9.5 21.5V18.5C9.5 17.5654 9.5 17.0981 9.70096 16.75C9.83261 16.522 10.022 16.3326 10.25 16.201C10.5981 16 11.0654 16 12 16C12.9346 16 13.4019 16 13.75 16.201C13.978 16.3326 14.1674 16.522 14.299 16.75C14.5 17.0981 14.5 17.5654 14.5 18.5V21.5" stroke="#2563eb" stroke-width="1.5" stroke-linecap="round"></path> </g></svg>                    
//                     <span class="text-game-primary">Magasin</span>
//                 </div>

//             </div>

//         </div>
//         <div class="text-center">
//             <span class="text-game-stitle underline text-sm">Crédits</span>
//         </div>
//     </div>
// `

import Router from '../Router.ts';
import View from './View.ts';
import { socket } from "../main.ts";

export default class RejouerView extends View {
	score : number;
	scoreView: HTMLElement;

	constructor(element: HTMLElement) {
		super(element);

		const links = element.querySelectorAll<HTMLAnchorElement>('a');
		links.forEach((link: HTMLAnchorElement) => {
			link.addEventListener('click', e => {
				e.preventDefault();

				// --- AJOUT : Gestion de la room lors du clic sur Rejouer ---
				// On vérifie si le lien pointe vers le jeu
				if (link.pathname === '/game' || link.classList.contains('jouerSolo')) {

					// On tente de récupérer le pseudo depuis l'accueil
					const pseudoInput = document.querySelector('.pseudoInput') as HTMLInputElement;
					const pseudo = (pseudoInput && pseudoInput.value.trim() !== "") ? pseudoInput.value.trim() : "Joueur_Revanche";

					// On crée une nouvelle salle solo aléatoire pour la nouvelle partie
					const uniqueSoloRoom = "solo_" + Math.random().toString(36).substring(2, 9);

					// On prévient le serveur !
					socket.emit('joinRoom', uniqueSoloRoom, pseudo);
				}
				// -----------------------------------------------------------

				Router.navigate(link.pathname);
			});
		});

		this.scoreView = element.querySelector<HTMLSpanElement>('#gameScore')!;
		this.score = 0;

		socket.on('gameUpdate', game => {
			if (game.score !== undefined) {
				this.score = game.score;
			} else if (game.gameTime !== undefined && game.nbVaincus !== undefined) {
				this.score = game.gameTime * game.nbVaincus;
			}

			this.scoreView.innerHTML = `Score final : ${this.score}`;
		});
	}
}
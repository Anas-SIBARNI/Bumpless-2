import HomeView from './views/HomeView.ts'
import ScoresView from './views/ScoresView.ts';
import './style.css'; 
import Router from './Router.ts';
import CreditsView from './views/CreditsView.ts';
import RejouerView from './views/RejouerView.ts';
import GameView from './views/GameView.ts';
import { io } from 'socket.io-client';



export let srcTankPlayer = "/assets/images/tanks/tank1.png";
const divTank1 = document.querySelector<HTMLDivElement>("div#tank1")!;
const divTank2 = document.querySelector<HTMLDivElement>("div#tank2")!;
const divTank3 = document.querySelector<HTMLDivElement>("div#tank3")!;


export const socket = io(window.location.hostname + ':8000');
const homeView = new HomeView(document.querySelector(".view.accueil")!);
const scoresView = new ScoresView(document.querySelector(".view.scores")!);
const creditsView = new CreditsView(document.querySelector(".view.credits")!);
const rejouerView = new RejouerView(document.querySelector(".view.rejouer")!);
const gameView = new GameView(document.querySelector(".view.game")!);

const pseudoInput = document.querySelector('.pseudoInput') as HTMLInputElement;
// mise en place du Router
const routes = [
	{ path: '/', view: homeView, title: 'Accueil' },
	{ path: '/scores', view: scoresView, title: 'Tableau des scores' },
	{ path: '/credits', view: creditsView, title: 'Crédits' },
	{ path: '/rejouer', view: rejouerView, title: 'Rejouer' },
	{ path: '/game', view: gameView, title: 'Jeu' },
];

Router.routes = routes;

// empêcher chargement de l'onglet navigateur quand clique sur un lien <a href>
const links = document.querySelectorAll<HTMLAnchorElement>('a');
links.forEach((link: HTMLAnchorElement) => {
	link.addEventListener('click', e => {
		e.preventDefault();
		// On vérifie si le lien cliqué est le bouton "Jouer" du mode Solo
		if (link.classList.contains('jouerSolo')) {
			const pseudo = pseudoInput.value.trim() || "Joueur_Solo";

			// On génère un nom de salle unique
			const uniqueSoloRoom = "solo_" + Math.random().toString(36).substring(2, 9);

			// On prévient le serveur de créer et rejoindre cette salle
			socket.emit('joinRoom', uniqueSoloRoom, pseudo);
		}
		Router.navigate(link.pathname);
	});
});

// chargement de la vue initiale selon l'URL demandée par l'utilisateur.rice (Deep linking)
Router.navigate(window.location.pathname, true);

// gestion des boutons précédent/suivant du navigateur (History API)
window.onpopstate = () => Router.navigate(document.location.pathname, true);

const btnMultiplayer = document.getElementById('btnMultiplayer') as HTMLButtonElement;
const roomInput = document.getElementById('roomNameInput') as HTMLInputElement;
btnMultiplayer.addEventListener('click', () => {
	const roomName = roomInput.value.trim();
	const pseudo = pseudoInput.value.trim();

	if (roomName !== "" && pseudo !== "") {
		Router.navigate('/game');

		// On envoie la demande au serveur
		socket.emit('joinRoom', roomName, pseudo);
	} else {
		alert("Veuillez entrer un pseudo et un nom de salle !");
	}
})

divTank1.addEventListener('click', () => {
	srcTankPlayer = "/assets/images/tanks/tank1.png";
	gameView.images["Player"].src = srcTankPlayer;
	divTank1.classList.add('border-game-accent');
	divTank1.classList.remove('border-game-border');

	divTank2.classList.remove('border-game-accent');
	divTank2.classList.add('border-game-border');

	divTank3.classList.remove('border-game-accent');
	divTank3.classList.add('border-game-border');

});
divTank2.addEventListener('click', () => {
	srcTankPlayer = "/assets/images/tanks/tank2.png";
	gameView.images["Player"].src = srcTankPlayer;
	divTank2.classList.add('border-game-accent');
	divTank2.classList.remove('border-game-border');

	divTank1.classList.remove('border-game-accent');
	divTank1.classList.add('border-game-border');
	
	divTank3.classList.remove('border-game-accent');
	divTank3.classList.add('border-game-border');
});
divTank3.addEventListener('click', () => {
	srcTankPlayer = "/assets/images/tanks/tank3.png";
	gameView.images["Player"].src = srcTankPlayer;
	divTank3.classList.add('border-game-accent');
	divTank3.classList.remove('border-game-border');

	divTank1.classList.remove('border-game-accent');
	divTank1.classList.add('border-game-border');
	
	divTank2.classList.remove('border-game-accent');
	divTank2.classList.add('border-game-border');
});

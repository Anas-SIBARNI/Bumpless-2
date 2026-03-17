import HomeView from './views/HomeView.ts'
import ScoresView from './views/ScoresView.ts';
import './style.css'; 
import Router from './Router.ts';
import CreditsView from './views/CreditsView.ts';
import RejouerView from './views/RejouerView.ts';
import GameView from './views/GameView.ts';
import { io } from 'socket.io-client';

export const socket = io(window.location.hostname + ':8000');
const homeView = new HomeView(document.querySelector(".view.accueil")!);
const scoresView = new ScoresView(document.querySelector(".view.scores")!);
const creditsView = new CreditsView(document.querySelector(".view.credits")!);
const rejouerView = new RejouerView(document.querySelector(".view.rejouer")!);
const gameView = new GameView(document.querySelector(".view.game")!);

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
		Router.navigate(link.pathname);
	});
});
// chargement de la vue initiale selon l'URL demandée par l'utilisateur.rice (Deep linking)
Router.navigate(window.location.pathname, true);

// gestion des boutons précédent/suivant du navigateur (History API)
window.onpopstate = () => Router.navigate(document.location.pathname, true);



socket.on("newMessageServerClient", (message) => {
	message.push(message);
});
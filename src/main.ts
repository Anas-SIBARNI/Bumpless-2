import HomeView from './HomeView.ts'
import ScoresView from './ScoresView.ts';

import Router from './Router.ts';
import CreditsView from './CreditsView.ts';

const homeView = new HomeView(document.querySelector(".view.accueil")!);
const scoresView = new ScoresView(document.querySelector(".view.scores")!);
const creditsView = new CreditsView(document.querySelector(".view.credits")!);

// mise en place du Router
const routes = [
	{ path: '/', view: homeView, title: 'Accueil' },
	{ path: '/scores', view: scoresView, title: 'Tableau des scores' },
	{ path: '/credits', view: creditsView, title: 'Crédits' }
];

Router.routes = routes;

// chargement de la vue initiale selon l'URL demandée par l'utilisateur.rice (Deep linking)
Router.navigate(window.location.pathname, true);

// gestion des boutons précédent/suivant du navigateur (History API)
window.onpopstate = () => Router.navigate(document.location.pathname, true);

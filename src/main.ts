import HomeView from './HomeView.ts'
import ScoresView from './ScoresView.ts';

import Router from './Router.ts';

const homeView = new HomeView(document.querySelector(".view.accueil")!);
const scoresView = new ScoresView(document.querySelector(".view.scores")!);

// mise en place du Router
const routes = [
	{ path: '/', view: homeView, title: 'Accueil' },
	{ path: '/scores', view: scoresView, title: 'Tableau des scores' }
];

Router.routes = routes;

// chargement de la vue initiale selon l'URL demandée par l'utilisateur.rice (Deep linking)
Router.navigate(window.location.pathname, true);

// gestion des boutons précédent/suivant du navigateur (History API)
window.onpopstate = () => Router.navigate(document.location.pathname, true);

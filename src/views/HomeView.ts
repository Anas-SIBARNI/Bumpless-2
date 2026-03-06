import View from './View.ts';

export default class HomeView extends View {
	/**
	 * Page d'accueil
	 * @param {Element} element balise HTML dans laquelle la vue peut s'afficher
	 * @see #handleSubmit
	 */
	constructor(element: HTMLElement) {
		super(element);
	}

}
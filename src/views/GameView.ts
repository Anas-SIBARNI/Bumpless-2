import View from './View.ts';

export default class GameView extends View {
	/**
	 * Page de jeu
	 * @param {Element} element balise HTML dans laquelle la vue peut s'afficher
	 * @see #handleSubmit
	 */
	constructor(element: HTMLElement) {
		super(element);
	}

}
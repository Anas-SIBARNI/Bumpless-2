import View from './View.ts';

export default class ScoresView extends View {
	/**
	 * Page du tableau des scores
	 * @param {Element} element balise HTML dans laquelle la vue peut s'afficher
	 * @see #handleSubmit
	 */
	constructor(element: HTMLElement) {
		super(element);
	}

}
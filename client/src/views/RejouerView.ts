import Router from '../Router.ts';
import View from './View.ts';

export default class RejouerView extends View {
	/**
	 * Page rejouer
	 * @param {Element} element balise HTML dans laquelle la vue peut s'afficher
	 * @see #handleSubmit
	 */
	constructor(element: HTMLElement) {
		super(element);
		const links = element.querySelectorAll<HTMLAnchorElement>('a');
		links.forEach((link: HTMLAnchorElement) => {
			link.addEventListener('click', e => {
				e.preventDefault();
				Router.navigate(link.pathname);
			});
		});
	}

}
import Router from '../Router.ts';
import View from './View.ts';
import {socket} from "../main.ts";

export default class RejouerView extends View {
	/**
	 * Page rejouer
	 * @param {Element} element balise HTML dans laquelle la vue peut s'afficher
	 * @see #handleSubmit
	 */
	score : number;
	scoreView: HTMLElement;
	constructor(element: HTMLElement) {
		super(element);
		const links = element.querySelectorAll<HTMLAnchorElement>('a');
		links.forEach((link: HTMLAnchorElement) => {
			link.addEventListener('click', e => {
				e.preventDefault();
				Router.navigate(link.pathname);
			});
		});
		this.scoreView = element.querySelector<HTMLSpanElement>('#gameScore')!;
		this.score = 0
		socket.on('score', score => {
			this.score = score;
			this.scoreView.innerHTML = `Score final : ${this.score}`;
		})
	}

}
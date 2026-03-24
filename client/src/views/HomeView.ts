import View from './View.ts';

export default class HomeView extends View {
	/**
	 * Page d'accueil
	 * @param {Element} element balise HTML dans laquelle la vue peut s'afficher
	 * @see #handleSubmit
	 */
	constructor(element: HTMLElement) {
		super(element);
		const jouerA = this.element.querySelector<HTMLAnchorElement>('.jouerSolo');
		if(jouerA) {
			jouerA.addEventListener('click', event => {
				event.preventDefault();
			});
		} else {
			console.log("Bouton jouer solo non trouvé")
		}
		this.element.querySelector<HTMLInputElement>('.pseudoInput')?.addEventListener('input', (e) => {
			sessionStorage.setItem('userName', (e.target as HTMLInputElement).value.trim());
		});
	}

}
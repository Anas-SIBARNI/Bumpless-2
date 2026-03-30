# Bumpless 2

Jeu de tir en ligne (multi-joueur)

Membres de l'équipe :

- Mohamed Yahiaoui
- Anas Achouch
- Anas SIBARNI

Stack Technique : HTML, CSS, TypeScript, JavaScript, **Tailwind CSS**

 ## Diagramme de Sequence

 ![Diagramme de sequence](./maquette/Diagramme-Sequence-JSAE.png)



## Nos Difficulté 

Nous avons été confronté de nombreuse fois au fait que notre code était de moins en moins propre et apte à évoluer pour pallier à ce problème nous avons fait des refactor et remise au propre frequent afin de garder un projet maintenable notamment au début nous n'etions qu'en architecture client . Pour eviter de nombreux problèmes nous sommes rapidement passé en architercure client/serveur et aux websocket avec socket.io 

## Ameliorations/achevèment

Dans ce projet la principale fonctionnalité que nous n'avons pas eu le temps d'ajouté est le choix de la difficulté dans la page d'acceuil nous aurions pu aussi permettre une jouabilité mobile au gyrscope avec ine interface qui s'adapte

Des missiles guidés ? Attends, vraiment ? Oui !

Les implémentations dont nous sommes très satisfaits :

Le fait d'avoir des missiles guidés rend le jeu très dynamique. D'un point de vue technique, l'implémentation est très intéressante car elle nous pousse à chercher comment optimiser les vecteurs calculés et à comprendre le fonctionnement des directions en temps réel.

La structure VisualEntity permet de gérer le front-end et le back-end de manière fluide et efficace via Socket.io. Chaque objet à afficher est une VisualEntity, ce qui permet de lui associer une taille, une position et un type (donc une image), tout en respectant les principes SOLID.

Au-delà de VisualEntity, au cours du développement nous nous sommes rendus compte assez tôt que la structure de notre jeu était trop contraignante et que des refactorisations étaient nécessaires. En nous posant les bonnes questions et en utilisant les outils de la programmation orientée objet — abstraction, héritage, encapsulation — nous avons pu rendre le projet plus maintenable et extensible.
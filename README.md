# Bumpless 2

Jeu de tir en ligne (multi-joueur)

Membres de l'équipe :

- Mohamed Yahiaoui
- Anas Achouch
- Anas SIBARNI

Stack Technique : HTML, CSS, TypeScript, JavaScript, **Tailwind CSS**


Des missiles guide ? Attend Vraiment ? OUi!
l'implementation donc je suis tres satisfait, est le fait d'avoir des missile guider, cela rend le jeux tres dynamique. En Technique, l'implementation est tres interessant car elle est nous pousse a recherche comment optimiser les vecteru claculer et comprendre comment ca marche tout ca.

la structure VisualEntity, permet de gere front et back de manier fluid et efficace via socket.io, chaque objet a afficher est UN VisualEntity, qui permet de lui associer une taille une position et un type( donc une image ) tout en respectant les contraintes Solide
Au dela de visualEntity, au cours du developement on s'est rendue compte assez taut que la structure de notre jeux etait trop contraignante et que des refactorisation etait necessaire. En se posant les bonne question et en utlisant les outils orentie objet, abstarct heritage encapsulation..
# Semaine 1

## Cadrage & Organisation

- Choisir le nom du jeu : Bumpless 2
- Règle du score : temps partie * nombre de cible détruites
- Progression de difficulté : taux d'apparation des cibles++, façon déplacement des cibles, cibles tir ou pas des projectiles
- Lister tous les bonus :
  - déplacement plus rapide
  - tir plus de dégâts
- Découper le projet en issues précises :
  - choix du mode solo ou multi
  - choix de la difficulté
  - formulaire de connexion
  - affichage du tableau de jeu
  - affichage ennemis
  - rythme d'apparition des cibles
  - déplacement trajectoire cibles
  - déplacement vitesse cibles
  - capacité tir cibles
  - effet bonus vitesse
  - effets bonus tir plus de dégâts
  - gestion durabilité des tanks
  - collision cibles-tank
  - collision projectile-tank
  - collision projectile-cibles
  - affichage du score
  - contrôle tir tanks
  - écran rejouer
  - fonction rejouer
  - contrôle orientation déplacement souris
  - contrôle orientation déplacement clavier
  - contrôle vitesse déplacement souris
  - contrôle vitesse déplacement clavier
  - affichage bonus
  - détection collision bonus
  - affichage tableau des meilleurs scores
  - affichage des crédits
  - paufiner tests des modules (fin)
  - collision tank-limite
  - paufiner design de l'application (fin)

- Milestones :
  - 1 : Mode solo (entre un pseudo puis lancer une partie simple, pas de sauvegarde) **[MVP]**
  - 2 : Mode multi-joueur (entre un pseudo puis lancer une partie simple, pas de sauvegarde)
  - 3 : Mode multi-joueur avec compte (se connecter, partie settings pseudo, apparence du tank, tableau de scores...)

Architecture du jeu (5 vues) :

```text
Accueil / formulaire de connexion
    ├─ Jeu
    │  └─ Écran "rejouer"
    ├─ Tableau des meilleurs scores
    └─ Crédits
```

## Planification

Date finale : 30 mars – 20h00

• Date fin Solo stable : 17/03/2026
• Date fin Multi stable : 24/03/2026
• Date gel du code : 27/03/2026
• Date finalisation README : 27/03/2026
• Date répétition soutenance : 30/03/2026

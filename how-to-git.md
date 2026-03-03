# Workflow de développement git

## Comment faire sa branch pour dev sa nouvelle feature

Partir de branch *develop* : `git checkout develop`

Récupérer si ya des nouveaux commit en ligne sur *develop* : `git pull origin develop`

Faire ça branch *feature/\** et partir dessus : `git checkout -b feature/nom-de-feature`

## Après voir terminé ma feature, comment je le passe sur la branch *develop*

Partir de branch *develop* : `git checkout develop`

Passer la feature sur la branch *develop* : `git merge feature/nom-de-feature`
> [!WARNING]
> il peut y avoir des conflits git, faire cette étape à 3 peut être une bonne idée

Pousser les modifs de *develop* en ligne : `git push origin develop`

## Mise en "production" sur *main*

> [!IMPORTANT]
> Il faut que la branch *develop* soit **stable et entièrement fonctionnelle** avant de faire cette étape

Partir de branch *main* : `git checkout main`

Prendre en compte les modifs de *develop* sur *main* : `git merge develop`

Pousser les modifs de *main* en ligne : `git push origin main`

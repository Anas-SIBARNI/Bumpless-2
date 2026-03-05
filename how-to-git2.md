## Récap complet du workflow Git

### 1. Se placer sur `develop` et se mettre à jour
```bash
git checkout develop
git pull origin develop
```

### 2. Créer la branche feature depuis `develop`
```bash
git checkout -b feature/nom-de-la-feature
```

### 3. Travailler et pusher la branche feature
```bash
git add .
git commit -m "feat: description de ta feature"
git push origin feature/nom-de-la-feature
```

### 4. Merger la feature dans `develop`
```bash
git checkout develop
git pull origin develop
git merge feature/nom-de-la-feature
git push origin develop
```

### 5. Merger `develop` dans `main`
```bash
git checkout main
git pull origin main
git merge develop
git push origin main
```

### 6. Nettoyer la branche feature (optionnel)
```bash
git branch -d feature/nom-de-la-feature                   # local
git push origin --delete feature/nom-de-la-feature        # remote
```

***

## Vue d'ensemble du flux

```
main
 └── develop
       └── feature/nom-de-la-feature
             │
             ├── (commits: rejouer.html, background.ts, style.css...)
             │
             └──► merge → develop ──► merge → main
```

> 💡 En résumé : **feature → develop → main**. C'est le workflow **Git Flow** classique, propre et bien structuré pour un projet en équipe.
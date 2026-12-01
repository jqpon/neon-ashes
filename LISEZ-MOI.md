# NEON ASHES — version Windows avec mises à jour automatiques

## 1. Première fois (une seule fois)
1. Crée un dépôt **public** sur GitHub, par exemple `neon-ashes` (public : l'updater n'a alors besoin d'aucun jeton).
2. Dans `package.json`, remplace `TON_PSEUDO` (url du dépôt) et `TON_NOM` (auteur).
3. Dans ce dossier :
   ```
   git init
   git add .
   git commit -m "NEON ASHES v0.1.0"
   git branch -M main
   git remote add origin https://github.com/TON_PSEUDO/neon-ashes.git
   git push -u origin main
   ```
4. GitHub Actions construit alors `NEON ASHES Setup 0.1.0.exe` et le publie dans l'onglet **Releases** (3 à 5 minutes). Installe-le.

## 2. Publier une mise à jour
1. Remplace `game/index.html` par la nouvelle version du jeu.
2. `npm run release` (monte la version, commit, push). Ou monte `version` à la main dans `package.json`, puis `git commit` et `git push`.
3. GitHub Actions construit le .exe et crée la release `vX.Y.Z` tout seul. Les joueurs reçoivent la mise à jour
   au prochain lancement (ou dans les 30 min si le jeu est ouvert) : le jeu propose « Redémarrer maintenant ».
   (Si la version de `package.json` a déjà une release, rien n'est reconstruit : il faut la monter.)

## Détails
- **F9** : chercher une mise à jour à la main. **F11** : plein écran.
- Les sauvegardes sont dans le profil Windows de l'utilisateur et **survivent aux mises à jour**.
- Le .exe n'est pas signé : Windows SmartScreen affichera « éditeur inconnu » (Plus d'infos → Exécuter quand même). Les mises à jour fonctionnent quand même.
- Les polices Google (Pixelify Sans, IBM Plex Mono) se chargent via internet ; hors ligne, le jeu utilise Courier.
- Tester sans installer : `npm install` puis `npm start`.

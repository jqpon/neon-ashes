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
   git tag v0.1.0
   git push origin v0.1.0
   ```
4. GitHub Actions construit alors `NEON ASHES Setup 0.1.0.exe` et le publie dans l'onglet **Releases** (3 à 5 minutes). Installe-le.

## 2. Publier une mise à jour
1. Remplace `game/index.html` par la nouvelle version du jeu.
2. `git add . && git commit -m "…"`
3. `npm run release` (monte la version, crée le tag `vX.Y.Z` et le pousse).
4. Le .exe est reconstruit tout seul. Les joueurs reçoivent la mise à jour au prochain lancement
   (ou dans les 30 min si le jeu est ouvert) : le jeu propose « Redémarrer maintenant ».

## Détails
- **F9** : chercher une mise à jour à la main. **F11** : plein écran.
- Les sauvegardes sont dans le profil Windows de l'utilisateur et **survivent aux mises à jour**.
- Le .exe n'est pas signé : Windows SmartScreen affichera « éditeur inconnu » (Plus d'infos → Exécuter quand même). Les mises à jour fonctionnent quand même.
- Les polices Google (Pixelify Sans, IBM Plex Mono) se chargent via internet ; hors ligne, le jeu utilise Courier.
- Tester sans installer : `npm install` puis `npm start`.

# Bilan 2026

Formulaire de bilan annuel de l'équipe (projets, rythme, IA, coéquipiers, façon de travailler, changements) et tableau de bord organisateur. Site statique React + Vite, déployé sur GitHub Pages.

## Fonctionnement

- Chaque membre entre le code d'équipe, remplit le formulaire (brouillon gardé dans son navigateur) puis clique sur « Envoyer ».
- Les réponses sont **chiffrées dans le navigateur** (AES-GCM, clé enveloppée en RSA-OAEP avec la clé publique du site) puis envoyées comme **issue GitHub** de ce dépôt. L'issue ne contient que du texte chiffré.
- L'organisateur ouvre « Espace organisateur » en bas de page, charge les issues, colle la clé privée et obtient le tableau de bord. Rien n'est envoyé à un serveur.

## Développement

```bash
npm ci
npm run build   # produit dist/index.html (fichier unique)
```

Le déploiement est automatique à chaque push sur `main` (`.github/workflows/pages.yml`). Réglage unique : Settings > Pages > Source : GitHub Actions.

## Configuration

- `src/app.js` : `REPO` (dépôt des issues), `PUBKEY` (clé publique), code d'équipe (empreinte SHA-256 `GATE`), projets et équipe.
- Clé privée : jamais dans le dépôt. Elle est gardée par l'organisateur.

## Composants

Composants animés issus de React Bits (CountUp, SquishSwitch, SpringCheck), licence MIT + Commons Clause. Notice dans `.premium-frontend/licences/`.

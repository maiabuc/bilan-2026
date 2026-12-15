# ADR 0001 : site statique, réponses chiffrées envoyées en issues GitHub

## Contexte
Il faut un site accessible sans compte Claude, gratuit, déployé depuis GitHub, avec des réponses privées (retours sur des personnes) et une mise en place de moins de 10 minutes.

## Décision
Site statique sur GitHub Pages. Les réponses sont chiffrées côté client (AES-GCM + RSA-OAEP) et postées comme issues du dépôt public. Seule la clé privée de l'organisateur déchiffre.

## Conséquences
- Aucun serveur ni base de données à maintenir.
- Chaque répondant doit avoir un compte GitHub pour valider l'issue.
- Le code d'équipe et la clé publique sont dans le code du site : le code d'entrée est une barrière légère, la confidentialité repose sur le chiffrement.
- Perte de la clé privée = réponses illisibles.
- Alternative écartée : base de données hébergée (compte et réglages supplémentaires).

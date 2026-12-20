GUILD MASTER — V0.1.1
=====================

LANCEMENT
---------
1. Décompresse le ZIP.
2. Ouvre index.html directement dans le navigateur (file:// OK).

TESTS AUTOMATISÉS
-----------------
node tests/engine.test.js

FONCTIONNALITÉS V0.1.1
----------------------
- Moteur unique partagé entre le jeu et les tests (plus de duplication)
- Création / chargement de partie
- Temps + pause (état correctement restauré)
- Auto-save + sauvegarde manuelle (toast seulement si l'écriture réussit)
- Sauvegardes versionnées et validées (rejet des incomplètes)
- Jour qui s’actualise en temps réel

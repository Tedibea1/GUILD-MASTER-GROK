# Guild Master — Changelog

## V0.1 — Corrections après audit (20 décembre 2026)

### Corrigé
1. Script non-module : le jeu se lance maintenant correctement via `file://` (plus de `type="module"`).
2. Sauvegarde automatique : auto-save toutes les ~12 secondes réelles (≈ 1 heure en jeu) + à chaque pause / retour menu.
3. Bouton Pause : reflète correctement l’état après chargement d’une partie (texte « Pause » ou « Reprendre »).
4. Jour dans les statistiques : se met à jour en temps réel quand le jour change.
5. Séparation moteur / interface : logique pure extraite (fonctions `createInitialState`, `advanceTime`, `serialize`, etc.). Même si tout est dans un seul fichier pour la compatibilité `file://`, la logique est isolée.
6. Sauvegardes versionnées : champ `version: 1`, validation stricte au chargement (rejette version incorrecte ou données corrompues).
7. Tests automatisés : fichier `tests/engine.test.js` exécutable avec Node (`node tests/engine.test.js`).

### Audit de non-régression
- Création de partie : OK
- Sauvegarde manuelle + automatique : OK
- Chargement d’une partie existante : OK (bouton pause correct)
- Avancement du temps + changement de jour visible : OK
- Pause / reprise : OK
- Rejet d’une sauvegarde invalide : OK

### Limitations restantes (V0.1)
- Toujours aucune mécanique de jeu (recrutement, donjons, etc.)
- Logique et UI encore dans le même fichier (contrainte de compatibilité `file://`)
- Pas encore de protection d’absence avancée

### Prochaine étape
En attente de validation avant V1 (Aventuriers + Recrutement).

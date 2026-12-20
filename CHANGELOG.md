# Guild Master — Changelog

## V0.1.1 — Fondations solidifiées (20 décembre 2026)

### Corrigé / Amélioré
1. **Moteur unique** : le jeu (`main.js`) et les tests (`tests/engine.test.js`) utilisent désormais le même fichier `engine/engine.js`. Plus aucune duplication de logique.
2. Preuve : modifier temporairement le tick de +5 à +10 minutes dans `engine.js` fait échouer le test d’horloge. Restauré à +5.
3. Compatibilité `file://` conservée : `index.html` charge `engine/engine.js` puis `js/main.js` (pas de modules ES).
4. **Migration V0** : une sauvegarde V0 (version 1) est migrée en conservant l’heure, l’or, la classe du maître et l’état de pause. Les champs optionnels manquants reçoivent des valeurs par défaut.
5. Validation renforcée : rejet des sauvegardes incomplètes (champs utilisés par le jeu manquants) et des heures hors limites (0–23).
6. Sauvegarde : le toast « Partie sauvegardée » n’apparaît que si `localStorage.setItem` réussit.
7. Tests : 12 tests, tous verts, exécutés contre le vrai moteur (incluant migration et rejets).

### Vérifications navigateur
- **Testé** : ouverture de `index.html`, création simulée d’une sauvegarde V0 (heure 15, or 900, classe Mage, pause), rechargement de la page, bouton Continuer, restauration correcte de l’heure (15:00), de l’or, de la classe et de l’état de pause (bouton « Reprendre »).

### Limitations restantes
- Aucune mécanique de jeu (recrutement, donjons, etc.) — en attente de validation.

## V0.1 — Corrections après audit (20 décembre 2026)

### Corrigé
1. Script non-module : le jeu se lance maintenant correctement via `file://`.
2. Sauvegarde automatique : auto-save toutes les ~12 secondes réelles.
3. Bouton Pause : reflète correctement l’état après chargement.
4. Jour dans les statistiques : se met à jour en temps réel.
5. Sauvegardes versionnées + validation.
6. Tests automatisés de base.

### Prochaine étape
En attente de validation avant d’intégrer le recrutement (V0.2).

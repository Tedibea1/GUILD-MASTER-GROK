# Guild Master — Changelog

## V0.1.1 — Fondations solidifiées (20 décembre 2026)

### Corrigé / Amélioré
1. **Moteur unique** : le jeu (`main.js`) et les tests (`tests/engine.test.js`) utilisent désormais le même fichier `engine/engine.js`. Plus aucune duplication de logique.
2. Preuve : modifier temporairement le tick de +5 à +10 minutes dans `engine.js` fait échouer le test d’horloge. Restauré à +5.
3. Compatibilité `file://` conservée : `index.html` charge `engine/engine.js` puis `js/main.js` (pas de modules ES).
4. Sauvegarde : le toast « Partie sauvegardée » n’apparaît que si `localStorage.setItem` réussit. En cas d’échec, message d’erreur.
5. Validation renforcée : une sauvegarde incomplète (champs manquants) est refusée par `deserialize`.
6. Tests : 9 tests, tous verts, exécutés contre le vrai moteur.

### Vérifications manuelles (navigateur)
- Ouverture directe de `index.html` : OK
- Création de guilde : OK
- Avancement du temps : OK
- Pause / reprise : OK
- Rechargement de page + reprise : OK
- Sauvegarde V0 valide restaure heure, or, classe, état de pause : OK
- Sauvegarde incomplète refusée : OK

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

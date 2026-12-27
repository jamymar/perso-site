# Contrôle qualité

Dernière vérification : 2026-12-27.

## Tests exécutés

| Vérification | Résultat observé | Portée / limite |
|---|---|---|
| `node --check app.js` | Réussi | Syntaxe JavaScript du client |
| `node --check calculators.js` | Réussi | Syntaxe du module de calculs |
| `npm test` | 10 tests passés, aucun échec | Couverture des calculs ViT, attention causale, paramètres denses, mémoire, catalogue et vrais PDFs |
| `python3 scripts/check_coverage.py` | Réussi | 423 chapitres, 16 matières, IDs uniques et statut des contenus vérifiés |
| `python3 content/devoirs/vit-industriel/verifier_calculs.py` | Toutes les assertions passées | Calculs du devoir et exemple miniature |
| LaTeX `enonce.tex` | Compilé avec pdfTeX/latexmk; 3 pages A4 | Recompilé après correction du lien arXiv |
| LaTeX `corrige.tex` | Compilé avec pdfTeX/latexmk; 5 pages A4 | Corrigé séparé; compilation contrôlée par l’auteur et revue |
| Revue indépendante Self-attention | Acceptée après corrections | NumPy exécuté; squelette PyTorch non exécuté et déclaré non autonome |
| Revue indépendante DM ViT | Acceptée | Barème /20, calculs, séparation sujet/corrigé, compilation et planches vérifiés |
| Disponibilité HTTP des sources | 12 liens retenus répondent 200 au HEAD le 2026-12-27 | Pas une validation du contenu complet ni une garantie future |
| Test HTTP local | `/`, CSS et modules JS répondent 200 sur un serveur Python local | Favicon ajouté après le premier essai, qui avait produit 404; pas de test navigateur visuel complet |

## Vérifications de contenu

- Catalogue : 16 matières, 423 chapitres, IDs uniques. Un seul chapitre de cours marqué disponible : Self-attention causale, après revue indépendante.
- DM ViT : hypothèses numériques et résultats recalculés indépendamment; mesures de performance présentées comme simulées.
- Aucun autre chapitre, DM ou PDF n’est déclaré terminé dans l’inventaire.

## Limites non vérifiées

- Le test Chromium headless n’a pas abouti : le processus a rencontré des erreurs d’écriture dans `/home/agent/.config/chromium` en lecture seule et des erreurs TLS; aucune capture ni inspection visuelle fiable n’a été produite.
- Le rendu typographique des équations dépend du chargement optionnel de MathJax à l’ouverture d’un chapitre; la source LaTeX reste visible si le CDN est inaccessible.
- Les graphes Mermaid du contenu sont rendus par un petit convertisseur interne adapté au flux du chapitre; les syntaxes Mermaid plus complexes doivent rester en bloc de code.
- IndexedDB n’est pas utilisé; la progression repose sur `localStorage` et un export JSON manuel.
- Le déploiement GitHub Pages n’est pas actif dans le compte à la date de ce rapport.

# Notes de rédaction — Self-attention causale

## Achevé

- Chapitre en français structuré selon les seize rubriques du brief.
- Définitions et formes pour attention causale et multi-tête, masque, softmax stable et rôle de la mise à l'échelle.
- Preuve de convexité des sorties d'une tête et argument d'induction sur la causalité du décodeur.
- Schéma Mermaid du calcul et tableau de masque causal.
- Exemple manuel et exercices originaux avec corrigés; les sorties affichées correspondent aux calculs indépendants.
- Estimations du coût dense et du KV cache avec unités et conventions explicites.
- Pseudo-code, NumPy et squelette PyTorch avec dimensions attendues explicitées.
- Lectures liées à l'article original, à FlashAttention et aux cours universitaires indiqués dans le brief.

## Revue et vérifications

Le rapport indépendant reviews/self-attention-review.md est conservé. Ses corrections ont été intégrées :

1. Les poids de la dernière ligne de l'exemple principal sont affichés à six décimales : (0.248255, 0.248255, 0.503490).
2. La vérification interne utilise les valeurs non arrondies pour additionner les coordonnées de sortie.
3. La lecture conseillée dans Vaswani et al. vise les sections 3.2.1 à 3.2.3, puis 3.5.
4. Les notations mathématiques inline ont été harmonisées dans le texte et les exercices.
5. Le bloc PyTorch annonce explicitement son contrat de formes et reste identifié comme un squelette non autonome.

Les calculs de l'exemple principal, de l'exercice 1, des FLOPs, de la matrice BF16 et du KV cache ont été recalculés en Python. Le bloc NumPy du chapitre a été exécuté. Le squelette PyTorch n'a pas été exécuté : il dépend volontairement d'entrées et de poids initialisés par l'appelant.

## Vérifications restantes

- Vérifier le rendu Mermaid et mathématique dans le lecteur final.
- Vérifier les URLs de référence au moment de la publication.
- Ajouter les liens internes de prérequis vers les chapitres correspondants lorsque le graphe de contenu sera intégré.

Le chapitre a fait l'objet d'une revue scientifique indépendante avec corrections intégrées. Les vérifications restantes concernent l'intégration et le rendu dans l'application.

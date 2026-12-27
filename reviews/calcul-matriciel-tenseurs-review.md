# Relecture indépendante — Calcul matriciel et tenseurs

- **Objet relu :** `content/mathematiques/calcul-matriciel-tenseurs.md`
- **Verdict :** **ACCEPTÉ**
- **Portée :** définitions de formes, broadcasting, produits et contractions, exemples numériques, preuves, exercices et références. Cette acceptation ne couvre pas les autres chapitres de mathématiques ni les autres matières du cursus.

## Points vérifiés

### Formes et règles d’opération

- Pour (A:(M,K)) et (W:(K,N)), la formule indicée (Y_{mn}=\sum_{k=1}^K A_{mk}W_{kn}) donne bien (Y:(M,N)). La démonstration expose correctement les indices conservés et l’indice contracté.
- Pour `matmul`, les deux derniers axes sont matriciels et les préfixes sont diffusés selon les règles de broadcasting. L’exemple `(B,T,D) @ (D,H) -> (B,T,H)` est cohérent. Le rappel sur la promotion/suppression d’axes des vecteurs 1D évite de présenter le cas vectoriel comme une règle ordinaire à deux matrices.
- Les règles de broadcasting sont décrites correctement : alignement à droite, égalité ou dimension de taille 1 sur chaque axe, et résultat de taille 0 pour `(0,)` diffusé avec `(1,)`.
- Le cas du vecteur `(B,)` ajouté à `(B,T,D)` est correctement expliqué : il s’aligne sur le dernier axe. L’exemple conditionnel `B == D` montre bien qu’une opération peut réussir sans avoir la sémantique voulue.
- Les équations `einsum` sont correctes : `btd,dh->bth`, produit scalaire, produit extérieur, trace, transposition et scores `bhtd,bhsd->bhts`. La distinction entre indices réduits, indices conservés et diagonale est exacte.

### Calculs numériques et scripts

Le bloc NumPy du chapitre a été exécuté tel quel. J’ai également recodé séparément les produits et les formes utiles; les valeurs du cours et des corrigés concordent :

- Exemple matriciel : `A @ W = [[1,-6],[9,5]]`; avec le biais `(10,20)`, la sortie est `[[11,14],[19,25]]`.
- Exemple batché : `einsum("btd,dh->bth", X, P)` donne `[[[1,4],[-1,3]],[[-3,2],[2,2]]]`, identique à `X @ P`.
- Exercice 2 : `(3,)`, `(7,3)` et `(5,1,1)` diffusés sur `(5,7,3)` donnent bien `(5,7,3)`; `(5,)` échoue car sa taille s’aligne sur la dernière dimension 3.
- Exercice 3 : le produit donne bien `[[2,5],[7,4]]`.
- Exercice 4 : les préfixes `(2,1)` et `(1,5)` deviennent `(2,5)` et `(2,1,4,3) @ (1,5,3,6)` produit `(2,5,4,6)`.
- L’activation `(32,128,768)` en float16 occupe `32·128·768·2 = 6 291 456` octets, soit exactement `6 MiB` avec la convention donnée.

Tous les exemples et corrigés numériques sont cohérents avec les formules et avec l’exécution NumPy.

### Rigueur mathématique et progression

- Les notions de forme, rôle des axes, rang de tableau, strides, vue transposée et coût des copies sont distinguées sans confondre tableau NumPy et tenseur abstrait.
- La démonstration du produit matriciel justifie que l’indice (K) est sommé et que les indices (M,N) déterminent la sortie.
- Les limites des formes comme contrat (elles ne suffisent pas à déterminer la signification scientifique) sont explicitement rappelées.
- Les exercices progressent des formes et du broadcasting vers les contractions et l’attention. Les corrigés répondent aux questions posées et n’utilisent pas de données externes non fournies.

### Références et liens

Le chapitre déclare une consultation le 27 décembre 2026, date cohérente avec l’horloge de la session. J’ai effectué des requêtes HTTP GET en lecture seule sur les quatre liens cités; tous ont répondu **HTTP 200** :

- NumPy — broadcasting : `https://numpy.org/doc/stable/user/basics.broadcasting.html`
- NumPy — `matmul` : `https://numpy.org/doc/stable/reference/generated/numpy.matmul.html`
- NumPy — `einsum` : `https://numpy.org/doc/stable/reference/generated/numpy.einsum.html`
- Goodfellow, Bengio et Courville — *Deep Learning*, chapitre 2 : `https://www.deeplearningbook.org/contents/linear_algebra.html`

Les liens annoncés sont pertinents pour les conventions décrites. La consultation HTTP vérifie l’accessibilité des URLs, pas le contenu complet de chaque page.

## Remarque éditoriale non bloquante

La routine de diagnostic contient « a annote chaque axe » plutôt qu’une forme de liste telle que « a) annote chaque axe ». C’est une coquille éditoriale sans effet sur la science ni les calculs; aucune correction mathématique n’est exigée.

## Conclusion

Le chapitre peut être marqué **revue indépendante acceptée** pour son périmètre : formes, broadcasting, `matmul`, `einsum` et contractions de base. La revue ne valide pas encore les chapitres connexes de mathématiques (produit tensoriel, normes, SVD, différentiation, probabilités, etc.).

## Suivi éditorial après revue

La coquille de la routine de diagnostic a été corrigée par le mainteneur; le contenu scientifique accepté n’a pas changé.

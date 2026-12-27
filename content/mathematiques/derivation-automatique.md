---
id: math-automatic-differentiation
subject: "01 — Mathématiques appliquées à l'IA"
title: "Dérivation automatique"
duration: "3 h (cours, implémentation et exercices)"
prerequisites:
  - "Règle de chaîne, gradients colonnes, Jacobiennes et Hessiennes"
  - "Graphes orientés et opérations élémentaires sur les réels"
objectives:
  - "Lire un graphe de calcul comme une composition de primitives différentiables."
  - "Distinguer JVP en mode avant et VJP en mode arrière et choisir selon les dimensions."
  - "Comprendre l'accumulation des adjoints et le coût mémoire du mode arrière."
  - "Comparer dérivation automatique, calcul symbolique et différences finies."
status: "Chapitre rédigé; calculs, mini-moteurs et code vérifiés; revue indépendante acceptée dans le périmètre indiqué"
---

# Dérivation automatique

> **Conventions.** Les vecteurs sont colonnes. Pour $F:\mathbb R^n\to\mathbb R^m$, $J_F(x)\in\mathbb R^{m\times n}$, le produit Jacobienne-vecteur est $J_F(x)u\in\mathbb R^m$ (JVP), et le produit vecteur-Jacobienne est $J_F(x)^\top v\in\mathbb R^n$ (VJP). Pour une sortie scalaire, le gradient colonne est $J_f(x)^\top$.

## I. Pourquoi la dérivation automatique est au cœur du deep learning

Les réseaux de neurones contiennent souvent des millions de paramètres et calculent une perte scalaire à partir d'une entrée de grande dimension. Écrire à la main chaque dérivée serait impraticable; les différences finies nécessiteraient de nombreuses évaluations et seraient sensibles au pas. La dérivation automatique (AD, *automatic differentiation*) applique la règle de chaîne aux opérations réellement exécutées par le programme.

AD est la base de la rétropropagation. Elle ne devine pas une pente par perturbation et ne manipule pas nécessairement une formule symbolique géante : elle suit un graphe d'opérations, évalue leurs dérivées locales et compose ces dérivées. Le résultat reste soumis aux arrondis flottants et aux points où une opération n'est pas différentiable.

## II. Prérequis et conventions

On considère des fonctions entre espaces réels finis, décomposées en primitives telles que somme, produit, sinus ou multiplication matricielle. La Jacobienne $J_F$ a une ligne par sortie et une colonne par entrée. Le mode avant propage une direction d'entrée $u$ et renvoie $J_Fu$; le mode arrière propage un poids de sortie $v$ et renvoie $J_F^\top v$.

Un **graphe de calcul** est orienté et acyclique (DAG). Chaque nœud représente une valeur ou une opération; les arêtes indiquent les dépendances. Une même valeur peut alimenter plusieurs nœuds, ce qui crée plusieurs chemins de dérivation. Les contributions de ces chemins doivent être additionnées.

## III. Objectifs pédagogiques

À l'issue de ce chapitre, il faut pouvoir :

1. Traduire un calcul en composition de primitives et lire son graphe.
2. Distinguer une JVP d'une VJP, avec leurs dimensions exactes.
3. Expliquer nombres duaux en mode avant et adjoints en mode arrière.
4. Comprendre pourquoi une sortie scalaire rend le mode arrière efficace pour beaucoup d'entrées.
5. Décrire le compromis mémoire/calcul de la conservation des activations et du checkpointing.
6. Reconnaître les limites liées aux non-lissités, aux arrondis et aux conventions de gradient.

## IV. Graphe de calcul et dérivées locales

Un calcul $f(x_1,\ldots,x_n)$ se décompose en opérations élémentaires. Par exemple, pour $f(x,y)=xy+\sin x$ :
\[
p=xy,\qquad s=\sin x,\qquad f=p+s.
\]
Chaque primitive a une règle de dérivation locale : $d(xy)=y\,dx+x\,dy$, $d(\sin x)=\cos(x)\,dx$, $d(p+s)=dp+ds$. Composer ces règles donne la dérivée de la fonction complète.

### Dérivation analytique de référence

Pour $f(x,y)=xy+\sin x$,
\[
df=y\,dx+x\,dy+\cos(x)\,dx
=(y+\cos x)\,dx+x\,dy.
\]
Avec les variables rangées dans $z=(x,y)^\top$, la Jacobienne de la sortie scalaire est une ligne
\[
J_f(x,y)=\begin{bmatrix}y+\cos x&x\end{bmatrix}\in\mathbb R^{1\times2},
\]
et le gradient colonne est
\[
\nabla f(x,y)=J_f^\top=\begin{bmatrix}y+\cos x\\x\end{bmatrix}\in\mathbb R^2.
\]
Au point $(x,y)=(2,3)$, $f=6+\sin2\approx6{,}9093$ et $\nabla f=(3+\cos2,2)^\top\approx(2{,}58385,2)^\top$. Pour la direction $u=(1,-1)^\top$, la JVP vaut $J_fu=1+\cos2\approx0{,}58385$.

## V. Mode avant : nombres duaux et JVP

Le mode avant propage simultanément une valeur et sa dérivée dans une direction. Un nombre dual s'écrit $a+\varepsilon\dot a$, avec $\varepsilon^2=0$. Pour un produit,
\[
(a+\varepsilon\dot a)(b+\varepsilon\dot b)
=ab+\varepsilon(a\dot b+\dot a b).
\]
La partie ordinaire est la valeur; le coefficient de $\varepsilon$ est la tangente. Pour une primitive différentiable $\phi$, $\phi(a+\varepsilon\dot a)=\phi(a)+\varepsilon\phi'(a)\dot a$.

Pour une fonction vectorielle $F:\mathbb R^n\to\mathbb R^m$ et une direction $u\in\mathbb R^n$, le mode avant calcule
\[
\operatorname{JVP}(F,x;u)=J_F(x)u\in\mathbb R^m.
\]
Un passage avant transporte une direction. Il faut en général répéter le calcul pour plusieurs directions afin d'obtenir toutes les colonnes d'une Jacobienne dense. Le mode avant est donc souvent avantageux quand le nombre d'entrées est petit par rapport au nombre de sorties, ou lorsqu'on n'a besoin que d'un petit nombre de directions.

Pour l'exemple scalaire, prendre $\dot x=1$, $\dot y=-1$ fait propager $\dot f=(y+\cos x)\dot x+x\dot y=1+\cos x$, la JVP déjà calculée.

## VI. Mode arrière : adjoints, VJP et rétropropagation

Le mode arrière part d'un poids de sortie $v\in\mathbb R^m$ et remonte les opérations pour produire
\[
\operatorname{VJP}(F,x;v)=J_F(x)^\top v\in\mathbb R^n.
\]
Pour une perte scalaire, $m=1$ et le poids de sortie vaut $1$; une seule passe arrière donne le gradient par rapport à toutes les entrées. C'est pourquoi le mode arrière est adapté aux entraînements où une grande quantité de paramètres mène à une perte scalaire.

Si un nœud $z$ dépend de plusieurs parents $x_j$, son adjoint est $\bar z=\partial L/\partial z$. La contribution à chaque parent est
\[
\bar x_j\mathrel{+}=\bar z\,\frac{\partial z}{\partial x_j}.
\]
Le symbole $\mathrel{+}=$ est important : un parent peut être utilisé par plusieurs chemins et doit recevoir la somme de toutes les contributions. Dans $f=xy+\sin x$, la variable $x$ alimente le produit et le sinus; le mode arrière additionne $y$ et $\cos x$ dans $\partial f/\partial x$.

### Pourquoi une passe arrière est un produit VJP

Sur un graphe séquentiel $z_1=F_1(x),\ldots,z_L=F_L(z_{L-1})$, la règle de chaîne multiplie les Jacobiennes. Plutôt que former $J_F$ en entier, le mode arrière applique successivement les transposées aux adjoints :
\[
\bar z_{i-1}=J_{F_i}(z_{i-1})^\top\bar z_i.
\]
Cela calcule le produit Jacobienne-transposée vecteur pour la graine $v=\bar z_L$. Sur un DAG, les adjoints des nœuds parents sont accumulés avant de poursuivre vers les entrées.

## VII. Coût, dimensions et choix du mode

Pour $F:\mathbb R^n\to\mathbb R^m$, calculer une JVP ou VJP coûte typiquement un nombre constant de passes de primitive, avec des constantes dépendantes des opérations. Une Jacobienne dense complète peut demander $n$ JVP (une par direction de base) ou $m$ VJP (une par sortie). Le choix dépend donc des tailles :

| Besoin | Souvent préférable | Raison |
|---|---|---|
| Produit $J_Fu$ pour quelques directions, $n$ petit | Mode avant | Une direction par passage |
| Produit $J_F^\top v$ pour quelques poids, $m$ petit | Mode arrière | Une graine de sortie par passage |
| Gradient d'une perte scalaire à beaucoup de paramètres | Mode arrière | Une sortie, nombreuses entrées |
| Jacobienne complète d'une fonction très large | Comparer $n$ et $m$ | Le nombre de produits directionnels dépend de la plus petite dimension |

Ces règles décrivent le nombre de directions, pas une constante universelle de temps. La taille des tenseurs intermédiaires, les noyaux matériels, les opérations creuses, le parallélisme et la réutilisation peuvent changer le coût réel.

## VIII. Mémoire, graphe et checkpointing

Le mode avant conserve généralement les tangentes en même temps que les valeurs. Le mode arrière doit souvent garder des valeurs intermédiaires (activations) pour calculer les dérivées locales pendant la remontée. Dans les réseaux profonds, cette mémoire peut être aussi importante que les paramètres.

Le **checkpointing** conserve seulement certains nœuds, puis recalcule les portions du graphe nécessaires au passage arrière. Il échange du calcul supplémentaire contre une réduction mémoire. Le meilleur compromis dépend de la profondeur, du coût des primitives, de l'accès mémoire et des limites de mémoire de l'appareil. Il ne change pas la dérivée mathématique, mais peut changer l'ordre d'évaluation et les arrondis.

Une implémentation dynamique enregistre les opérations exécutées; un graphe peut être reconstruit à chaque passe. Les graphes statiques peuvent optimiser une structure connue à l'avance. Les flux de contrôle, opérations en place et règles personnalisées demandent une attention particulière : ils peuvent compliquer le graphe ou invalider des valeurs sauvegardées.

## IX. Ce que AD n'est pas

| Méthode | Principe | Forces | Limites |
|---|---|---|---|
| Dérivation symbolique | Manipule et simplifie des expressions | Formules exactes et lisibles pour petits problèmes | Croissance de l'expression, simplifications coûteuses |
| Dérivation automatique | Compose les dérivées locales du programme | Précision de l'arithmétique flottante, gradients de grands calculs | Besoin de primitives différentiables; arrondis et mémoire |
| Différences finies | Perturbe l'entrée et compare les sorties | Simple, utile pour vérifier | Erreur de troncature, annulation et coût élevé en dimension |

AD n'est ni une approximation par petit pas, ni nécessairement une formule symbolique. Ses résultats sont numériques parce que les valeurs sont calculées en flottant, mais l'algorithme applique des dérivées locales exactes des primitives implémentées (à l'erreur d'arrondi près). Les différences finies restent utiles comme contrôle indépendant sur de petites dimensions.

## X. Non-lissité, sous-gradients et prudence

La règle de chaîne classique suppose des primitives différentiables au point considéré. Pour $|x|$ en 0 ou ReLU $\max(0,x)$ en 0, la dérivée classique n'existe pas. Certains systèmes choisissent une valeur de sous-gradient ou une convention de dérivation, souvent 0 pour ReLU à l'origine; ce choix est une règle de l'implémentation, pas l'existence d'une dérivée classique.

Dans des problèmes convexes, un sous-gradient est un vecteur qui définit un plan d'appui, et il sert à l'optimisation non lisse. Pour une fonction non convexe ou une opération à discontinuité de gradient, le choix d'une règle locale ne garantit pas les propriétés d'un sous-gradient convexe. `max`, opérations d'indexation, seuils et branchements peuvent avoir des points de non-différentiabilité; vérifier le comportement précis de la bibliothèque.

Les gradients peuvent aussi être numériquement instables : arrondi, annulation, sous-flux/sur-flux et produits successifs très petits ou grands. Un gradient calculé par AD n'est pas automatiquement bien conditionné ni sémantiquement correct si le graphe, la perte ou les unités sont mal conçus.

## XI. Figure — propagation avant et accumulation arrière

```mermaid
flowchart LR
  X["x"] --> MUL["p = x · y"]
  Y["y"] --> MUL
  X --> SIN["s = sin(x)"]
  MUL --> ADD["f = p + s"]
  SIN --> ADD
  ADD --> OUT["sortie scalaire f"]
  OUT -. "adjoint 1" .-> ADD
  ADD -. "somme des chemins" .-> X
  ADD -. "adjoint" .-> Y
```

À l'aller, les valeurs $p,s,f$ sont évaluées. Au retour, $x$ reçoit deux contributions, $y$ une; un moteur AD les additionne avant de retourner les gradients.

## XII. Mini-moteurs avant et arrière, puis différence finie

Le code suivant implémente uniquement trois opérations scalaires ($+$, $\times$, sinus) afin de rendre visibles les règles locales. Le mode avant transporte une paire (valeur, tangente). Le mode arrière enregistre les parents et dérivées locales, puis parcourt le DAG à l'envers en accumulant les adjoints. Ce n'est pas un moteur de production : il n'a ni tenseurs, ni broadcast, ni contrôle de graphes mutables.

```python
import math

class Dual:
    def __init__(self, value, tangent=0.0):
        self.value = float(value)
        self.tangent = float(tangent)

    @staticmethod
    def coerce(other):
        return other if isinstance(other, Dual) else Dual(other)

    def __add__(self, other):
        other = self.coerce(other)
        return Dual(self.value + other.value,
                    self.tangent + other.tangent)

    __radd__ = __add__

    def __mul__(self, other):
        other = self.coerce(other)
        return Dual(self.value * other.value,
                    self.tangent * other.value + self.value * other.tangent)

    __rmul__ = __mul__

    def sin(self):
        return Dual(math.sin(self.value), math.cos(self.value) * self.tangent)


class Node:
    def __init__(self, value, parents=()):
        self.value = float(value)
        self.parents = list(parents)  # paires (parent, dérivée locale)
        self.adjoint = 0.0

    @staticmethod
    def coerce(other):
        return other if isinstance(other, Node) else Node(other)

    def __add__(self, other):
        other = self.coerce(other)
        return Node(self.value + other.value,
                    [(self, 1.0), (other, 1.0)])

    __radd__ = __add__

    def __mul__(self, other):
        other = self.coerce(other)
        return Node(self.value * other.value,
                    [(self, other.value), (other, self.value)])

    __rmul__ = __mul__

    def sin(self):
        return Node(math.sin(self.value), [(self, math.cos(self.value))])

    def backward(self):
        topo, visited = [], set()

        def visit(node):
            if node not in visited:
                visited.add(node)
                for parent, _ in node.parents:
                    visit(parent)
                topo.append(node)

        visit(self)
        for node in topo:
            node.adjoint = 0.0
        self.adjoint = 1.0  # graine de la sortie scalaire
        for node in reversed(topo):
            for parent, local_derivative in node.parents:
                parent.adjoint += node.adjoint * local_derivative


def f_plain(x, y):
    return x * y + math.sin(x)


x0, y0 = 2.0, 3.0
eps = 1e-6

# Mode avant : direction (dx, dy) = (1, -1), donc une JVP
xd, yd = Dual(x0, 1.0), Dual(y0, -1.0)
out_dual = xd * yd + xd.sin()
expected_value = x0 * y0 + math.sin(x0)
expected_grad_x = y0 + math.cos(x0)
expected_grad_y = x0
expected_jvp = expected_grad_x - expected_grad_y
assert abs(out_dual.value - expected_value) < 1e-12
assert abs(out_dual.tangent - expected_jvp) < 1e-12

# Mode arrière : VJP avec graine 1 pour la sortie scalaire
x, y = Node(x0), Node(y0)
out = x * y + x.sin()
out.backward()
assert abs(x.adjoint - expected_grad_x) < 1e-12
assert abs(y.adjoint - expected_grad_y) < 1e-12

# Contrôle indépendant par différences finies centrées
fd_x = (f_plain(x0 + eps, y0) - f_plain(x0 - eps, y0)) / (2.0 * eps)
fd_y = (f_plain(x0, y0 + eps) - f_plain(x0, y0 - eps)) / (2.0 * eps)
assert abs(fd_x - x.adjoint) < 1e-7
assert abs(fd_y - y.adjoint) < 1e-7
print("Tous les tests du chapitre passent.")
```

Sortie attendue : `Tous les tests du chapitre passent.` Le test fini-différentiel contrôle le point et les deux coordonnées choisis; il ne prouve pas les dérivées pour tout le domaine. Le code valide également l'accumulation de deux chemins vers $x$ : produit et sinus.

## XIII. Exercices progressifs et corrigés

### Exercice 1 — dimensions d'une JVP et d'une VJP

Soit $F:\mathbb R^5\to\mathbb R^2$. Donner les formes de $J_F$, $J_Fu$ pour $u\in\mathbb R^5$, et $J_F^\top v$ pour $v\in\mathbb R^2$.

**Corrigé.** $J_F$ est $(2,5)$. La JVP $J_Fu$ a forme $(2,1)$, celle de la sortie. La VJP $J_F^\top v$ a forme $(5,1)$, celle de l'entrée.

### Exercice 2 — nombre de passages pour former une Jacobienne

Pour $F:\mathbb R^{1000}\to\mathbb R^3$, combien de produits directionnels sont typiquement nécessaires pour former toute la Jacobienne par JVP ou VJP ? Quel mode est généralement moins coûteux en nombre de directions ?

**Corrigé.** Les JVP avec les 1000 vecteurs de base donnent les 1000 colonnes; les VJP avec 3 vecteurs de base de sortie donnent les 3 lignes (transposées). Le mode arrière demande typiquement moins de directions ici. Le coût réel dépend aussi des primitives et de la mémoire, mais ce comptage favorise trois VJP.

### Exercice 3 — somme des chemins dans un DAG

Pour $f(x)=x^2+\sin x$, calculer $df/dx$. Pourquoi un passage arrière doit-il additionner deux contributions à $x$ ?

**Corrigé.** $df/dx=2x+\cos x$. Le nœud $x$ nourrit $x^2$ et $\sin x$; les adjoints locaux valent respectivement $2x$ et $\cos x$, et leur somme donne l'adjoint total.

### Exercice 4 — nombre dual

En mode avant, calculer la valeur et la tangente de $f(x,y)=xy$ au point $(2,3)$ dans la direction $(1,-1)$.

**Corrigé.** La valeur vaut 6. La différentielle est $df=y\,dx+x\,dy=3\cdot1+2\cdot(-1)=1$; la paire duale de sortie est donc $(6,1)$.

### Exercice 5 — AD ou différences finies

Donner deux avantages de la dérivation automatique sur différences finies pour un gradient de grande dimension, et une raison de conserver les différences finies.

**Corrigé.** AD applique les dérivées locales sans choisir de pas et un seul reverse pass donne toutes les composantes d'un gradient scalaire; les différences finies nécessitent de nombreuses évaluations et souffrent du compromis troncature/annulation. On garde néanmoins un test fini-différentiel sur de petits cas comme contrôle indépendant d'une implémentation AD.

### Exercice 6 — point non différentiable

Pour ReLU $r(x)=\max(0,x)$, la dérivée classique existe-t-elle en 0 ? Que signifie si une bibliothèque retourne 0 ?

**Corrigé.** Non : la dérivée à gauche vaut 0 et celle à droite vaut 1. Une bibliothèque qui retourne 0 applique une convention/sous-gradient pour poursuivre l'optimisation; elle ne rend pas la fonction différentiable en 0.

### Exercice 7 — mémoire du mode arrière

Pourquoi un mode arrière peut-il consommer beaucoup de mémoire, et que fait le checkpointing ?

**Corrigé.** Le passage arrière a besoin des valeurs intermédiaires pour évaluer les dérivées locales; les conserver coûte de la mémoire. Le checkpointing sauvegarde certains nœuds et recalcule les autres au besoin, réduisant la mémoire au prix de calcul supplémentaire.

## XIV. Synthèse, sources et limites

- AD compose les dérivées locales d'un programme évalué; elle n'est ni une dérivation symbolique globale ni une différence finie.
- Le mode avant calcule $J_Fu$; le mode arrière calcule $J_F^\top v$ et accumule les contributions des chemins du DAG.
- Une sortie scalaire et beaucoup de paramètres favorisent le mode arrière; quelques directions d'entrée favorisent le mode avant.
- Le mode arrière conserve ou recalcule des activations; le checkpointing échange du calcul contre de la mémoire.
- Aux points non lisses, les bibliothèques peuvent appliquer une convention de sous-gradient; cette valeur n'est pas une dérivée classique si celle-ci n'existe pas.

**Références consultées le 27 décembre 2026.** Baydin, Pearlmutter, Radul et Siskind, « Automatic differentiation in machine learning: a survey », *Journal of Machine Learning Research*, 18(153), 2018, [article](https://www.jmlr.org/papers/v18/17-468.html), expose les modes avant/arrière et leurs usages. Les graphes de calcul et règles de rétropropagation sont présentés dans Goodfellow, Bengio et Courville, *Deep Learning* (2016), chapitre 6, [Deep Feedforward Networks](https://www.deeplearningbook.org/contents/mlp.html). La vérification à tolérance du code est documentée par NumPy [`numpy.testing.assert_allclose`](https://numpy.org/doc/stable/reference/generated/numpy.testing.assert_allclose.html). Les liens ont répondu HTTP 200 au contrôle. Les exemples et le mini-moteur sont originaux; le contrôle d'accès HTTP n'est pas une revue exhaustive des ressources.

**Périmètre.** Le mini-code gère uniquement des nombres scalaires, somme, produit et sinus; les systèmes de production doivent aussi gérer tenseurs, broadcast, opérations en place, dispositifs et règles personnalisées. Le chapitre ne détaille pas l'optimisation mémoire avancée, l'AD d'ordre supérieur, les dérivées faibles ni les théorèmes d'optimisation non lisse. Les calculs flottants peuvent diverger légèrement selon l'ordre d'évaluation.

## Vérification interne des nombres affichés

Pour $f(x,y)=xy+\sin x$ au point $(2,3)$, les dérivées analytiques sont $\partial_xf=3+\cos2$, $\partial_yf=2$ et la JVP en $(1,-1)$ vaut $1+\cos2$. Le mini-code dual, reverse-mode et les différences finies centrées vérifient ces résultats; la revue indépendante a vérifié les dimensions, le DAG, sept corrigés, le code et trois références dans le périmètre indiqué.

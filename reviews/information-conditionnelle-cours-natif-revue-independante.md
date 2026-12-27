# Revue indépendante — information conditionnelle (01.11 + 01.13)

## Verdict : ACCEPTÉ

J’ai vérifié indépendamment `content/courses/01-11-information-et-prediction-conditionnelle.json`, le SVG lié et les références avant de consulter le contrôle auteur. Les calculs et les hypothèses de moments sont cohérents; aucun blocage résiduel.

## Calculs et hypothèses

La loi conjointe de l’exemple attribue une probabilité `1/4` à chacun des couples `(0,0)`, `(0,2)`, `(1,2)`, `(1,4)`. Elle donne `E[Y]=2` et `Var(Y)=2`. Conditionnellement à `X=0`, la moyenne est `1` et la variance `1`; conditionnellement à `X=1`, elles valent `3` et `1`. On retrouve donc

`E[Var(Y|X)]=1`, `Var(E[Y|X])=1`, et `Var(Y)=1+1=2`.

Un calcul indépendant sur l’énumération des quatre issues confirme ces valeurs. Il confirme aussi l’orthogonalité du résidu `Y−E[Y|X]` à une fonction non constante choisie de `X`.

L’affirmation d’optimalité du prédicteur conditionnel est correctement bornée par `E[Y²]<∞`, condition qui place `Y` et `E[Y|X]` dans `L²`. La décomposition de variance requiert bien une variance finie. Le passage d’orthogonalité est mathématiquement entendu pour des fonctions carrées-intégrables de `X`; ce cadre suffit pour le terme croisé utilisé dans la preuve et l’énoncé est cohérent avec les hypothèses précédentes.

## Figure et accessibilité

Le SVG est bien formé et comporte `role="img"`, `title`, `desc` et un texte alternatif cohérent. Le rendu est lisible : les issues conditionnelles, les moyennes des deux groupes, la moyenne globale et l’addition des deux composantes de variance sont identifiables. La figure n’étend pas indûment l’exemple discret à toute distribution multivariée.

## Références

Les deux pages MIT OpenCourseWare indiquées répondent HTTP 200 et conviennent comme ressources de cours sur probabilités, conditionnement et distributions/moments. Les références sont présentées comme ressources d’approfondissement, et le module distingue le calcul discret de portée générale.

- MIT OCW, *18.600 Probability and Random Variables* : https://ocw.mit.edu/courses/18-600-probability-and-random-variables-fall-2019/
- MIT OCW, *18.05 Introduction to Probability and Statistics* : https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/

## Périmètre

Revue limitée aux calculs probabilistes, aux hypothèses L², à la pédagogie, au SVG associé et aux références. Aucun fichier du cours ou de l’intégration n’a été modifié.

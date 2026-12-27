# Revue indépendante — 01.01 « Une transformation linéaire : qu’est-ce qui est gardé ? »

## Verdict : ACCEPTÉ

Les calculs de noyau, d’image et de rang sont exacts. La leçon est cohérente et assez compacte pour une présentation orale d’environ dix minutes. Le dernier ajustement SVG corrige l’unique blocage visuel relevé lors de la première revue : la droite image passe maintenant par l’origine des axes sans traverser le pied de figure.

## Vérification mathématique

Pour
\[
T(x,y)=(x+2y,2x+4y),\qquad
A=\begin{bmatrix}1&2\\2&4\end{bmatrix},
\]
les colonnes de `A` sont bien `T(e₁)=(1,2)` et `T(e₂)=(2,4)`. On a
\[
T(x,y)=(x+2y)(1,2),\quad
\operatorname{Im}(T)=\operatorname{span}\{(1,2)\},\quad
\operatorname{rang}(T)=1.
\]
La sortie est nulle si et seulement si `x+2y=0`, d’où
\[
\ker T=\operatorname{span}\{(-2,1)\},\quad \dim\ker T=1,
\]
et le théorème du rang donne `2=1+1`. Les exemples de fibres sont cohérents : `T(1,0)=(1,2)` et `T(-1,1)=(1,2)`. Le quiz utilise correctement `rang(T)=3−1=2` pour une application de `R³` vers `R²` ayant un noyau de dimension 1.

Les énoncés sur le changement de bases, le rang, l’image et le biais affine sont corrects. Le théorème du rang est bien annoncé en dimension finie et le périmètre précise l’espace réel de dimension finie.

## Vérification du SVG

Le SVG a été rendu en PNG et inspecté. Il comporte un titre, une description liée par `aria-labelledby`, des libellés lisibles et un texte alternatif correspondant à l’illustration. La droite bleue de l’image passe par l’intersection des axes `(600,335)` et le point `T(v)` `(610,315)`; le déplacement image est proportionnel à `(1,2)`. Le segment rouge représente la direction de noyau reliant deux entrées de même image. La droite corrigée reste entièrement dans le panneau et ne recouvre plus le texte de pied.

## Pédagogie, sources et portée

La progression est claire : combinaisons et application linéaire, noyau/image/rang, exemple unique, justification par extension d’une base, puis question de contrôle. Le dessin soutient la distinction entre domaine, directions invisibles et sorties atteignables. L’usage de `span` est contextualisé par l’exemple; une traduction orale « droite engendrée par » reste possible, mais aucune correction n’est nécessaire.

Les URL MIT OpenCourseWare et Axler répondent `200` et correspondent aux ressources citées. La limite aux espaces réels de dimension finie est explicite. Aucun changement n’a été apporté au cours ni au SVG pendant cette revue.

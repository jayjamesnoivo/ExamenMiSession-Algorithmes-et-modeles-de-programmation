# AMP — Examen final — Réponses

Nom et prénom : Noivo Jeremy-James

## A. Trace

| Étape | Valeur lue | Action | Pile après traitement, sommet à gauche |
| --- | --- | --- | --- |
| Départ | — | Créer la pile. | `[]` |
| 1 | `".."` | Rester à la racine, car la pile est vide. | `[]` |
| 2 | `"cours"` | Empiler cours. | `["cours"]` |
| 3 | `"tris"` | Empiler tris. | `["tris", "cours"]` |
| 4 | `".."` | Dépiler tris pour revenir au dossier parent. | `["cours"]` |
| 5 | `"."` | Rester dans le dossier actuel. | `["cours"]` |
| 6 | `"piles"` | Empiler piles. | `["piles", "cours"]` |
| 7 | `".."` | Dépiler piles pour revenir au dossier parent. | `["cours"]` |

Tableau retourné : `["cours"]`.

## C. Tests personnels

| Test | Entrée | Résultat attendu | Résultat obtenu |
| --- | --- | --- | --- |
| 1 - Retour complet à la racine | `["cours", "tris", "..", ".."]` | `[]` | `[]` |
| 2 - Dossiers identiques | `["cours", "cours"]` | `["cours", "cours"]` | `["cours", "cours"]` |

Les deux tests personnels ont réussi.
Au total, les 7 tests ont réussi.

## D. Explications

### 1. Pourquoi une pile ?

Une pile convient à ce problème, car elle fonctionne selon
le principe LIFO (dernier entré, premier sorti).

Lorsqu'un nom de dossier est rencontré, il est ajouté au
sommet de la pile. Le déplacement ".." permet de retirer
le dernier dossier ajouté si la pile n'est pas vide,
tandis que "." laisse le chemin inchangé.

### 2. Coûts en temps et en mémoire auxiliaire

Temps : O(n).

Mémoire auxiliaire : O(n) dans le pire des cas.

Justification : chaque déplacement est traité une seule fois
avec des opérations de pile de coût constant, et la conversion
finale est également linéaire. Dans le pire des cas, les n
déplacements sont des noms de dossiers qui doivent tous
être conservés dans la pile.
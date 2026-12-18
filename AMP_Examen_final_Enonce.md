# AMP — Examen final

## Simplifier un chemin de dossiers

**Durée : 2 heures · Travail individuel · Note sur 100**

Notes de cours et fichiers fournis autorisés. Collaboration et assistance générative interdites. Les mesures d’accommodement officielles s’appliquent.

## 1. Le problème

Vous recevez un tableau de déplacements. Le départ se fait à la racine, représentée par un tableau vide.

Chaque valeur est un nom de dossier, `'.'` ou `'..'`.

Exemple : `['cours', 'tris', '..', 'piles', '.']` devient `['cours', 'piles']`.

### Comportement à reproduire

Lire les déplacements de gauche à droite. Conserver le chemin courant dans une pile.

- Un **nom de dossier** : ajouter ce nom au sommet.
- `'.'` : garder le chemin inchangé.
- `'..'` : retirer le dernier dossier ajouté, si la pile n’est pas vide.
- `'..'` à la racine : garder la pile vide.

Retourner les noms conservés, dans l’ordre de la racine vers le dernier dossier.

Les noms sont conservés tels quels. Deux noms identiques successifs restent deux dossiers. Les données sont fictives : le programme travaille sur le tableau fourni.

## 2. Le travail demandé

### A. Tracer le traitement — 15 points

Dans `reponses.md`, complétez la trace du tableau suivant :

```javascript
["..", "cours", "tris", "..", ".", "piles", ".."]
```

Pour chaque valeur, indiquez l’action et la pile obtenue. Écrivez le sommet à gauche. Indiquez aussi le tableau retourné à la fin.

### B. Programmer — 60 points

Complétez **`simplifierChemin(deplacements)`** dans `chemin.mjs`.

- Utilisez la classe `StackLL` fournie et ses méthodes publiques.
- Retournez un nouveau tableau. Conservez l’ordre demandé.
- Gardez le tableau d’entrée inchangé.
- Les entrées sont toujours valides. Aucune validation de type à ajouter.
- Gardez les classes et la fonction de conversion fournies inchangées.

La pile vide et la conversion finale sont déjà préparées. Écrivez le traitement entre les deux.

| Méthode de `StackLL` | Utilité |
| --- | --- |
| `push(valeur)` | Ajouter au sommet. |
| `pop()` | Retirer et retourner le sommet. |
| `peek()` | Lire le sommet sans le retirer. |
| `isEmpty()` | Vérifier si la pile est vide. |

`pop()` et `peek()` retournent `null` si la pile est vide. La fonction fournie `pileVersTableau` vide la pile et remet les valeurs du fond vers le sommet dans un tableau.

### C. Tester — 15 points

Lancez les tests fournis :

```bash
node tests.mjs
```

Ajoutez **deux appels à `verifier(nom, entree, attendu)`** dans la zone indiquée de `tests.mjs`.

Choisissez deux entrées différentes des exemples fournis, dont au moins un cas limite. Dans `reponses.md`, notez les entrées, les résultats attendus et les résultats obtenus.

### D. Expliquer — 10 points

Répondez brièvement dans `reponses.md` :

1. Pourquoi une pile convient-elle à ce problème ?
2. Pour n valeurs en entrée, quels sont les coûts en temps et en mémoire auxiliaire ? Justifiez en une ou deux phrases. Pour cette question, considérez les comparaisons de valeurs de coût constant.

## 3. Résultats attendus

| Entrée | Tableau retourné |
| --- | --- |
| `[]` | `[]` |
| `["cours", "piles"]` | `["cours", "piles"]` |
| `["cours", ".", "piles"]` | `["cours", "piles"]` |
| `["cours", "tris", "..", "piles"]` | `["cours", "piles"]` |
| `["..", "..", "cours"]` | `["cours"]` |

## 4. Organisation et remise

Commencez dans le dossier extrait de l’archive. Les imports sont prêts. Le programme s’exécute avec Node.js.

Temps conseillé : **15 min** de trace, **60 min** de programmation, **25 min** de tests, **10 min** d’explications et **10 min** de vérification.

La programmation est évaluée ainsi : fonctionnement **40 points**, cas particuliers **15 points**, lisibilité **5 points**.

Déposez le dossier complet dans le devoir Teams, sous forme d’une archive **`NOM_Prenom_AMP_Final.zip`**, avant la fin de la séance. Inscrivez votre nom dans `reponses.md`.

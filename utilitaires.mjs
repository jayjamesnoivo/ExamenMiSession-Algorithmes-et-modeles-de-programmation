// Fonction fournie. Elle vide la pile et retourne ses valeurs
// du fond vers le sommet. Ne pas modifier ce fichier.
export function pileVersTableau(pile) {
  const resultat = new Array(pile.getSize());

  for (let index = resultat.length - 1; index >= 0; index--) {
    resultat[index] = pile.pop();
  }

  return resultat;
}

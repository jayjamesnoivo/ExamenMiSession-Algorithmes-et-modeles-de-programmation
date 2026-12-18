import { StackLL } from "./stack_linked_list.mjs";
import { pileVersTableau } from "./utilitaires.mjs";

export function simplifierChemin(deplacements) {
  const pile = new StackLL();

  for (const deplacement of deplacements) {
    if (deplacement === ".") {
      continue;
    } else if (deplacement === "..") {
      if (!pile.isEmpty()) {
        pile.pop();
      }
    } else {
      pile.push(deplacement);
    }
  }

  return pileVersTableau(pile);
}
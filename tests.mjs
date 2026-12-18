import assert from "node:assert/strict";
import { simplifierChemin } from "./chemin.mjs";

let echecs = 0;
let total = 0;

// Utilisez cette fonction pour ajouter vos deux tests à la fin du fichier.
function verifier(nom, entree, attendu) {
  total++;
  try {
    assert.deepEqual(simplifierChemin(entree), attendu);
    console.log("OK -", nom);
  } catch (erreur) {
    echecs++;
    console.log("ÉCHEC -", nom);
    console.log(erreur.message);
  }
}

// Tests fournis.
verifier("Tableau vide", [], []);
verifier("Deux dossiers", ["cours", "piles"], ["cours", "piles"]);
verifier("Rester sur place", ["cours", ".", "piles"], ["cours", "piles"]);
verifier("Revenir au parent", ["cours", "tris", "..", "piles"], ["cours", "piles"]);
verifier("Rester à la racine", ["..", "..", "cours"], ["cours"]);

// Vos deux tests personnels : ajoutez deux appels à verifier ici.
verifier("Retour complet à la racine", ["cours", "tris", "..", ".."], []);
verifier("Dossiers identiques", ["cours", "cours"], ["cours", "cours"]);

console.log(`
${total - echecs}/${total} tests réussis.`);
if (echecs > 0) {
  process.exitCode = 1;
}
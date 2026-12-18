# Algorithmes et modèles de programmation

## Examen Mi-session — Simplification d'un chemin

**Auteur :** Jeremy-James Noivo

## Description

Ce projet consiste à simplifier un chemin de dossiers
en utilisant une pile basée sur une liste chaînée.

## Fonctionnement

- Un nom de dossier est ajouté à la pile.
- Le déplacement "." conserve le dossier actuel.
- Le déplacement ".." permet de revenir au dossier parent.
- Il est impossible de remonter au-delà de la racine.

## Structure du projet

- chemin.mjs : algorithme de simplification.
- linked_list.mjs : liste chaînée.
- stack_linked_list.mjs : structure de pile.
- utilitaires.mjs : conversion de la pile en tableau.
- tests.mjs : tests de validation.
- reponses.md : réponses et explications.

## Exécution des tests

Exécuter la commande suivante dans le terminal :

    node tests.mjs

## Résultats

- Tests fournis : 5/5
- Tests personnels : 2/2
- Total : 7/7 tests réussis.

## Complexité algorithmique

- Temps : O(n)
- Mémoire auxiliaire : O(n) dans le pire des cas.

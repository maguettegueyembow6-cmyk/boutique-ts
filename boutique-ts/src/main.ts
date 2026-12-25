import "./style.css";

function trouver<T extends HTMLElement>(selecteur: string): T {
  const element = document.querySelector<T>(selecteur);

  if (!element) {
    throw new Error(`Élément introuvable : ${selecteur}`);
  }

  return element;
}

// Récupération des éléments HTML
const zoneCatalogue = trouver<HTMLDivElement>("#catalogue");

const listePanier = trouver<HTMLUListElement>("#lignes-panier");

const zoneTotal = trouver<HTMLElement>("#total");

const compteur = trouver<HTMLSpanElement>("#compteur");

const champRecherche = trouver<HTMLInputElement>("#recherche");

const filtreCategorie = trouver<HTMLSelectElement>("#filtre-categorie");

// Variables conservées pour les prochaines étapes
void zoneCatalogue;
void listePanier;
void zoneTotal;
void compteur;
void champRecherche;
void filtreCategorie;
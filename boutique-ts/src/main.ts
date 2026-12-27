import "./style.css";
import type { Produit, LignePanier } from "./types.ts";
import { formatPrix } from "./outils.ts";
import { catalogue } from "./catalogue.ts";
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

const filtreCategorie = trouver<HTMLSelectElement>("#filtres-categorie");

// Variables conservées pour les prochaines étapes
void zoneCatalogue;
void listePanier;
void zoneTotal;
void compteur;
void champRecherche;
void filtreCategorie;
function creerCarte(produit: Produit): HTMLElement {
  const carte = document.createElement("article");
  carte.className = "carte-produit";
  const boutonDetails = document.createElement("button");
boutonDetails.textContent = "Voir les détails";
boutonDetails.className = "bouton-details";
boutonDetails.addEventListener("click", () => {
    const fiche = document.createElement("div");
    fiche.className = "fiche-detail";

    const contenu = document.createElement("div");
    contenu.className = "contenu-fiche";

    const fermer = document.createElement("button");
    fermer.textContent = "✕";
    fermer.className = "fermer-fiche";

    const grandeImage = document.createElement("img");
    grandeImage.src = produit.images?.[0] ?? "";
    grandeImage.alt = produit.nom;
    grandeImage.className = "image-fiche";

    const nom = document.createElement("h2");
    nom.textContent = produit.nom;

    const description = document.createElement("p");
    description.textContent = produit.description;

    const prix = document.createElement("p");
    prix.textContent = "Prix : " + formatPrix(produit.prix);

    const stock = document.createElement("p");
    stock.textContent = "Stock disponible : " + produit.stock;

    fermer.addEventListener("click", () => fiche.remove());

    fiche.addEventListener("click", () => fiche.remove());

    contenu.addEventListener("click", (event) => {
        event.stopPropagation();
    });

    contenu.append(fermer, grandeImage, nom, description, prix, stock);
    fiche.appendChild(contenu);
    document.body.appendChild(fiche);
});
  const image = document.createElement("img");
image.src = produit.images?.[0] ?? "";
image.alt = produit.nom;
image.className = "image-produit";
image.style.cursor = "pointer";
const boutonPrecedent = document.createElement("button");
boutonPrecedent.textContent = "❮";

const boutonSuivant = document.createElement("button");
boutonSuivant.textContent = "❯";
boutonPrecedent.className = "bouton-galerie";
boutonSuivant.className = "bouton-galerie";
boutonPrecedent.addEventListener("click", () => {
    const images = produit.images ?? [];

    if (images.length > 1) {
        indexImage = (indexImage - 1 + images.length) % images.length;
        image.src = images[indexImage];
    }
});

boutonSuivant.addEventListener("click", () => {
    const images = produit.images ?? [];

    if (images.length > 1) {
        indexImage = (indexImage + 1) % images.length;
        image.src = images[indexImage];
    }
});

let indexImage = 0;

image.addEventListener("click", () => {
    const agrandissement = document.createElement("div");
    agrandissement.className = "agrandissement";

    const grandeImage = document.createElement("img");
    grandeImage.src = image.src;
    grandeImage.alt = image.alt;

    agrandissement.appendChild(grandeImage);

    agrandissement.addEventListener("click", () => {
        agrandissement.remove();
    });

    document.body.appendChild(agrandissement);
});
  const titre = document.createElement("h3");
  titre.textContent = produit.nom;

  const prix = document.createElement("p");
  const description = document.createElement("p");
description.textContent = produit.description;
description.className = "description-produit";
  prix.textContent = formatPrix(produit.prix);

  const bouton = document.createElement("button");
  bouton.textContent = produit.stock > 0 ? "Ajouter au panier" : "Épuisé";
  bouton.disabled = produit.stock === 0;
bouton.addEventListener("click", () => {
    ajouterAuPanier(produit);
});
 carte.append(
    image,
    boutonPrecedent,
    boutonSuivant,
    description,
    titre,
    prix,
    bouton,
    boutonDetails,
);

  return carte;
}

function afficherCatalogue(): void {
  zoneCatalogue.innerHTML = "";

  catalogue.forEach((produit) => {
    const carte = creerCarte(produit);
    zoneCatalogue.appendChild(carte);
  });
}

// Lancement de l'affichage du catalogue
afficherCatalogue();
//gestion du panier
let panier: LignePanier[] = [];
const panierEnregistre = localStorage.getItem("panier");

if (panierEnregistre) {
    try {
        panier = JSON.parse(panierEnregistre) as LignePanier[];
    } catch {
        panier = [];
        localStorage.removeItem("panier");
    }
    localStorage.setItem("panier", JSON.stringify(panier));
}
let codePromoActif = false;
function ajouterAuPanier(produit: Produit): void {
    const ligne = panier.find(
        
        (article) => article.produit.id === produit.id
    )
    if (produit.stock <= 0) {
    alert("Ce produit est actuellement indisponible !");
    return;
};

    if (ligne) {
        if (ligne.quantite < produit.stock) {
            ligne.quantite++;
        } else {
            alert("Stock insuffisant !");
            return;
        }
    } else {
        panier.push({
            produit: produit,
            quantite: 1
        });
    }

    afficherPanier();
    afficherCatalogue();
}
    function afficherPanier(): void {
    listePanier.innerHTML = "";

    let total = 0;
    let nombreArticles = 0;

    panier.forEach((ligne) => {
        const element = document.createElement("li");
        const nom = document.createElement("span");
        nom.textContent = ligne.produit.nom;

        const moins = document.createElement("button");
        moins.textContent = "-";

        moins.addEventListener("click", () => {
            if (ligne.quantite > 1) {
                ligne.quantite--;
            } else {
                panier = panier.filter(
                    article => article.produit.id !== ligne.produit.id
                );
            }

            afficherPanier();
            afficherCatalogue();
        });

        const quantite = document.createElement("span");
        quantite.textContent = String(ligne.quantite);

        const plus = document.createElement("button");
        plus.textContent = "+";

        plus.addEventListener("click", () => {
            if (ligne.quantite < ligne.produit.stock) {
                ligne.quantite++;
            } else {
                alert("Stock insuffisant !");
            }
            afficherPanier();
            afficherCatalogue();
        });
        element.append(nom, moins, quantite, plus);
        listePanier.appendChild(element);
        total += ligne.produit.prix * ligne.quantite;
        nombreArticles += ligne.quantite;
    });

    zoneTotal.textContent = formatPrix(total);
    const sousTotal = total;

let reduction = 0;

if (codePromoActif) {
    reduction = sousTotal * 0.10;
}

const fraisLivraison = sousTotal >= 30000 || sousTotal === 0 ? 0 : 2000;

const totalFinal = sousTotal - reduction + fraisLivraison;

const elementSousTotal = document.querySelector<HTMLElement>("#sous-total");
const elementReduction = document.querySelector<HTMLElement>("#reduction");
const elementFrais = document.querySelector<HTMLElement>("#frais-livraison");
const elementTotalFinal = document.querySelector<HTMLElement>("#total-final");

if (elementSousTotal) elementSousTotal.textContent = formatPrix(sousTotal);
if (elementReduction) elementReduction.textContent = formatPrix(reduction);
if (elementFrais) elementFrais.textContent = formatPrix(fraisLivraison);
if (elementTotalFinal) elementTotalFinal.textContent = formatPrix(totalFinal);
    compteur.textContent = String(nombreArticles);
    const messagePanierVide = document.querySelector<HTMLParagraphElement>("#panier-vide");
const boutonViderPanier = document.querySelector<HTMLButtonElement>("#vider-panier");

if (messagePanierVide && boutonViderPanier) {
    messagePanierVide.hidden = panier.length > 0;
    boutonViderPanier.disabled = panier.length === 0;
}
}


const boutonVider = document.querySelector<HTMLButtonElement>("#vider-panier");

if (boutonVider) {
    boutonVider.addEventListener("click", () => {
        const confirmation = confirm("Voulez-vous vraiment vider votre panier ?");

        if (confirmation) {
            panier = [];
            afficherPanier();
            afficherCatalogue();
        }
    });
}
const champCodePromo = document.querySelector<HTMLInputElement>("#code-promo");
const boutonAppliquerPromo = document.querySelector<HTMLButtonElement>("#appliquer-promo");
const messagePromo = document.querySelector<HTMLParagraphElement>("#message-promo");

if (boutonAppliquerPromo && champCodePromo && messagePromo) {
    boutonAppliquerPromo.addEventListener("click", () => {
        const code = champCodePromo.value.trim().toUpperCase();

        if (panier.length === 0) {
            messagePromo.textContent = "Ajoutez d'abord un produit au panier.";
            codePromoActif = false;
        } else if (code === "TERANGA10") {
            codePromoActif = true;
            messagePromo.textContent = "Félicitations ! Vous bénéficiez de 10 % de réduction.";
        } else {
            codePromoActif = false;
            messagePromo.textContent = "Code promotionnel invalide.";
        }

        afficherPanier();
    });
}

   
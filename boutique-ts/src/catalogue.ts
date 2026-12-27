import type { Produit } from "./types.ts";

export const catalogue: Produit[] = [
  {
    id: 1,
    nom: "Boubou brodé",
    prix: 25000,
    categorie: "vetements",
    stock: 5,
    images: [
      "/images/boubou brodé 2.jpeg",
      "/images/boubou brodé.jpeg",
      "/images/boubou brodé1.jpeg",
    ],
    description: "Magnifique boubou brodé, élégant et confortable, idéal pour vos sorties et occasions spéciales avec des jolies tissu.",
  },
  {
    id: 2,
    nom: "Chemise en wax",
    prix: 15000,
    categorie: "vetements",
    stock: 8,
    images: [
      "/images/chemise wax.jpeg",
      "/images/chemise wax1.jpeg",
      "/images/chemise wax2.jpeg",
    ],
    description: "Belle chemise en wax au design original, alliant élégance et modernité. Idéale pour un style chic et décontracté.",
  },
  {
    id: 3,
    nom: "Sandales en cuir",
    prix: 12000,
    categorie: "chaussures",
    stock: 4,
    images: [
      "/images/sandale en cuir2.jpeg",
      "/images/sandale en cuir.jpeg",
      "/images/sandale en cuir 1.jpeg"
    ],
    description: "Sandales en cuir élégantes et confortables, conçues pour accompagner vos tenues au quotidien.",
  },
  {
    id: 4,
    nom: "Babouches",
    prix: 8000,
    categorie: "chaussures",
    stock: 0,
    images: [
      "/images/babouche.jpeg",
      "/images/babouche1.jpeg",
      "/image/babouche2.jpeg"
    ],
    description: "Babouches traditionnelles au style raffiné, offrant confort et élégance pour une utilisation quotidienne.",
  },
  {
    id: 5,
    nom: "Sac en wax",
    prix: 9500,
    categorie: "accessoires",
    stock: 6,
    images: [
      "/images/sac.jpeg",
      "/images/sac1.jpeg",
      "/images/sac2.jpeg",
    ],
    description: "Sac en wax au motif africain authentique, pratique et élégant, idéal pour compléter vos tenues avec des motifs extra-ordinaire.",
  },
  {
    id: 6,
    nom: "Panier tressé",
    prix: 6000,
    categorie: "maison",
    stock: 10,
    images: [
      "/images/panier.jpeg",
      "/images/panier1.jpeg",
      "/images/panier2.jpeg"
    ],
    description: "Panier tressé artisanal, esthétique et résistant, idéal pour le rangement ou pour apporter une touche naturelle.", 
  },

];
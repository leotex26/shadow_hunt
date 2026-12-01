import type { GameMap } from "../types/map";

// Les Canaux : 32 stations réparties sur trois rives, séparées par deux
// canaux qui se rejoignent au centre de la carte (un grand canal nord-sud
// et un bras vers l'est). On ne passe d'une rive à l'autre que par quelques
// ponts (taxi seul, deux par frontière), ou par le bus et le métro, dont les
// lignes enjambent l'eau : c'est tout l'intérêt de ces deux transports ici.
//
//   - Rive ouest : la vieille ville.
//   - Rive nord-est : l'île des marchands.
//   - Rive sud-est : les docks.
//
// Réseaux, du plus dense au plus rare :
//   - TAXI  : toutes les rues d'une même rive, de voisin à voisin, plus les ponts.
//   - BUS   : 12 arrêts ; chaque liaison saute par-dessus une station qui
//             n'est pas un arrêt de bus.
//   - MÉTRO : 8 arrêts, avec les plus longs sauts.
//
// Les positions sont volontairement irrégulières (pas de grille) : les
// stations sautées par un bus ou un métro restent à moins de ~5 % de la
// ligne qui les croise, pour qu'on les voie bien "passer devant".

export const lesCanaux: GameMap = {
  id: "les-canaux",
  name: "Les Canaux",
  description: "Une ville coupée par des canaux : peu de ponts, des lignes de bus et de métro qui enjambent l'eau.",

  stations: [
    // Rive ouest — la vieille ville
    { id: 1, name: "Porte du Vieux Quai", x: 24.5, y: 11.5 },
    { id: 7, name: "Place du Beffroi", x: 7.5, y: 21 },
    { id: 8, name: "Hôtel de Ville", x: 15, y: 34 },
    { id: 9, name: "Cathédrale", x: 31, y: 27 },
    { id: 12, name: "Halle aux Draps", x: 7, y: 46.5 },
    { id: 13, name: "Jardin des Plantes", x: 36, y: 46.5 },
    { id: 16, name: "Rue des Tanneurs", x: 23.5, y: 53 },
    { id: 17, name: "Théâtre Municipal", x: 38, y: 62.5 },
    { id: 21, name: "Université", x: 13.5, y: 72.5 },
    { id: 24, name: "Marché aux Fleurs", x: 27, y: 88.5 },
    { id: 25, name: "Bibliothèque", x: 41.5, y: 82 },
    { id: 30, name: "Observatoire", x: 13.5, y: 91 },

    // Rive nord-est — l'île des marchands
    { id: 2, name: "Vieille Douane", x: 40.5, y: 8.5 },
    { id: 3, name: "Halle aux Poissons", x: 49.5, y: 18 },
    { id: 4, name: "Quai des Épices", x: 60, y: 9 },
    { id: 5, name: "Bourse du Commerce", x: 77.5, y: 12.5 },
    { id: 6, name: "Musée de la Batellerie", x: 91, y: 17.5 },
    { id: 10, name: "Pont Levant", x: 52.5, y: 34.5 },
    { id: 11, name: "Grenier à Sel", x: 67.5, y: 25.5 },
    { id: 14, name: "Place des Armateurs", x: 64, y: 41 },
    { id: 15, name: "Écluse du Nord", x: 82.5, y: 35.5 },

    // Rive sud-est — les docks
    { id: 18, name: "Gare Maritime", x: 54.5, y: 55.5 },
    { id: 19, name: "Chantier Naval", x: 80.5, y: 50.5 },
    { id: 20, name: "Entrepôts", x: 92.5, y: 58 },
    { id: 22, name: "Quai du Charbon", x: 66, y: 64.5 },
    { id: 23, name: "Grue Verte", x: 83.5, y: 68 },
    { id: 26, name: "Phare", x: 61.5, y: 79.5 },
    { id: 27, name: "Moulin du Port", x: 74, y: 77 },
    { id: 28, name: "Cale Sèche", x: 82, y: 88 },
    { id: 29, name: "Manufacture", x: 92, y: 78.5 },
    { id: 31, name: "Faubourg des Pêcheurs", x: 55.5, y: 91.5 },
    { id: 32, name: "Digue Est", x: 69.5, y: 91.5 },

  ],

  connections: [
    // =====================
    // TAXI — les rues de chaque rive
    // =====================
    { from: 1, to: 7, transports: ["taxi"] },
    { from: 1, to: 9, transports: ["taxi"] },
    { from: 2, to: 3, transports: ["taxi"] },
    { from: 3, to: 4, transports: ["taxi"] },
    { from: 3, to: 10, transports: ["taxi"] },
    { from: 3, to: 11, transports: ["taxi"] },
    { from: 4, to: 5, transports: ["taxi"] },
    { from: 4, to: 11, transports: ["taxi"] },
    { from: 5, to: 6, transports: ["taxi"] },
    { from: 5, to: 11, transports: ["taxi"] },
    { from: 5, to: 15, transports: ["taxi"] },
    { from: 6, to: 15, transports: ["taxi"] },
    { from: 7, to: 8, transports: ["taxi"] },
    { from: 8, to: 9, transports: ["taxi"] },
    { from: 8, to: 12, transports: ["taxi"] },
    { from: 8, to: 13, transports: ["taxi"] },
    { from: 8, to: 16, transports: ["taxi"] },
    { from: 9, to: 13, transports: ["taxi"] },
    { from: 10, to: 11, transports: ["taxi"] },
    { from: 10, to: 14, transports: ["taxi"] },
    { from: 11, to: 14, transports: ["taxi"] },
    { from: 11, to: 15, transports: ["taxi"] },
    { from: 12, to: 16, transports: ["taxi"] },
    { from: 12, to: 21, transports: ["taxi"] },
    { from: 13, to: 16, transports: ["taxi"] },
    { from: 13, to: 17, transports: ["taxi"] },
    { from: 14, to: 15, transports: ["taxi"] },
    { from: 16, to: 17, transports: ["taxi"] },
    { from: 16, to: 21, transports: ["taxi"] },
    { from: 17, to: 21, transports: ["taxi"] },
    { from: 17, to: 25, transports: ["taxi"] },
    { from: 18, to: 22, transports: ["taxi"] },
    { from: 19, to: 20, transports: ["taxi"] },
    { from: 19, to: 22, transports: ["taxi"] },
    { from: 19, to: 23, transports: ["taxi"] },
    { from: 20, to: 23, transports: ["taxi"] },
    { from: 21, to: 24, transports: ["taxi"] },
    { from: 21, to: 30, transports: ["taxi"] },
    { from: 22, to: 23, transports: ["taxi"] },
    { from: 22, to: 26, transports: ["taxi"] },
    { from: 22, to: 27, transports: ["taxi"] },
    { from: 23, to: 27, transports: ["taxi"] },
    { from: 23, to: 29, transports: ["taxi"] },
    { from: 24, to: 25, transports: ["taxi"] },
    { from: 24, to: 30, transports: ["taxi"] },
    { from: 26, to: 27, transports: ["taxi"] },
    { from: 26, to: 31, transports: ["taxi"] },
    { from: 26, to: 32, transports: ["taxi"] },
    { from: 27, to: 28, transports: ["taxi"] },
    { from: 27, to: 29, transports: ["taxi"] },
    { from: 27, to: 32, transports: ["taxi"] },
    { from: 28, to: 29, transports: ["taxi"] },
    { from: 28, to: 32, transports: ["taxi"] },
    { from: 31, to: 32, transports: ["taxi"] },

    // =====================
    // TAXI — les ponts (deux entre chaque paire de rives)
    // =====================
    { from: 1, to: 2, transports: ["taxi"] },
    { from: 10, to: 13, transports: ["taxi"] },
    { from: 14, to: 18, transports: ["taxi"] },
    { from: 15, to: 19, transports: ["taxi"] },
    { from: 17, to: 18, transports: ["taxi"] },
    { from: 25, to: 31, transports: ["taxi"] },

    // =====================
    // BUS SEUL — 12 arrêts : 2, 5, 7, 10, 13, 16, 19, 22, 25, 28, 30, 31
    // =====================
    { from: 2, to: 5, transports: ["bus"] },
    { from: 2, to: 7, transports: ["bus"] },
    { from: 5, to: 10, transports: ["bus"] },
    { from: 7, to: 16, transports: ["bus"] },
    { from: 10, to: 19, transports: ["bus"] },
    { from: 13, to: 22, transports: ["bus"] },
    { from: 13, to: 25, transports: ["bus"] },
    { from: 19, to: 28, transports: ["bus"] },
    { from: 22, to: 31, transports: ["bus"] },
    { from: 25, to: 30, transports: ["bus"] },
    { from: 28, to: 31, transports: ["bus"] },

    // =====================
    // MÉTRO SEUL — 8 arrêts : 1, 11, 12, 13, 18, 20, 26, 30
    // =====================
    { from: 1, to: 12, transports: ["metro"] },
    { from: 11, to: 13, transports: ["metro"] },
    { from: 11, to: 18, transports: ["metro"] },
    { from: 11, to: 26, transports: ["metro"] },
    { from: 12, to: 30, transports: ["metro"] },
    { from: 13, to: 30, transports: ["metro"] },
    { from: 18, to: 30, transports: ["metro"] },
    { from: 20, to: 26, transports: ["metro"] },
  ],

  balance: {
    ticketsByRole: {
      detective: { taxi: 9, bus: 6, metro: 4 },
      "mister-x": { taxi: 9, bus: 6, metro: 4, black: 4 },
    },

    startingPositions: { detectives: [2, 20], misterX: 13 },
    revealTurns: [3, 6, 9, 12, 15, 18, 21],
    finalTurn: 24,
  },
};

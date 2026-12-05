import type { TransportType } from "./map";
import type { PlayerRole } from "./player";
import type { TicketPayment } from "../engine/movement";

// Un déplacement, tel qu'il s'est réellement joué — contrairement à
// MisterXMoveRecord (historique *visible* des détectives, qui ne garde ni
// les stations ni le transport réel d'un ticket noir). Ce journal complet
// sert au récapitulatif de fin de partie : tout y est révélé.
export interface MoveLogEntry {
  // Tour de la table (le compteur affiché), pas l'index du coup.
  turn: number;
  playerId: string;
  role: PlayerRole;
  from: number;
  to: number;
  // Transport réellement emprunté.
  transport: TransportType;
  // Ticket dépensé : le transport, ou "black" pour un ticket noir.
  payment: TicketPayment;
}

// Tickets dépensés par type (un ticket noir compte comme "black", quel
// que soit le transport qu'il a masqué).
export interface TicketCounts {
  taxi: number;
  bus: number;
  metro: number;
  black: number;
}

export type Winner = "detectives" | "mister-x";

import type { Player, PlayerRole } from "./types/player";
import type { MoveLogEntry, TicketCounts } from "./types/recap";

// Calculs purs sur le journal des coups : pas de React, pas de stockage.

export function getLastTurn(log: MoveLogEntry[]): number {
  return log.reduce((last, entry) => Math.max(last, entry.turn), 0);
}

// Position de chaque joueur au départ : la case d'où il a joué son premier
// coup, ou — s'il n'a jamais joué — sa position actuelle.
export function getStartPositions(log: MoveLogEntry[], players: Player[]): Record<string, number> {
  const positions: Record<string, number> = {};

  for (const player of players) {
    const firstMove = log.find((entry) => entry.playerId === player.id);

    positions[player.id] = firstMove ? firstMove.from : player.position;
  }

  return positions;
}

// Position de chaque joueur à la fin du tour `step` (0 = au départ).
export function getPositionsAtStep(
  log: MoveLogEntry[],
  players: Player[],
  step: number,
): Record<string, number> {
  const positions = getStartPositions(log, players);

  for (const entry of log) {
    if (entry.turn <= step) {
      positions[entry.playerId] = entry.to;
    }
  }

  return positions;
}

// Stations visitées par un joueur, dans l'ordre, jusqu'au tour `step`
// inclus (par défaut : toute la partie). Commence par la case de départ.
export function getPlayerPath(
  log: MoveLogEntry[],
  playerId: string,
  startPosition: number,
  step: number = Infinity,
): number[] {
  const path = [startPosition];

  for (const entry of log) {
    if (entry.playerId === playerId && entry.turn <= step) {
      path.push(entry.to);
    }
  }

  return path;
}

export function countTicketsSpent(log: MoveLogEntry[], role: PlayerRole): TicketCounts {
  const counts: TicketCounts = { taxi: 0, bus: 0, metro: 0, black: 0 };

  for (const entry of log) {
    if (entry.role === role) {
      counts[entry.payment] += 1;
    }
  }

  return counts;
}

export interface MisterXSummary {
  moves: number;
  distinctStations: number;
  // Transports réellement empruntés (ticket noir compris : on révèle tout
  // à la fin de la partie).
  transports: Record<"taxi" | "bus" | "metro", number>;
  blackTickets: number;
}

export function summarizeMisterX(log: MoveLogEntry[]): MisterXSummary {
  const moves = log.filter((entry) => entry.role === "mister-x");

  const stations = new Set<number>();
  const transports = { taxi: 0, bus: 0, metro: 0 };
  let blackTickets = 0;

  for (const entry of moves) {
    stations.add(entry.from);
    stations.add(entry.to);
    transports[entry.transport] += 1;

    if (entry.payment === "black") {
      blackTickets += 1;
    }
  }

  return {
    moves: moves.length,
    distinctStations: stations.size,
    transports,
    blackTickets,
  };
}

// Stations où Mister X s'est montré aux détectives (position après son coup
// aux tours de révélation), dans l'ordre.
export function getRevealedStations(
  log: MoveLogEntry[],
  revealTurns: number[],
): { turn: number; station: number }[] {
  return log
    .filter((entry) => entry.role === "mister-x" && revealTurns.includes(entry.turn))
    .map((entry) => ({ turn: entry.turn, station: entry.to }));
}

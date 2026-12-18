import type { MoveLogEntry } from "./types/recap";

// Le journal complet des coups est sauvegardé à part de la partie (voir
// persistence.ts) : il ne sert qu'au récapitulatif de fin de partie, et
// une partie reprise doit pouvoir le retrouver.
const MOVE_LOG_KEY = "shadow-hunt-movelog-v1";

const TRANSPORTS = ["taxi", "bus", "metro"];
const ROLES = ["detective", "mister-x"];

function isInteger(value: unknown): value is number {
  return typeof value === "number" && Number.isInteger(value);
}

function isMoveLogEntry(value: unknown): value is MoveLogEntry {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  const entry = value as Record<string, unknown>;

  return (
    isInteger(entry.turn) &&
    typeof entry.playerId === "string" &&
    typeof entry.role === "string" &&
    ROLES.includes(entry.role) &&
    isInteger(entry.from) &&
    isInteger(entry.to) &&
    typeof entry.transport === "string" &&
    TRANSPORTS.includes(entry.transport) &&
    typeof entry.payment === "string" &&
    (TRANSPORTS.includes(entry.payment) || entry.payment === "black")
  );
}

export function loadMoveLog(): MoveLogEntry[] {
  try {
    const raw = localStorage.getItem(MOVE_LOG_KEY);

    if (!raw) {
      return [];
    }

    const parsed: unknown = JSON.parse(raw);

    // Contenu abîmé ou d'un ancien format : mieux vaut un journal vide
    // qu'un récapitulatif faux.
    if (!Array.isArray(parsed) || !parsed.every(isMoveLogEntry)) {
      return [];
    }

    return parsed;
  } catch {
    return [];
  }
}

export function saveMoveLog(log: MoveLogEntry[]): void {
  try {
    localStorage.setItem(MOVE_LOG_KEY, JSON.stringify(log));
  } catch {
    // Pas de stockage disponible : le récapitulatif ne survivra pas à un
    // rechargement de page, c'est tout.
  }
}

export function clearMoveLog(): void {
  try {
    localStorage.removeItem(MOVE_LOG_KEY);
  } catch {
    // Rien à nettoyer.
  }
}

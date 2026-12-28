import type { Difficulty } from "./types/flow";
import type { PlayerRole } from "./types/player";
import type { Winner } from "./types/recap";

// Statistiques du joueur, conservées dans le navigateur d'une partie à
// l'autre. Indépendantes de la sauvegarde de partie : elles survivent à
// "Nouvelle partie" et à l'abandon d'une partie.
const STATS_KEY = "shadow-hunt-stats-v1";

export interface WinRecord {
  games: number;
  wins: number;
}

export interface GameStats {
  total: WinRecord;
  byRole: Record<PlayerRole, WinRecord>;
  byMap: Record<string, WinRecord>;
  byDifficulty: Record<Difficulty, WinRecord>;
  // Victoires d'affilée en cours, et meilleure série jamais atteinte.
  currentStreak: number;
  bestStreak: number;
}

export interface GameResult {
  mapId: string;
  userRole: PlayerRole;
  difficulty: Difficulty;
  winner: Winner;
}

const emptyRecord = (): WinRecord => ({ games: 0, wins: 0 });

export function createEmptyStats(): GameStats {
  return {
    total: emptyRecord(),
    byRole: { detective: emptyRecord(), "mister-x": emptyRecord() },
    byMap: {},
    byDifficulty: { easy: emptyRecord(), normal: emptyRecord(), hard: emptyRecord() },
    currentStreak: 0,
    bestStreak: 0,
  };
}

// Le joueur humain gagne quand le camp qu'il joue est celui du vainqueur.
export function didUserWin(result: GameResult): boolean {
  return (result.winner === "detectives") === (result.userRole === "detective");
}

// Part de victoires, de 0 à 1 (0 s'il n'y a encore aucune partie).
export function getWinRate(record: WinRecord): number {
  return record.games === 0 ? 0 : record.wins / record.games;
}

function addToRecord(record: WinRecord | undefined, won: boolean): WinRecord {
  const base = record ?? emptyRecord();

  return { games: base.games + 1, wins: base.wins + (won ? 1 : 0) };
}

// Renvoie de nouvelles statistiques, sans modifier celles passées en entrée.
export function addGameResult(stats: GameStats, result: GameResult): GameStats {
  const won = didUserWin(result);
  const currentStreak = won ? stats.currentStreak + 1 : 0;

  return {
    total: addToRecord(stats.total, won),
    byRole: {
      ...stats.byRole,
      [result.userRole]: addToRecord(stats.byRole[result.userRole], won),
    },
    byMap: {
      ...stats.byMap,
      [result.mapId]: addToRecord(stats.byMap[result.mapId], won),
    },
    byDifficulty: {
      ...stats.byDifficulty,
      [result.difficulty]: addToRecord(stats.byDifficulty[result.difficulty], won),
    },
    currentStreak,
    bestStreak: Math.max(stats.bestStreak, currentStreak),
  };
}

function isCount(value: unknown): value is number {
  return typeof value === "number" && Number.isInteger(value) && value >= 0;
}

function isWinRecord(value: unknown): value is WinRecord {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  const record = value as Record<string, unknown>;

  return isCount(record.games) && isCount(record.wins) && record.wins <= record.games;
}

function isGameStats(value: unknown): value is GameStats {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  const stats = value as Record<string, unknown>;
  const byRole = stats.byRole as Record<string, unknown> | undefined;
  const byDifficulty = stats.byDifficulty as Record<string, unknown> | undefined;
  const byMap = stats.byMap as Record<string, unknown> | undefined;

  return (
    isWinRecord(stats.total) &&
    byRole !== undefined &&
    isWinRecord(byRole.detective) &&
    isWinRecord(byRole["mister-x"]) &&
    byDifficulty !== undefined &&
    isWinRecord(byDifficulty.easy) &&
    isWinRecord(byDifficulty.normal) &&
    isWinRecord(byDifficulty.hard) &&
    typeof byMap === "object" &&
    byMap !== null &&
    Object.values(byMap).every(isWinRecord) &&
    isCount(stats.currentStreak) &&
    isCount(stats.bestStreak)
  );
}

export function loadStats(): GameStats {
  try {
    const raw = localStorage.getItem(STATS_KEY);

    if (!raw) {
      return createEmptyStats();
    }

    const parsed: unknown = JSON.parse(raw);

    return isGameStats(parsed) ? parsed : createEmptyStats();
  } catch {
    return createEmptyStats();
  }
}

export function saveStats(stats: GameStats): void {
  try {
    localStorage.setItem(STATS_KEY, JSON.stringify(stats));
  } catch {
    // Pas de stockage (navigation privée...) : les statistiques valent
    // pour la session en cours seulement.
  }
}

export function clearStats(): void {
  try {
    localStorage.removeItem(STATS_KEY);
  } catch {
    // Rien à effacer.
  }
}

import type { GameMap } from "../../game/types/map";
import type { Player, PlayerRole } from "../../game/types/player";
import type { MoveLogEntry, Winner } from "../../game/types/recap";
import type { GameStats } from "../../game/stats";
import { getLastTurn } from "../../game/recap";

import RecapMap from "./RecapMap";
import RecapStats from "./RecapStats";
import StatsSummary from "./StatsSummary";

import "./GameOver.css";

interface GameOverProps {
  map: GameMap;
  players: Player[];
  moveLog: MoveLogEntry[];
  winner: Winner;
  userRole: PlayerRole;
  revealTurns: number[];
  stats: GameStats;
  mapNames: Record<string, string>;
  onNewGame: () => void;
  onResetStats: () => void;
}

// Écran de fin de partie : qui a gagné, comment, le trajet complet de
// Mister X (avec rejeu), les chiffres de la partie et les statistiques
// cumulées du joueur.
function GameOver({
  map,
  players,
  moveLog,
  winner,
  userRole,
  revealTurns,
  stats,
  mapNames,
  onNewGame,
  onResetStats,
}: GameOverProps) {
  const userWon = (winner === "detectives") === (userRole === "detective");

  const misterX = players.find((player) => player.role === "mister-x");
  const captureStation = misterX
    ? map.stations.find((station) => station.id === misterX.position)
    : undefined;

  return (
    <div className="gameover">
      <header className="gameover__header">
        <p className={`gameover__verdict ${userWon ? "gameover__verdict--win" : "gameover__verdict--loss"}`}>
          {userWon ? "Victoire" : "Défaite"}
        </p>

        <h1>{winner === "detectives" ? "Mister X a été démasqué !" : "Mister X s'échappe !"}</h1>

        <p className="gameover__subtitle">
          {winner === "detectives"
            ? captureStation
              ? `Rattrapé à la station ${captureStation.name}, au tour ${getLastTurn(moveLog)}.`
              : "Rattrapé par les détectives."
            : "Les détectives n'ont pas réussi à le rattraper."}
        </p>
      </header>

      <div className="gameover__body">
        <section className="gameover__panel gameover__panel--map">
          <h2>Le trajet de Mister X</h2>

          {moveLog.length > 0 ? (
            <RecapMap map={map} players={players} log={moveLog} revealTurns={revealTurns} />
          ) : (
            <p className="gameover__empty">Le détail des coups n'est pas disponible pour cette partie.</p>
          )}
        </section>

        <div className="gameover__side">
          {moveLog.length > 0 && (
            <section className="gameover__panel">
              <h2>Bilan</h2>
              <RecapStats players={players} log={moveLog} revealTurns={revealTurns} />
            </section>
          )}

          <section className="gameover__panel">
            <StatsSummary stats={stats} mapNames={mapNames} onReset={onResetStats} />
          </section>
        </div>
      </div>

      <footer className="gameover__footer">
        <button type="button" className="gameover__new" onClick={onNewGame}>
          Nouvelle partie
        </button>
      </footer>
    </div>
  );
}

export default GameOver;

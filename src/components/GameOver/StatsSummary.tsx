import type { GameStats, WinRecord } from "../../game/stats";
import { getWinRate } from "../../game/stats";

import "./StatsSummary.css";

interface StatsSummaryProps {
  stats: GameStats;
  // Nom affiché de chaque carte, par identifiant.
  mapNames: Record<string, string>;
  onReset: () => void;
}

const percent = (record: WinRecord) => `${Math.round(getWinRate(record) * 100)} %`;

function RecordRow({ label, record }: { label: string; record: WinRecord }) {
  return (
    <tr>
      <th scope="row">{label}</th>
      <td>{record.games}</td>
      <td>{record.wins}</td>
      <td>{record.games === 0 ? "—" : percent(record)}</td>
    </tr>
  );
}

// Les résultats cumulés du joueur, d'une partie à l'autre.
function StatsSummary({ stats, mapNames, onReset }: StatsSummaryProps) {
  const mapIds = Object.keys(stats.byMap);

  return (
    <div className="stats-summary">
      <div className="stats-summary__header">
        <h3>Tes statistiques</h3>

        <button type="button" className="stats-summary__reset" onClick={onReset}>
          Effacer
        </button>
      </div>

      <dl className="stats-summary__totals">
        <div>
          <dt>Parties</dt>
          <dd>{stats.total.games}</dd>
        </div>

        <div>
          <dt>Victoires</dt>
          <dd>
            {stats.total.wins}
            {stats.total.games > 0 && <span> ({percent(stats.total)})</span>}
          </dd>
        </div>

        <div>
          <dt>Série en cours</dt>
          <dd>{stats.currentStreak}</dd>
        </div>

        <div>
          <dt>Meilleure série</dt>
          <dd>{stats.bestStreak}</dd>
        </div>
      </dl>

      <table className="stats-summary__table">
        <thead>
          <tr>
            <th scope="col" />
            <th scope="col">Parties</th>
            <th scope="col">Victoires</th>
            <th scope="col">Taux</th>
          </tr>
        </thead>

        <tbody>
          <RecordRow label="En détective" record={stats.byRole.detective} />
          <RecordRow label="En Mister X" record={stats.byRole["mister-x"]} />

          {mapIds.map((mapId) => (
            <RecordRow key={mapId} label={mapNames[mapId] ?? mapId} record={stats.byMap[mapId]} />
          ))}

          <RecordRow label="Facile" record={stats.byDifficulty.easy} />
          <RecordRow label="Normal" record={stats.byDifficulty.normal} />
          <RecordRow label="Difficile" record={stats.byDifficulty.hard} />
        </tbody>
      </table>
    </div>
  );
}

export default StatsSummary;

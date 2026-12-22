import type { Player } from "../../game/types/player";
import type { MoveLogEntry, TicketCounts } from "../../game/types/recap";
import { countTicketsSpent, getLastTurn, summarizeMisterX } from "../../game/recap";
import { getTransportSymbol } from "../../game/ui/transportSymbols";

import "./RecapStats.css";

interface RecapStatsProps {
  players: Player[];
  log: MoveLogEntry[];
  revealTurns: number[];
}

function TicketRow({ label, counts }: { label: string; counts: TicketCounts }) {
  return (
    <tr>
      <th scope="row">{label}</th>
      <td>{counts.taxi}</td>
      <td>{counts.bus}</td>
      <td>{counts.metro}</td>
      <td>{counts.black}</td>
    </tr>
  );
}

// Chiffres de la partie : durée, tickets dépensés par camp, et ce que
// Mister X a vraiment fait (ticket noir compris, tout est révélé).
function RecapStats({ players, log, revealTurns }: RecapStatsProps) {
  const lastTurn = getLastTurn(log);
  const misterX = summarizeMisterX(log);

  const detectiveNames = players
    .filter((player) => player.role === "detective")
    .map((player) => player.name)
    .join(", ");

  const revealsHappened = revealTurns.filter((turn) => turn <= lastTurn).length;

  return (
    <div className="recap-stats">
      <section>
        <h3>La partie</h3>

        <dl className="recap-stats__facts">
          <div>
            <dt>Durée</dt>
            <dd>{lastTurn} tours</dd>
          </div>

          <div>
            <dt>Coups de Mister X</dt>
            <dd>{misterX.moves}</dd>
          </div>

          <div>
            <dt>Stations parcourues</dt>
            <dd>{misterX.distinctStations}</dd>
          </div>

          <div>
            <dt>Révélations</dt>
            <dd>{revealsHappened}</dd>
          </div>
        </dl>
      </section>

      <section>
        <h3>Tickets dépensés</h3>

        <table className="recap-stats__tickets">
          <thead>
            <tr>
              <th scope="col" />
              <th scope="col" title="Taxi">
                {getTransportSymbol("taxi")}
              </th>
              <th scope="col" title="Bus">
                {getTransportSymbol("bus")}
              </th>
              <th scope="col" title="Métro">
                {getTransportSymbol("metro")}
              </th>
              <th scope="col" title="Ticket noir">
                ❓
              </th>
            </tr>
          </thead>

          <tbody>
            <TicketRow label="Mister X" counts={countTicketsSpent(log, "mister-x")} />
            <TicketRow label="Détectives" counts={countTicketsSpent(log, "detective")} />
          </tbody>
        </table>

        {detectiveNames && <p className="recap-stats__note">Détectives : {detectiveNames}.</p>}
      </section>

      <section>
        <h3>Ce que cachaient les tickets noirs</h3>

        {misterX.blackTickets === 0 ? (
          <p className="recap-stats__note">Mister X n'a utilisé aucun ticket noir.</p>
        ) : (
          <p className="recap-stats__note">
            {misterX.blackTickets} ticket{misterX.blackTickets > 1 ? "s" : ""} noir
            {misterX.blackTickets > 1 ? "s" : ""} : les transports réels de Mister X, tous tickets
            confondus, étaient {misterX.transports.taxi} taxi
            {misterX.transports.taxi > 1 ? "s" : ""}, {misterX.transports.bus} bus et{" "}
            {misterX.transports.metro} métro{misterX.transports.metro > 1 ? "s" : ""}.
          </p>
        )}
      </section>
    </div>
  );
}

export default RecapStats;

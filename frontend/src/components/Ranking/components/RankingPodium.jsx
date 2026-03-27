import React from "react";

function getNextAvailablePosition(machine) {
  const rankings = Array.isArray(machine.rankings) ? machine.rankings : [];
  const available = rankings.find((r) => !r.username);
  return available ? available.position : null;
}

export function RankingPodium({ machine, index, onOpenModal }) {
  const rankings = Array.isArray(machine.rankings)
    ? machine.rankings
        .slice()
        .sort((a, b) => (a.position || 0) - (b.position || 0))
    : [];
  const nextPosition = getNextAvailablePosition(machine);

  return (
    <div className="ranking-podium">
      <h4 className="ranking-title">🏆 Ranking</h4>
      <div className="ranking-positions">
        {rankings.length ? (
          rankings.map((r, ridx) => {
            const key = `${machine.id ?? "m"}-pos-${r.position ?? ridx}`;
            const pos = r.position ?? ridx + 1;
            return (
              <div
                key={key}
                className={`ranking-position ${r.username ? "occupied" : "available"}`}
              >
                <div className="position-number">#{pos}</div>
                <div className="position-user">
                  {r.username ? `@${r.username}` : "¡Disponible!"}
                </div>
                {r.solvedAt && (
                  <div className="position-date">
                    {new Date(r.solvedAt).toLocaleDateString()}
                  </div>
                )}
              </div>
            );
          })
        ) : (
          <div className="ranking-full">No hay datos del ranking</div>
        )}
      </div>

      {nextPosition ? (
        <button
          type="button"
          className="submit-flag-btn"
          onClick={(e) => {
            e.stopPropagation();
            console.log("submit-button clicked", {
              id: machine.id,
              idx: index,
              nextPosition,
            });
            onOpenModal(index);
          }}
          aria-disabled={machine.id ? "false" : "true"}
          title={
            machine.id
              ? `Ocupar puesto #${nextPosition}`
              : "Ocupar puesto (sin id)"
          }
        >
          🏅 Ocupar puesto #{nextPosition}
        </button>
      ) : (
        <div className="ranking-full">🏁 Todos los puestos ocupados</div>
      )}
    </div>
  );
}

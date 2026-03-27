import React from "react";

export function VulnMachineCard({ machine, index, onOpenModal }) {
  const safeMachine = {
    ...machine,
    id: machine.machine_id ?? machine.id ?? `machine-${index}`,
    difficulty: machine.difficulty ?? "Unknown",
    name: machine.name ?? "Máquina",
    description: machine.description ?? "",
    link: machine.link,
    tags: machine.tags,
    image: machine.image,
    size: machine.size,
    author: machine.author,
  };
  // Función para abrir el enlace específico de cada máquina
  const handleVisitLink = (link) => {
    window.open(link, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="vuln-machine-card">
      <div className="vuln-machine-image-container">
        <img
          src={safeMachine.image}
          alt={safeMachine.name}
          className="vuln-machine-img"
        />
      </div>

      <div className="vuln-machine-content">
        <h3 className="vuln-machine-name">{safeMachine.name}</h3>
        <span
          className={`vuln-machine-difficulty vuln-difficulty-${String(
            safeMachine.difficulty,
          ).toLowerCase()}`}
        >
          {safeMachine.difficulty}
        </span>

        <div className="vuln-machine-meta">
          <div className="vuln-meta-item">
            <span className="vuln-meta-icon">💾</span>
            <span className="vuln-meta-text">{safeMachine.size}</span>
          </div>
          <div className="vuln-meta-item">
            <span className="vuln-meta-icon">👤</span>
            <span className="vuln-meta-text">@{safeMachine.author}</span>
          </div>
        </div>

        {safeMachine.description && (
          <p className="vuln-machine-description">{safeMachine.description}</p>
        )}

        <div className="vuln-machine-tags">
          {safeMachine.tags.map((tag, index) => (
            <span key={index} className="vuln-machine-tag">
              {tag}
            </span>
          ))}
        </div>
        <button
          className="vuln-visit-button"
          onClick={() => handleVisitLink(safeMachine.link)}
          title={`Visitar ${safeMachine.name} en mirasoyroot.com`}
        >
          <span className="vuln-button-icon">⬇️​</span>
          <span className="vuln-button-text">Descarga</span>
        </button>
      </div>
    </div>
  );
}

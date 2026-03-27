import React, { useEffect } from "react";
import "./Ranking.css";
import { useFetchMachines } from "./hooks/useFetchMachines";
import { useModal } from "./hooks/useModal";
import { useSubmitFlag } from "./hooks/useSubmitFlag";
import { RankingPodium } from "./components/RankingPodium";
import { FlagModal } from "./components/FlagModal";
import { MachineCard } from "./components/MachineCard";

// Configuración del backend
const API_BASE_URL = 'http://localhost:5000/api';

const Ranking = () => {
  const { machines, loading, error, fetchMachines } = useFetchMachines();
  const { activeModal, openModal, closeModal, setActiveModal } =
    useModal(machines);
  const {
    formData,
    message,
    submitting,
    handleInputChange,
    handleSubmitFlag,
    resetForm,
  } = useSubmitFlag(activeModal, machines, fetchMachines, () => {
    setActiveModal(null);
    resetForm();
  });

  // Debug: log activeModal changes
  useEffect(() => {
    // console.log("activeModal changed:", activeModal);
  }, [activeModal]);

  // Show global error if exists
  useEffect(() => {
    if (error) {
      console.error("[Ranking]", error);
    }
  }, [error]);

  if (loading) {
    return (
      <div className="vulnmachines-page">
        <div className="vulnmachines-hero">
          <h1 className="vulnmachines-title">
            CTF <span className="vulnmachines-red-text">RANKING</span>
          </h1>
          <p className="vulnmachines-subtitle">
            Cargando ranking...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="vulnmachines-page">
      <section className="vulnmachines-hero">
        <div className="vulnmachines-hero-content">
          <h1 className="vulnmachines-title">
            CTF <span className="vulnmachines-red-text">RANKING</span>
          </h1>
          <p className="vulnmachines-subtitle">
            Compite por los primeros puestos en cada máquina vulnerable.
            Resuelve el reto, encuentra la flag y ocupa tu lugar en el podio.
          </p>
        </div>
      </section>

      <section className="vulnmachines-instructions-section">
        <h2 className="vulnmachines-instructions-title">¿Cómo participar?</h2>
        <div className="vulnmachines-instructions-steps">
          <div className="vulnmachines-step-card">
            <div className="vulnmachines-step-number">1</div>
            <h3 className="vulnmachines-step-title">Descarga la máquina</h3>
            <p className="vulnmachines-step-description">
              Ve a VulnMachines y descarga la máquina que quieres resolver
            </p>
          </div>
          <div className="vulnmachines-step-card">
            <div className="vulnmachines-step-number">2</div>
            <h3 className="vulnmachines-step-title">Encuentra la flag</h3>
            <p className="vulnmachines-step-description">
              Explota las vulnerabilidades y encuentra la flag (formato: HTB
              {"{"}...{"}"})
            </p>
          </div>
          <div className="vulnmachines-step-card">
            <div className="vulnmachines-step-number">3</div>
            <h3 className="vulnmachines-step-title">Ocupa tu puesto</h3>
            <p className="vulnmachines-step-description">
              Ingresa tu @usuario y la flag para ocupar el primer puesto
              disponible
            </p>
          </div>
          <div className="vulnmachines-step-card">
            <div className="vulnmachines-step-number">4</div>
            <h3 className="vulnmachines-step-title">Compite</h3>
            <p className="vulnmachines-step-description">
              Los primeros 3 puestos de cada máquina serán inmortalizados
            </p>
          </div>
        </div>
      </section>

      <section className="vulnmachines-grid">
        <div className="vulnmachines-container">
          {loading ? (
            <div className="loading">Cargando máquinas...</div>
          ) : (
            machines.map((m, i) => (
              <MachineCard
                key={`${m.machine_id ?? m.id ?? i}-${i}`}
                machine={m}
                index={i}
                onOpenModal={openModal}
              />
            ))
          )}
        </div>
      </section>

      <section className="vulnmachines-info-section">
        <div className="vulnmachines-info-card">
          <div className="vulnmachines-info-icon">🏆</div>
          <h3 className="vulnmachines-info-title">Reglas del Ranking</h3>
          <p className="vulnmachines-info-text">
            • Solo las 3 primeras personas en resolver cada máquina aparecerán
            en el ranking
            <br />• Las flags son únicas para cada máquina (formato HTB{"{"}...
            {"}"})<br />• Un mismo usuario puede aparecer en múltiples máquinas
            <br />• No se permite compartir flags públicamente
            <br />• ¡El honor y la gloria son tu recompensa!
          </p>
        </div>
      </section>

      {activeModal && (
        <FlagModal
          activeModal={activeModal}
          machine={getMachineFromModal(activeModal, machines)}
          formData={formData}
          message={message}
          submitting={submitting}
          onClose={() => {
            setActiveModal(null);
            resetForm();
          }}
          onInputChange={handleInputChange}
          onSubmit={handleSubmitFlag}
        />
      )}
    </div>
  );
};

// Helper function to find machine from activeModal
function getMachineFromModal(activeModal, machines) {
  if (typeof activeModal.idx === "number") {
    return machines[activeModal.idx];
  }
  return machines.find(
    (m) =>
      m.machine_id === activeModal.machineId || m.id === activeModal.machineId,
  );
}

export default Ranking;

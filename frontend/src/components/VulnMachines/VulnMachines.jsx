// frontend/src/components/VulnMachines/VulnMachines.jsx
// import React from "react";
import React, { useState } from "react";
import "./VulnMachines.css";
import { useFetchMachines } from "../Ranking/hooks/useFetchMachines";
import { VulnMachineCard } from "./components/VulnMachineCard";
import { useModal } from "../Ranking/hooks/useModal";
import { useSubmitFlag } from "../Ranking/hooks/useSubmitFlag";

const VulnMachines = () => {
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

  // Estado para el filtro de dificultad
  const [selectedDifficulty, setSelectedDifficulty] = useState("Todas");

  // // Obtener todas las dificultades únicas
  const difficulties = [
    "Todas",
    ...new Set(machines.map((machine) => machine.difficulty)),
  ];

  // Filtrar máquinas según la dificultad seleccionada
  const filteredMachines =
    selectedDifficulty === "Todas"
      ? machines
      : machines.filter((machine) => machine.difficulty === selectedDifficulty);

  // Función para abrir el enlace específico de cada máquina
  const handleVisitLink = (link) => {
    window.open(link, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="vulnmachines-page">
      {/* Hero Section */}
      <section className="vulnmachines-hero">
        <div className="vulnmachines-hero-content">
          <h1 className="vulnmachines-title">
            VULN<span className="vulnmachines-red-text">MACHINES</span>
          </h1>
          <p className="vulnmachines-subtitle">
            Laboratorio práctico con máquinas Docker vulnerables. Descarga,
            despliega y practica con 9 máquinas de diferentes niveles de
            dificultad.
          </p>
        </div>
      </section>

      {/* Instructions Section */}
      <section className="vulnmachines-instructions-section">
        <h2 className="vulnmachines-instructions-title">
          ¿Cómo usar las máquinas?
        </h2>
        <div className="vulnmachines-instructions-steps">
          <div className="vulnmachines-step-card">
            <div className="vulnmachines-step-number">1</div>
            <h3 className="vulnmachines-step-title">Descarga</h3>
            <p className="vulnmachines-step-description">
              Descarga la maquina en mega
            </p>
          </div>
          <div className="vulnmachines-step-card">
            <div className="vulnmachines-step-number">2</div>
            <h3 className="vulnmachines-step-title">Descomprime</h3>
            <p className="vulnmachines-step-description">
              sudo unzip archivo.zip
            </p>
          </div>
          <div className="vulnmachines-step-card">
            <div className="vulnmachines-step-number">3</div>
            <h3 className="vulnmachines-step-title">Despliega</h3>
            <p className="vulnmachines-step-description">
              <code>sudo bash starbox.sh maquina.tar</code>
            </p>
          </div>
          <div className="vulnmachines-step-card">
            <div className="vulnmachines-step-number">4</div>
            <h3 className="vulnmachines-step-title">Explota</h3>
            <p className="vulnmachines-step-description">
              <code>Disfruta la maquina</code>
            </p>
          </div>
        </div>
      </section>

      {/* Filtro Minimalista */}

      <section className="vulnmachines-filter-section">
        <div className="vulnmachines-filter-container">
          <div className="vulnmachines-filter-buttons">
            {difficulties.map((difficulty) => (
              <button
                key={difficulty}
                className={`vulnmachines-filter-button ${
                  selectedDifficulty === difficulty
                    ? "vulnmachines-filter-button-active"
                    : ""
                } vulnmachines-filter-${difficulty.toLowerCase()}`}
                onClick={() => setSelectedDifficulty(difficulty)}
              >
                {difficulty}
              </button>
            ))}
          </div>
          <div className="vulnmachines-filter-count">
            <span className="vulnmachines-filter-count-number">
              {filteredMachines.length}
            </span>
            <span className="vulnmachines-filter-count-text">máquinas</span>
          </div>
        </div>
      </section>

      {/* Máquinas Section - 3 POR FILA */}
      <section className="vulnmachines-grid">
        <div className="vulnmachines-container">
          {loading ? (
            <div className="loading">Cargando máquinas...</div>
          ) : (
            filteredMachines.map((m, i) => (
              <VulnMachineCard
                key={`${m.machine_id ?? m.id ?? i}-${i}`}
                machine={m}
                index={i}
                onOpenModal={openModal}
              />
            ))
          )}
        </div>
      </section>

      {/* Info Section */}
      <section className="vulnmachines-info-section">
        <div className="vulnmachines-info-card">
          <div className="vulnmachines-info-icon">📁</div>
          <h3 className="vulnmachines-info-title">Recursos Incluidos</h3>
          <p className="vulnmachines-info-text">
            Cada máquina incluye: Archivo .zip con docker-compose.yml listo para
            usar, documentación detallada y guía de explotación paso a paso.
          </p>
        </div>
      </section>
    </div>
  );
};

export default VulnMachines;

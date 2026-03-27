// frontend/src/components/Challenges/Challenges.jsx
import React from 'react';
import './Challenges.css';

const Challenges = () => {
  // Solo tenemos un challenge: PATAS
  const challenge = {
    id: 1,
    name: 'PATAS',
    difficulty: 'Intermedio',
    description: 'Reto de esteganografía, encuentra la flag oculta',
    image: '/patas.png',
    size: '82 KB',
    tags: ['Esteganografía'],
    author: 'mirasoyroot',
    link: 'https://mega.nz/file/3FJxyZDa#H888qA-cPWxVhFJO0b9NHjAr4V6-KlowHNwrmX9mOuE'
  };

  // Función para abrir el enlace del challenge
  const handleVisitLink = (link) => {
    window.open(link, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="challenges-page">
      {/* Hero Section - IGUAL que VulnMachines */}
      <section className="challenges-hero">
        <div className="challenges-hero-content">
          <h1 className="challenges-title">
            CHALL<span className="challenges-red-text">ENGES</span>
          </h1>
          <p className="challenges-subtitle">
            Retos especializados de esteganografía, criptografía y análisis forense. 
            Pon a prueba tus habilidades de resolución de problemas.
          </p>
        </div>
      </section>

      {/* Instructions Section - IGUAL pero con pasos específicos */}
      <section className="challenges-instructions-section">
        <h2 className="challenges-instructions-title">¿Cómo resolver los retos?</h2>
        <div className="challenges-instructions-steps">
          <div className="challenges-step-card">
            <div className="challenges-step-number">1</div>
            <h3 className="challenges-step-title">Descarga</h3>
            <p className="challenges-step-description">Obtén el archivo del reto</p>
          </div>
          <div className="challenges-step-card">
            <div className="challenges-step-number">2</div>
            <h3 className="challenges-step-title">Analiza</h3>
            <p className="challenges-step-description">Examina con herramientas forenses</p>
          </div>
          <div className="challenges-step-card">
            <div className="challenges-step-number">3</div>
            <h3 className="challenges-step-title">Extrae</h3>
            <p className="challenges-step-description">Encuentra información oculta</p>
          </div>
          <div className="challenges-step-card">
            <div className="challenges-step-number">4</div>
            <h3 className="challenges-step-title">Resuelve</h3>
            <p className="challenges-step-description">Descifra los mensajes</p>
          </div>
        </div>
      </section>

      {/* Challenge Section - SOLO UNA TARJETA, igual diseño */}
      <section className="challenges-grid">
        <div className="challenges-container">
          <div className="challenges-machine-card">
            {/* Imagen - Cuadrado rojo IGUAL que VulnMachines */}
            <div className="challenges-machine-image-container">
              <img 
                src={challenge.image} 
                alt={challenge.name}
                className="challenges-machine-img"
              />
            </div>

            {/* Contenido - Estructura IDÉNTICA a VulnMachines */}
            <div className="challenges-machine-content">
              <h3 className="challenges-machine-name">{challenge.name}</h3>
              
              <span className="challenges-machine-difficulty">
                {challenge.difficulty}
              </span>
              
              <p className="challenges-machine-description">{challenge.description}</p>
              
              <div className="challenges-machine-meta">
                <div className="challenges-meta-item">
                  <span className="challenges-meta-icon">💾</span>
                  <span className="challenges-meta-text">{challenge.size}</span>
                </div>
                <div className="challenges-meta-item">
                  <span className="challenges-meta-icon">👤</span>
                  <span className="challenges-meta-text">@{challenge.author}</span>
                </div>
              </div>
              
              <div className="challenges-machine-tags">
                {challenge.tags.map((tag, index) => (
                  <span key={index} className="challenges-machine-tag">{tag}</span>
                ))}
              </div>
              
              <button 
                className="challenges-visit-button"
                onClick={() => handleVisitLink(challenge.link)}
                title={`Visitar ${challenge.name} en mirasoyroot.com`}
              >
                <span className="challenges-button-icon">🌐</span>
                <span className="challenges-button-text">Visitar Reto</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Info Section - SIMPLIFICADA */}
      <section className="challenges-info-section">
        <div className="challenges-info-card">
          <div className="challenges-info-icon">🧩</div>
          <h3 className="challenges-info-title">Retos Variados</h3>
          <p className="challenges-info-text">
            En esta sección encontrarás retos de diferentes tipos: esteganografía, criptografía, 
            análisis forense y resolución de cifrados. Cada reto es independiente y está diseñado 
            para desarrollar habilidades específicas.
          </p>
        </div>
      </section>
    </div>
  );
};

export default Challenges;
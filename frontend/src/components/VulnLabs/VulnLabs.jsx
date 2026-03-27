// frontend/src/components/VulnLabs/VulnLabs.jsx
import React from 'react';
import './VulnLabs.css';

const VulnLabs = () => {
  const cards = [
    {
      id: 1,
      title: 'Vuln Machines',
      description: 'Máquinas vulnerables reales para practicar',
      icon: '🖥️',
      path: '/vuln-machines',
      color: '#cc0000'
    },
    {
      id: 2,
      title: 'Challenges',
      description: 'Retos CTF de diferentes categorías',
      icon: '🎯',
      path: '/challenges',
      color: '#cc0000'
    },
    {
      id: 3,
      title: 'Ranking',
      description: 'Clasificación de hackers por puntos',
      icon: '🏆',
      path: '/ranking',
      color: '#cc0000'
    },
    {
      id: 4,
      title: 'Writeups',
      description: 'Soluciones detalladas de retos',
      icon: '📝',
      path: '/writeups',
      color: '#cc0000'
    }
  ];

  return (
    <div className="vulnlabs-page">
      {/* Hero Section */}
      <section className="vulnlabs-hero">
        <div className="vulnlabs-hero-content">
          <h1 className="vulnlabs-title">
            Vuln<span className="red-text">Labs</span>
          </h1>
          <p className="vulnlabs-subtitle">
            Laboratorio práctico de ciberseguridad
          </p>
        </div>
      </section>

      {/* Cards Grid */}
      <section className="vulnlabs-cards">
        <div className="cards-container">
          {cards.map(card => (
            <a 
              key={card.id} 
              href={card.path}
              className="vulnlabs-card"
              style={{ '--card-color': card.color }}
            >
              <div className="card-icon" style={{ color: card.color }}>
                {card.icon}
              </div>
              <h3 className="card-title">{card.title}</h3>
              <p className="card-description">{card.description}</p>
            </a>
          ))}
        </div>
      </section>

      {/* Info Section */}
      <section className="vulnlabs-info">
        <div className="info-container">
          <h2>¿Qué es VulnLabs?</h2>
          <p>
            VulnLabs es nuestro laboratorio práctico donde podrás aplicar tus conocimientos
            en entornos controlados y realistas. Desde máquinas vulnerables hasta retos CTF,
            todo diseñado para aprender haciendo.
          </p>
        </div>
      </section>
    </div>
  );
};

export default VulnLabs;
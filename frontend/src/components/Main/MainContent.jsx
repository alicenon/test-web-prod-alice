// frontend/src/components/Main/MainContent.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import './MainContent.css';

const MainContent = () => { 
  const navigate = useNavigate();
  
  const features = [
    { title: "Hackademy", description: "Para aprender lo bascio de ciberseguirdad, XSS, SQL..." },
    { title: "Vuln Machines", description: "Para practicar con entornos simulados (aplica lo aprendido en hackademy)" },
    { title: "Challenges", description: "Para aprender otros puntos de la ciber" },
    { title: "HackShop", description: "Productos para que te hagas el chulo basicamente" }
  ];

  // Palabras de hacking para el efecto de lluvia
  const hackerWords = [
    "root", "hacker", "exploit", "payload", "shell", "reverse", 
    "bypass", "inject", "crack", "brute", "scan", "sniff",
    "miraisoyroot", "privilege", "escalation", "vulnerability",
    "penetration", "malware", "backdoor", "keylogger"
  ];

  const codeWords = [
    "0x1337", "0xdeadbeef", "sudo su", "chmod 777", 
    "rm -rf", "cat /etc/passwd", "grep -r", "netstat -an",
    "nmap -sS", "sqlmap --dbs", "python3 exploit.py", "bash -i"
  ];

  // Función para abrir Discord en nueva pestaña
  const openDiscord = () => {
    window.open('https://discord.gg/JNWPs6yH', '_blank', 'noopener,noreferrer');
  };

  return (
    <main className="main-content">
      {/* Hero Section */}
      <section className="hero-section">
        {/* Efecto de palabras de hacking cayendo */}
        <div className="hacker-words-rain">
          {hackerWords.map((word, index) => (
            <span key={`hacker-word-${index}`} className="hacker-word">
              {word}
            </span>
          ))}
        </div>
        
        {/* Efecto de comandos de hacking cayendo */}
        <div className="hacker-code-rain">
          {codeWords.map((code, index) => (
            <span key={`hacker-code-${index}`} className="hacker-code">
              {code}
            </span>
          ))}
        </div>

        <div className="hero-container">
          <div className="hero-content">
            <h1 className="hero-title">
              <span className="hero-title-line">Learn</span>
              <span className="hero-title-line">
                <span className="red-glow">Cybersecurity</span>
              </span>
              <span className="hero-title-line">By Doing</span>
            </h1>
            <p className="hero-subtitle">
              Plataforma práctica con retos CTF, cursos y laboratorios reales. 
              Conviértete en root.
            </p>
            <div className="hero-cta">
              <button 
                className="cta-primary" 
                onClick={() => navigate('/vulnlabs/machines')}
              >
                Comenzar
              </button>
              <button 
                className="cta-secondary" 
                onClick={() => navigate('/courses')}
              >
                Ver Cursos →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="stats-section">
        <div className="stats-container">
          <div className="stat">
            <div className="stat-number">3000+</div>
            <div className="stat-label">Personas Semanales</div>
          </div>
          <div className="stat">
            <div className="stat-number">10+</div>
            <div className="stat-label">Retos</div>
          </div>
          <div className="stat">
            <div className="stat-number">10+</div>
            <div className="stat-label">Tutoriales</div>
          </div>
          <div className="stat">
            <div className="stat-number">2+</div>
            <div className="stat-label">Cursos</div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="features-section">
        <div className="section-header">
          <h2 className="section-title">¿Qué ofrecemos?</h2>
          <p className="section-subtitle">Todo lo necesario para aprender ciberseguridad de forma práctica</p>
        </div>
        
        <div className="features-grid">
          {features.map((feature, index) => (
            <div key={index} className="feature-card">
              <div className="feature-number">0{index + 1}</div>
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-description">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section - Discord */}
      <section className="final-cta-section">
        <div className="final-cta-content">
          <h2 className="final-cta-title">¿Necesitas ayuda?</h2>
          <p className="final-cta-text">
            Únete a nuestra comunidad de Discord para resolver dudas, compartir conocimientos 
            y conectar con otros hackers.
          </p>
          <button 
            className="final-cta-button" 
            onClick={openDiscord}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
              <path d="M20.317 4.37a19.791 19.791 0 00-4.885-1.515a.074.074 0 00-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 00-5.487 0a12.64 12.64 0 00-.617-1.25a.077.077 0 00-.079-.037A19.736 19.736 0 003.677 4.37a.07.07 0 00-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 00.031.057a19.9 19.9 0 005.993 3.03a.078.078 0 00.084-.028a14.09 14.09 0 001.226-1.994a.076.076 0 00-.041-.106a13.107 13.107 0 01-1.872-.892a.077.077 0 01-.008-.128a10.2 10.2 0 00.372-.292a.074.074 0 01.077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 01.078.01c.12.098.246.198.373.292a.077.077 0 01-.006.127a12.299 12.299 0 01-1.873.892a.077.077 0 00-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 00.084.028a19.839 19.839 0 006.002-3.03a.077.077 0 00.032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 00-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419c0-1.333.956-2.419 2.157-2.419c1.21 0 2.176 1.096 2.157 2.42c0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419c0-1.333.955-2.419 2.157-2.419c1.21 0 2.176 1.096 2.157 2.42c0 1.333-.946 2.418-2.157 2.418z"/>
            </svg>
            Unirse al Discord
          </button>
          <p className="final-cta-discord-text">
            Conecta con la comunidad, participa en eventos y obtén soporte directo.
          </p>
        </div>
      </section>
    </main>
  );
};

export default MainContent;
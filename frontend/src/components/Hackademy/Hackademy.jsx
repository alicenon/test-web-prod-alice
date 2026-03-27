import React, { useState } from 'react';
import './Hackademy.css';

const Hackademy = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Todos');

  const categories = ['Todos', 'Web', 'Herramientas', 'Explotación', 'Crypto', 'Redes', 'Forensics', 'Mobile'];

  // TUTORIALES CON ENLACES REALES A LAS PÁGINAS
  const tutorials = [
    {
      id: 1,
      title: 'SQL Injection Básico',
      description: 'Aprende a explotar vulnerabilidades SQL paso a paso',
      category: 'Web',
      link: '/hackademy/sql',
      icon: '💾',
      difficulty: 'Fácil'
    },
    {
      id: 2,
      title: 'XSS Cross Site Scripting',
      description: 'Dominando ataques XSS reflejados y almacenados',
      category: 'Web',
      link: '/hackademy/xss',
      icon: '🕸️',
      difficulty: 'Fácil'
    },
    {
      id: 3,
      title: 'Fuerza Bruta con Hydra',
      description: 'Ataques de fuerza bruta en servicios SSH, FTP y HTTP',
      category: 'Herramientas',
      link: '/hackademy/hydra',
      icon: '⚡',
      difficulty: 'Intermedio'
    },
    {
      id: 4,
      title: 'Buffer Overflow',
      description: 'Introducción a Buffer Overflow en aplicaciones C/C++',
      category: 'Explotación',
      link: '/hackademy/buffer-overflow',
      icon: '💥',
      difficulty: 'Avanzado'
    },
    {
      id: 5,
      title: 'NMAP Escaneo Avanzado',
      description: 'Técnicas avanzadas de escaneo y fingerprinting',
      category: 'Herramientas',
      link: '/hackademy/nmap',
      icon: '🔍',
      difficulty: 'Intermedio'
    },
    {
      id: 6,
      title: 'Criptografía RSA',
      description: 'Fundamentos de criptografía asimétrica y claves públicas',
      category: 'Crypto',
      link: '/hackademy/crypto-rsa',
      icon: '🔐',
      difficulty: 'Intermedio'
    },
    {
      id: 7,
      title: 'IDOR Vulnerabilities',
      description: 'Explotación de Insecure Direct Object Reference',
      category: 'Web',
      link: '/hackademy/idor',
      icon: '🎯',
      difficulty: 'Fácil'
    },
    {
      id: 8,
      title: 'Metasploit Framework',
      description: 'Primeros pasos con Metasploit para pentesting',
      category: 'Herramientas',
      link: '/hackademy/metasploit',
      icon: '🔧',
      difficulty: 'Intermedio'
    },
    {
      id: 9,
      title: 'Privilege Escalation',
      description: 'Técnicas básicas de escalada en Linux y Windows',
      category: 'Explotación',
      link: '/hackademy/privilege-escalation',
      icon: '📈',
      difficulty: 'Intermedio'
    },
    {
      id: 10,
      title: 'AES Encryption',
      description: 'Cifrado simétrico con AES en aplicaciones reales',
      category: 'Crypto',
      link: '/hackademy/aes-encryption',
      icon: '🔒',
      difficulty: 'Avanzado'
    },
    {
      id: 11,
      title: 'Burp Suite Masterclass',
      description: 'Dominando el proxy de web hacking para pruebas de penetración',
      category: 'Herramientas',
      link: '/hackademy/burp-suite',
      icon: '🎯',
      difficulty: 'Intermedio'
    },
    {
      id: 12,
      title: 'Wireshark para Pentesters',
      description: 'Análisis de tráfico de red y detección de vulnerabilidades',
      category: 'Redes',
      link: '/hackademy/wireshark',
      icon: '📡',
      difficulty: 'Intermedio'
    },
    {
      id: 13,
      title: 'OWASP Top 10 2024',
      description: 'Guía completa de las 10 vulnerabilidades web más críticas',
      category: 'Web',
      link: '/hackademy/owasp-top10',
      icon: '🏆',
      difficulty: 'Fácil'
    },
    {
      id: 14,
      title: 'Android APK Reverse Engineering',
      description: 'Descompilación y análisis de aplicaciones móviles Android',
      category: 'Mobile',
      link: '/hackademy/android-reverse',
      icon: '📱',
      difficulty: 'Avanzado'
    },
    {
      id: 15,
      title: 'Hash Cracking con John the Ripper',
      description: 'Técnicas para romper hashes MD5, SHA1, bcrypt y más',
      category: 'Crypto',
      link: '/hackademy/hash-cracking',
      icon: '🔨',
      difficulty: 'Intermedio'
    },
    {
      id: 16,
      title: 'DNS Spoofing y Cache Poisoning',
      description: 'Ataques a servidores DNS y envenenamiento de caché',
      category: 'Redes',
      link: '/hackademy/dns-spoofing',
      icon: '🎣',
      difficulty: 'Intermedio'
    },
    {
      id: 17,
      title: 'Forensics Básico con Autopsy',
      description: 'Análisis forense digital de discos y memorias',
      category: 'Forensics',
      link: '/hackademy/digital-forensics',
      icon: '🔎',
      difficulty: 'Fácil'
    },
    {
      id: 18,
      title: 'Explotación con PowerShell',
      description: 'Uso de PowerShell para post-explotación en Windows',
      category: 'Explotación',
      link: '/hackademy/powershell-exploitation',
      icon: '💻',
      difficulty: 'Intermedio'
    },
    {
      id: 19,
      title: 'WebSockets Security Testing',
      description: 'Vulnerabilidades en aplicaciones WebSocket real-time',
      category: 'Web',
      link: '/hackademy/websockets-security',
      icon: '⚡',
      difficulty: 'Avanzado'
    },
    {
      id: 20,
      title: 'CTF Strategies & Methodologies',
      description: 'Metodologías para resolver Capture The Flag eficientemente',
      category: 'Herramientas',
      link: '/hackademy/ctf-strategies',
      icon: '🚩',
      difficulty: 'Intermedio'
    },
    // ===== NUEVOS TUTORIALES AÑADIDOS (MANTENIENDO ORDEN) =====
    {
      id: 21,
      title: 'Active Directory Attacks',
      description: 'Enumeración y explotación en entornos corporativos (Kerberoasting, BloodHound, Pass-the-Hash)',
      category: 'Explotación',
      link: '/hackademy/active-directory',
      icon: '🏢',
      difficulty: 'Avanzado'
    },
    {
      id: 22,
      title: 'JWT Attacks & Token Manipulation',
      description: 'Manipulación de tokens, algorithm confusion, cracking de secretos y escalada de privilegios',
      category: 'Web',
      link: '/hackademy/jwt-attacks',
      icon: '🔑',
      difficulty: 'Intermedio'
    },
    {
      id: 23,
      title: 'SSRF – Server Side Request Forgery',
      description: 'Explotación para acceder a servicios internos, bypass de filtros y pivoting',
      category: 'Web',
      link: '/hackademy/ssrf',
      icon: '🌐',
      difficulty: 'Intermedio'
    },
    {
      id: 24,
      title: 'Subdomain Takeover',
      description: 'Secuestro de subdominios mal configurados (DNS dangling, S3/Azure abandonados)',
      category: 'Web',
      link: '/hackademy/subdomain-takeover',
      icon: '🔓',
      difficulty: 'Intermedio'
    }
  ];

  const filteredTutorials = tutorials.filter(tutorial => {
    const matchesCategory = selectedCategory === 'Todos' || tutorial.category === selectedCategory;
    const matchesSearch = tutorial.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         tutorial.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="hackademy-page">
      {/* Header */}
      <section className="hackademy-hero">
        <h1>Hackademy</h1>
        <p>Tutoriales prácticos de hacking y ciberseguridad paso a paso</p>
        <div className="hero-stats">
          <span>📚 {tutorials.length} Tutoriales</span>
          <span>🎯 Actualizado mensualmente</span>
          <span>🆓 100% Gratis</span>
          <span>🏷️ 8 Categorías</span>
        </div>
      </section>

      {/* Filtros */}
      <div className="hackademy-filters">
        <div className="search-container">
          <input
            type="text"
            placeholder="🔍 Buscar tutorial por nombre o descripción..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
          {searchTerm && (
            <button 
              className="clear-search"
              onClick={() => setSearchTerm('')}
            >
              ✕
            </button>
          )}
        </div>
        
        <div className="categories">
          {categories.map(cat => (
            <button
              key={cat}
              className={`category-btn ${selectedCategory === cat ? 'active' : ''}`}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat}
              {cat !== 'Todos' && (
                <span className="category-count">
                  ({tutorials.filter(t => t.category === cat).length})
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Grid de tutoriales */}
      <div className="tutorials-grid">
        {filteredTutorials.length > 0 ? (
          filteredTutorials.map(tutorial => (
            <a 
              key={tutorial.id} 
              href={tutorial.link}
              className="tutorial-card"
            >
              <div className="card-icon">{tutorial.icon}</div>
              <div className="card-content">
                <h3>{tutorial.title}</h3>
                <p>{tutorial.description}</p>
                <div className="card-footer">
                  <div className="card-tags">
                    <span className="category-badge">{tutorial.category}</span>
                    <span className={`difficulty-badge ${tutorial.difficulty.toLowerCase()}`}>
                      {tutorial.difficulty}
                    </span>
                  </div>
                  <div className="card-meta">
                    <span className="read-link">Leer más →</span>
                  </div>
                </div>
              </div>
            </a>
          ))
        ) : (
          <div className="no-results">
            <p>😕 No se encontraron tutoriales con esos filtros</p>
            <button 
              className="reset-filters"
              onClick={() => {
                setSearchTerm('');
                setSelectedCategory('Todos');
              }}
            >
              Mostrar todos los tutoriales
            </button>
          </div>
        )}
      </div>

      {/* Info adicional */}
      <div className="hackademy-info">
        <h2>¿Cómo usar Hackademy?</h2>
        <div className="info-steps">
          <div className="step">
            <div className="step-number">1</div>
            <h3>Elige un tutorial</h3>
            <p>Selecciona según tu nivel y área de interés</p>
          </div>
          <div className="step">
            <div className="step-number">2</div>
            <h3>Sigue paso a paso</h3>
            <p>Cada tutorial tiene ejemplos prácticos y código</p>
          </div>
          <div className="step">
            <div className="step-number">3</div>
            <h3>Practica en laboratorios</h3>
            <p>Usa los enlaces a entornos seguros para practicar</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hackademy;
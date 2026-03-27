// frontend/src/components/Footer/Footer.jsx
import React from 'react';
import './Footer.css';

// Importa los íconos de las redes sociales
import { FaLinkedin, FaYoutube, FaInstagram } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Logo y descripción */}
        <div className="footer-brand">
          <a href="/" className="footer-logo">mirasoyroot</a>
          <p className="footer-description">
            Plataforma práctica de ciberseguridad. Aprende hackeando.
          </p>
        </div>

        {/* ¿Quieres colaborar? y Colaboradores lado a lado */}
        <div className="footer-central">
          <div className="footer-colab-block">
            <h4 className="footer-title">¿Quieres colaborar?</h4>
            <p className="footer-text">
              Si quieres ayudar, aportar ideas o colaborar con la página
            </p>
            <a 
              href="mailto:german@mirasoyroot.com" 
              className="footer-email"
            >
              german@mirasoyroot.com
            </a>
            <p className="footer-note">
              Te responderé lo antes posible
            </p>
          </div>

          <div className="footer-colaboradores">
            <h4 className="footer-title">Colaboradores</h4>
            <a href="#" className="colaborador-link">@el_hacker_etico</a>
            <a href="#" className="colaborador-link">@cybersec_girl</a>
          </div>
        </div>

        {/* Redes Sociales */}
        <div className="footer-social-section">
          <h4 className="footer-title">Síguenos</h4>
          <div className="footer-social">
            <a 
              href="https://linkedin.com/in/tuperfil" 
              target="_blank" 
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <FaLinkedin className="social-icon" />
            </a>
            <a 
              href="https://youtube.com/tucanal" 
              target="_blank" 
              rel="noopener noreferrer"
              aria-label="YouTube"
            >
              <FaYoutube className="social-icon" />
            </a>
            <a 
              href="https://instagram.com/tucuenta" 
              target="_blank" 
              rel="noopener noreferrer"
              aria-label="Instagram"
            >
              <FaInstagram className="social-icon" />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="footer-bottom">
        <div className="footer-bottom-container">
          <div className="copyright">
            © 2026 mirasoyroot. Todos los derechos reservados.
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
// frontend/src/components/Header/Header.jsx
import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Header.css';

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [mobileDropdownOpen, setMobileDropdownOpen] = useState(false);
  const location = useLocation();
  const mobileMenuRef = useRef(null);
  const mobileToggleRef = useRef(null);

  // Datos de navegación
  const navItems = [
    { 
      id: 1,
      name: 'Hackademy', 
      path: '/hackademy',
      type: 'link'
    },
    { 
      id: 2,
      name: 'VulnLabs', 
      path: '/vulnlabs',
      type: 'dropdown',
      items: [
        { name: 'Vuln Machines', path: '/vulnlabs/machines' },
        { name: 'Challenges', path: '/vulnlabs/challenges' },
        { name: 'Ranking', path: '/vulnlabs/ranking' },
        { name: 'Writeups', path: '/vulnlabs/writeups' }
      ]
    },
    { 
      id: 3,
      name: 'Courses', 
      path: '/courses',
      type: 'link'
    },
    { 
      id: 4,
      name: 'HackShop', 
      path: '/hackshop',
      type: 'link'
    },
  ];

  // Verificar ruta activa
  const isActive = (path) => {
    if (path === '/vulnlabs') {
      return location.pathname === path || location.pathname.startsWith('/vulnlabs/');
    }
    return location.pathname === path;
  };

  // ABRIR/CERRAR MENÚ MÓVIL
  const toggleMobileMenu = () => {
    const newState = !isMobileMenuOpen;
    setIsMobileMenuOpen(newState);
    
    // Controlar scroll del body
    if (newState) {
      document.body.classList.add('no-scroll');
    } else {
      document.body.classList.remove('no-scroll');
      setMobileDropdownOpen(false);
    }
  };

  // TOGGLE DROPDOWN MÓVIL
  const toggleMobileDropdown = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setMobileDropdownOpen(!mobileDropdownOpen);
  };

  // CERRAR TODO
  const closeAllMenus = () => {
    setIsMobileMenuOpen(false);
    setMobileDropdownOpen(false);
    document.body.classList.remove('no-scroll');
  };

  // Cerrar menú al cambiar de ruta
  useEffect(() => {
    closeAllMenus();
  }, [location]);

  // Cerrar al hacer clic fuera del menú móvil
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (isMobileMenuOpen && 
          mobileMenuRef.current && 
          mobileToggleRef.current &&
          !mobileMenuRef.current.contains(event.target) &&
          !mobileToggleRef.current.contains(event.target)) {
        closeAllMenus();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('touchstart', handleClickOutside);
    
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('touchstart', handleClickOutside);
    };
  }, [isMobileMenuOpen]);

  // Cerrar con tecla Escape
  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === 'Escape' && isMobileMenuOpen) {
        closeAllMenus();
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isMobileMenuOpen]);

  return (
    <header className="header">
      <div className="header-container">
        {/* Logo */}
        <Link 
          to="/" 
          className="logo" 
          onClick={closeAllMenus}
        >
          <span className="logo-symbol">$</span>
          <span className="logo-text">mirasoyroot</span>
          <span className="cursor-blink">_</span>
        </Link>

        {/* Navegación Desktop */}
        <nav className="nav-desktop">
          <div className="nav-items-center">
            {navItems.map((item) => {
              if (item.type === 'dropdown') {
                return (
                  <div key={item.id} className="nav-item-wrapper has-dropdown">
                    <Link
                      to={item.path}
                      className={`nav-link ${isActive(item.path) ? 'active' : ''}`}
                    >
                      <span className="link-number">[{item.id}]</span>
                      {item.name}
                    </Link>
                    
                    <div className="dropdown-menu">
                      {item.items.map((subItem, index) => (
                        <Link
                          key={index}
                          to={subItem.path}
                          className="dropdown-item"
                        >
                          <span className="link-number">[{index + 1}]</span>
                          {subItem.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                );
              }
              
              return (
                <Link 
                  key={item.id}
                  to={item.path}
                  className={`nav-link ${isActive(item.path) ? 'active' : ''}`}
                >
                  <span className="link-number">[{item.id}]</span>
                  {item.name}
                </Link>
              );
            })}
          </div>
        </nav>

        {/* Botón PingMe Desktop */}
        <div className="pingme-right">
          <a 
            href="https://www.linkedin.com/in/german-tobajas-andres-7234562aa" 
            className="pingme-link"
            target="_blank" 
            rel="noopener noreferrer"
          >
            PingMe
          </a>
        </div>

        {/* Botón Hamburguesa Móvil */}
        <button 
          ref={mobileToggleRef}
          className={`mobile-toggle-btn ${isMobileMenuOpen ? 'active' : ''}`}
          onClick={toggleMobileMenu}
          aria-label={isMobileMenuOpen ? "Cerrar menú" : "Abrir menú"}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>

      {/* MENÚ MÓVIL - ESTE ES EL QUE DEBE FUNCIONAR */}
      <div 
        ref={mobileMenuRef}
        className={`mobile-menu ${isMobileMenuOpen ? 'open' : ''}`}
        aria-hidden={!isMobileMenuOpen}
      >
        <div className="mobile-menu-content">
          {navItems.map((item) => {
            if (item.type === 'dropdown') {
              return (
                <div key={item.id} className="mobile-dropdown-container">
                  <div className="mobile-dropdown-header">
                    <Link
                      to={item.path}
                      className="mobile-nav-link mobile-dropdown-main-link"
                      onClick={closeAllMenus}
                    >
                      <span className="mobile-link-number">0{item.id}.</span>
                      {item.name}
                    </Link>
                    <button 
                      className="mobile-dropdown-toggle"
                      onClick={toggleMobileDropdown}
                      aria-label={mobileDropdownOpen ? "Cerrar submenú" : "Abrir submenú"}
                    >
                      {mobileDropdownOpen ? '−' : '+'}
                    </button>
                  </div>
                  
                  <div className={`mobile-dropdown-items ${mobileDropdownOpen ? 'open' : ''}`}>
                    {item.items.map((subItem, index) => (
                      <Link
                        key={index}
                        to={subItem.path}
                        className="mobile-dropdown-item"
                        onClick={closeAllMenus}
                      >
                        <span className="mobile-link-number">[{index + 1}]</span>
                        {subItem.name}
                      </Link>
                    ))}
                  </div>
                </div>
              );
            }
            
            return (
              <Link
                key={item.id}
                to={item.path}
                className="mobile-nav-link"
                onClick={closeAllMenus}
              >
                <span className="mobile-link-number">0{item.id}.</span>
                {item.name}
              </Link>
            );
          })}
          
          {/* Botón PingMe Móvil */}
          <a 
            href="https://www.linkedin.com/in/german-tobajas-andres-7234562aa"
            className="mobile-pingme-link"
            target="_blank"
            rel="noopener noreferrer"
            onClick={closeAllMenus}
          >
            PingMe
          </a>
        </div>
      </div>
    </header>
  );
};

export default Header;
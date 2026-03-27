// frontend/src/App.jsx
import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
import MainContent from './components/Main/MainContent';
import Hackademy from './components/Hackademy/Hackademy';
import VulnLabs from './components/VulnLabs/VulnLabs';
import WriteUps from './components/WriteUps/WriteUps';
import HackShop from './components/HackShop/HackShop';
import Courses from './components/Courses/Courses';
import VulnMachines from './components/VulnMachines/VulnMachines';
import Challenges from './components/Challenges/Challenges';
import XSS from './components/Hackademy/pages/XSS';
import Hydra from './components/Hackademy/pages/Hydra';
import Buffer from './components/Hackademy/pages/Buffer';
import Nmap from './components/Hackademy/pages/Nmap';
import CryptoRSA from './components/Hackademy/pages/CryptoRSA';
import IDOR from './components/Hackademy/pages/IDOR';
import Metasploit from './components/Hackademy/pages/Metasploit';
import Privilege from './components/Hackademy/pages/Privilege';
import AES from './components/Hackademy/pages/AES';
import BurpSuite from './components/Hackademy/pages/BurpSuite';
import Wireshark from './components/Hackademy/pages/Wireshark';
import OWASPTop10 from './components/Hackademy/pages/OWASPTop10';
import AndroidReverse from './components/Hackademy/pages/AndroidReverse';
import HashCracking from './components/Hackademy/pages/HashCracking';
import Ranking from './components/Ranking/Ranking'; 
import DNSSpoofing from './components/Hackademy/pages/DNSSpoofing';
import DigitalForensics from './components/Hackademy/pages/DigitalForensics';
import PowerShellExploitation from './components/Hackademy/pages/PowerShellExploitation';
import WebSocketsSecurity from './components/Hackademy/pages/WebSocketsSecurity';
import CTFStrategies from './components/Hackademy/pages/CTFStrategies';
import ActiveDirectory from './components/Hackademy/pages/ActiveDirectory';
import JWTAttacks from './components/Hackademy/pages/JWTAttacks';
import SSRF from './components/Hackademy/pages/SSRF';
import SubdomainTakeover from './components/Hackademy/pages/SubdomainTakeover';

import './styles/global.css';

// Importar el tutorial SQL
import SQL from './components/Hackademy/pages/SQL';

// COMPONENTE PARA SCROLL AUTOMÁTICO AL INICIO
const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    // Scroll instantáneo al inicio de la página
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'instant' // Cambia a 'smooth' si quieres scroll suave
    });
  }, [pathname]);

  return null;
};

function App() {
  return (
    <Router>
      <ScrollToTop /> {/* Este componente asegura que cada página inicie desde arriba */}
      <div className="app">
        <Header />
        <Routes>
          {/* Rutas principales */}
          <Route path="/" element={<MainContent />} />
          <Route path="/hackademy" element={<Hackademy />} />
          <Route path="/vulnlabs" element={<VulnLabs />} />
          <Route path="/hackshop" element={<HackShop />} />
          <Route path="/courses" element={<Courses />} />
          
          {/* Rutas directas */}
          <Route path="/writeups" element={<WriteUps />} />
          <Route path="/challenges" element={<Challenges />} />
          
          {/* Rutas anidadas dentro de VulnLabs */}
          <Route path="/vulnlabs/machines" element={<VulnMachines />} />
          <Route path="/vulnlabs/writeups" element={<WriteUps />} />
          <Route path="/vulnlabs/challenges" element={<Challenges />} />
          <Route path="/vulnlabs/ranking" element={<Ranking />} />
          
          {/* Nueva ruta para el tutorial SQL */}
          <Route path="/hackademy/sql" element={<SQL />} />
          <Route path="/hackademy/xss" element={<XSS />} />
          <Route path="/hackademy/hydra" element={<Hydra />} />
          <Route path="/hackademy/buffer-overflow" element={<Buffer />} />
          <Route path="/hackademy/nmap" element={<Nmap />} />
          <Route path="/hackademy/crypto-rsa" element={<CryptoRSA />} />
          <Route path="/hackademy/idor" element={<IDOR />} />
          <Route path="/hackademy/metasploit" element={<Metasploit />} />
          <Route path="/hackademy/privilege-escalation" element={<Privilege />} />
          <Route path="/hackademy/aes-encryption" element={<AES />} />
          <Route path="/hackademy/burp-suite" element={<BurpSuite />} />
          <Route path="/hackademy/wireshark" element={<Wireshark />} />
          <Route path="/hackademy/owasp-top10" element={<OWASPTop10 />} />
          <Route path="/hackademy/android-reverse" element={<AndroidReverse />} />
          <Route path="/hackademy/hash-cracking" element={<HashCracking />} />
          <Route path="/hackademy/dns-spoofing" element={<DNSSpoofing />} />
          <Route path="/hackademy/digital-forensics" element={<DigitalForensics />} />
          <Route path="/hackademy/powershell-exploitation" element={<PowerShellExploitation />} />
          <Route path="/hackademy/websockets-security" element={<WebSocketsSecurity />} />
          <Route path="/hackademy/ctf-strategies" element={<CTFStrategies />} />
          <Route path="/hackademy/active-directory" element={<ActiveDirectory />} />
          <Route path="/hackademy/jwt-attacks" element={<JWTAttacks />} />
          <Route path="/hackademy/ssrf" element={<SSRF />} />
          <Route path="/hackademy/subdomain-takeover" element={<SubdomainTakeover />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
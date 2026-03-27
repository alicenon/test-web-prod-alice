// frontend/src/components/Hackademy/pages/Nmap.jsx
import React, { useState } from 'react';
import './pages.css';

const Nmap = () => {
  const [copied, setCopied] = useState('');

  const handleCopy = (text, id) => {
    navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(''), 2000);
  };

  return (
    <div className="tutorial-page">
      {/* Header */}
      <header className="tutorial-header">
        <div className="breadcrumb">
          <a href="/hackademy">Hackademy</a> &gt; Herramientas &gt; Nmap
        </div>
        <h1 className="tutorial-title">NMAP Escaneo Avanzado</h1>
        <p className="tutorial-subtitle">
          Master en escaneo de redes, detección de servicios y fingerprinting con Nmap
        </p>
        <div className="tutorial-meta">
          <span>🕒 20 min lectura</span>
          <span>👤 @y3rm4n</span>
          <span>🏷️ Herramientas, Reconocimiento, Redes</span>
        </div>
      </header>

      {/* Contenido principal */}
      <main className="tutorial-content">
        
        <div className="warning-box">
          <strong>⚠️ ADVERTENCIA LEGAL:</strong> Solo escanea redes y sistemas que te pertenezcan 
          o tengas permiso explícito para testear. El escaneo no autorizado es ilegal en la mayoría 
          de países y puede ser considerado un ataque.
        </div>

        <h2>¿Qué es Nmap?</h2>
        <p>
          Nmap (Network Mapper) es la herramienta de escaneo de redes más popular y potente del mundo. 
          Permite descubrir hosts, servicios, sistemas operativos, firewalls y mucho más en una red.
        </p>

        <div className="note-box">
          <strong>🎯 Características principales:</strong>
          <ul>
            <li>Descubrimiento de hosts (ping sweep)</li>
            <li>Escaneo de puertos (65535 puertos)</li>
            <li>Detección de versiones de servicios</li>
            <li>Detección de sistema operativo (OS fingerprinting)</li>
            <li>Scripts NSE (Nmap Scripting Engine) para automatización</li>
            <li>Evasión de firewalls y IDS/IPS</li>
            <li>Generación de informes en múltiples formatos</li>
          </ul>
        </div>

        <h2>Instalación y Configuración</h2>
        
        <h3>Instalar Nmap en diferentes sistemas</h3>
        
        <div className="code-block">
          <div className="code-header">
            <span>Instalación en diferentes sistemas</span>
            <button 
              className="copy-button"
              onClick={() => handleCopy('sudo apt-get install nmap\nsudo yum install nmap\nbrew install nmap', 'code1')}
            >
              {copied === 'code1' ? '✅ Copiado!' : '📋 Copiar'}
            </button>
          </div>
          <pre><code>
{`# Kali Linux / Ubuntu / Debian
sudo apt-get update
sudo apt-get install nmap

# CentOS / RHEL / Fedora
sudo yum install nmap
# o
sudo dnf install nmap

# macOS
brew install nmap

# Windows
# Descargar de https://nmap.org/download.html

# Verificar instalación
nmap --version`}
          </code></pre>
        </div>

        <h3>Actualizar base de datos de scripts NSE</h3>
        
        <div className="code-block">
          <div className="code-header">
            <span>Actualizar scripts NSE</span>
            <button 
              className="copy-button"
              onClick={() => handleCopy('sudo nmap --script-updatedb', 'code2')}
            >
              {copied === 'code2' ? '✅ Copiado!' : '📋 Copiar'}
            </button>
          </div>
          <pre><code>
{`# Actualizar base de datos de scripts
sudo nmap --script-updatedb

# Ver scripts disponibles
ls /usr/share/nmap/scripts/ | head -20

# Buscar scripts específicos
find /usr/share/nmap/scripts/ -name "*.nse" | grep ftp`}
          </code></pre>
        </div>

        <h2>Tipos de Escaneo de Puertos</h2>

        <div className="tutorial-table">
          <table>
            <thead>
              <tr>
                <th>Tipo</th>
                <th>Comando</th>
                <th>Descripción</th>
                <th>Stealth</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>TCP SYN</strong></td>
                <td>-sS</td>
                <td>Escaneo SYN (half-open)</td>
                <td>✅ Alta</td>
              </tr>
              <tr>
                <td><strong>TCP Connect</strong></td>
                <td>-sT</td>
                <td>Escaneo completo TCP</td>
                <td>❌ Baja</td>
              </tr>
              <tr>
                <td><strong>UDP</strong></td>
                <td>-sU</td>
                <td>Escaneo puertos UDP</td>
                <td>⚠️ Media</td>
              </tr>
              <tr>
                <td><strong>ACK</strong></td>
                <td>-sA</td>
                <td>Detectar filtros de firewall</td>
                <td>✅ Alta</td>
              </tr>
              <tr>
                <td><strong>FIN</strong></td>
                <td>-sF</td>
                <td>Escaneo FIN stealth</td>
                <td>✅ Alta</td>
              </tr>
              <tr>
                <td><strong>NULL</strong></td>
                <td>-sN</td>
                <td>Paquetes sin flags</td>
                <td>✅ Alta</td>
              </tr>
              <tr>
                <td><strong>Xmas</strong></td>
                <td>-sX</td>
                <td>Paquetes con FIN, PSH, URG</td>
                <td>✅ Alta</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2>Escaneos Básicos</h2>

        <h3>1. Escaneo simple de un host</h3>
        
        <div className="code-block">
          <div className="code-header">
            <span>Escaneo básico de puertos</span>
            <button 
              className="copy-button"
              onClick={() => handleCopy('nmap 192.168.1.1', 'code3')}
            >
              {copied === 'code3' ? '✅ Copiado!' : '📋 Copiar'}
            </button>
          </div>
          <pre><code>
{`# Escaneo básico (1000 puertos comunes)
nmap 192.168.1.1

# Especificar puertos
nmap -p 22,80,443 192.168.1.1

# Rango de puertos
nmap -p 1-1000 192.168.1.1

# Todos los puertos
nmap -p- 192.168.1.1`}
          </code></pre>
        </div>

        <h3>2. Escaneo de múltiples hosts</h3>
        
        <div className="code-block">
          <div className="code-header">
            <span>Escaneo de red completa</span>
            <button 
              className="copy-button"
              onClick={() => handleCopy('nmap 192.168.1.0/24', 'code4')}
            >
              {copied === 'code4' ? '✅ Copiado!' : '📋 Copiar'}
            </button>
          </div>
          <pre><code>
{`# Red completa /24
nmap 192.168.1.0/24

# Lista de hosts desde archivo
nmap -iL hosts.txt

# Rango de IPs
nmap 192.168.1.1-50

# Hosts aleatorios
nmap -iR 10  # Escanear 10 hosts aleatorios

# Excluir hosts específicos
nmap 192.168.1.0/24 --exclude 192.168.1.100,192.168.1.200`}
          </code></pre>
        </div>

        <h2>Escaneos Avanzados</h2>

        <h3>1. Escaneo SYN (Stealth)</h3>
        
        <div className="code-block">
          <div className="code-header">
            <span>Escaneo SYN stealth</span>
            <button 
              className="copy-button"
              onClick={() => handleCopy('nmap -sS -T4 192.168.1.1', 'code5')}
            >
              {copied === 'code5' ? '✅ Copiado!' : '📋 Copiar'}
            </button>
          </div>
          <pre><code>
{`# Escaneo SYN (half-open)
nmap -sS 192.168.1.1

# Con timing agresivo
nmap -sS -T4 192.168.1.1

# Especificar puertos y output
nmap -sS -p 1-65535 -oA scan_syn 192.168.1.1

# Con fragmentación de paquetes (evasión)
nmap -sS -f 192.168.1.1`}
          </code></pre>
        </div>

        <h3>2. Detección de versión de servicios</h3>
        
        <div className="code-block">
          <div className="code-header">
            <span>Version detection</span>
            <button 
              className="copy-button"
              onClick={() => handleCopy('nmap -sV 192.168.1.1', 'code6')}
            >
              {copied === 'code6' ? '✅ Copiado!' : '📋 Copiar'}
            </button>
          </div>
          <pre><code>
{`# Detección básica de versiones
nmap -sV 192.168.1.1

# Detección intensiva
nmap -sV --version-intensity 9 192.168.1.1

# Light version detection
nmap -sV --version-light 192.168.1.1

# Todos los puertos con versiones
nmap -sV -p- 192.168.1.1

# Mostrar todas las versiones (incluso si no son seguras)
nmap -sV --version-all 192.168.1.1`}
          </code></pre>
        </div>

        <h3>3. Detección de Sistema Operativo</h3>
        
        <div className="code-block">
          <div className="code-header">
            <span>OS fingerprinting</span>
            <button 
              className="copy-button"
              onClick={() => handleCopy('nmap -O 192.168.1.1', 'code7')}
            >
              {copied === 'code7' ? '✅ Copiado!' : '📋 Copiar'}
            </button>
          </div>
          <pre><code>
{`# OS detection básico
nmap -O 192.168.1.1

# OS detection agresivo
nmap -O --osscan-guess 192.168.1.1

# OS detection con límite
nmap -O --max-os-tries 3 192.168.1.1

# Combinado con version detection
nmap -A 192.168.1.1  # -A = OS + Version + Script + Traceroute

# Solo OS detection
nmap -O --disable-arp-ping 192.168.1.1`}
          </code></pre>
        </div>

        <h3>4. Escaneo UDP</h3>
        
        <div className="code-block">
          <div className="code-header">
            <span>Escaneo de puertos UDP</span>
            <button 
              className="copy-button"
              onClick={() => handleCopy('nmap -sU -p 53,67,68,69,123,161 192.168.1.1', 'code8')}
            >
              {copied === 'code8' ? '✅ Copiado!' : '📋 Copiar'}
            </button>
          </div>
          <pre><code>
{`# Escaneo UDP básico (puertos comunes)
nmap -sU 192.168.1.1

# Puertos UDP específicos
nmap -sU -p 53,67,68,69,123,161 192.168.1.1

# Rango de puertos UDP
nmap -sU -p 1-1000 192.168.1.1

# Todos los puertos UDP (MUY LENTO)
nmap -sU -p- 192.168.1.1

# UDP con timing agresivo
nmap -sU -T4 192.168.1.1`}
          </code></pre>
        </div>

        <h2>Timing y Performance</h2>

        <div className="tutorial-table">
          <table>
            <thead>
              <tr>
                <th>Plantilla</th>
                <th>Opción</th>
                <th>Descripción</th>
                <th>Velocidad</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Paranoid</strong></td>
                <td>-T0</td>
                <td>Muy lento, evasión máxima</td>
                <td>🐌 5min+</td>
              </tr>
              <tr>
                <td><strong>Sneaky</strong></td>
                <td>-T1</td>
                <td>Lento, buena evasión</td>
                <td>🐢 15s</td>
              </tr>
              <tr>
                <td><strong>Polite</strong></td>
                <td>-T2</td>
                <td>Normal, bajo ancho de banda</td>
                <td>🚶 5s</td>
              </tr>
              <tr>
                <td><strong>Normal</strong></td>
                <td>-T3</td>
                <td>Default, equilibrado</td>
                <td>🏃 1s</td>
              </tr>
              <tr>
                <td><strong>Aggressive</strong></td>
                <td>-T4</td>
                <td>Rápido, red confiable</td>
                <td>🚗 300ms</td>
              </tr>
              <tr>
                <td><strong>Insane</strong></td>
                <td>-T5</td>
                <td>Muy rápido, puede perder paquetes</td>
                <td>✈️ 100ms</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="code-block">
          <div className="code-header">
            <span>Opciones de timing manual</span>
            <button 
              className="copy-button"
              onClick={() => handleCopy('nmap --min-rate 100 --max-rate 1000 192.168.1.1', 'code9')}
            >
              {copied === 'code9' ? '✅ Copiado!' : '📋 Copiar'}
            </button>
          </div>
          <pre><code>
{`# Timing templates
nmap -T0 192.168.1.1  # Paranoid
nmap -T1 192.168.1.1  # Sneaky
nmap -T2 192.168.1.1  # Polite
nmap -T3 192.168.1.1  # Normal (default)
nmap -T4 192.168.1.1  # Aggressive
nmap -T5 192.168.1.1  # Insane

# Control manual de timing
nmap --min-rate 100 192.168.1.1     # Mínimo 100 pps
nmap --max-rate 1000 192.168.1.1    # Máximo 1000 pps
nmap --min-parallelism 10 192.168.1.1  # Mínimo 10 probes paralelos
nmap --max-parallelism 100 192.168.1.1 # Máximo 100 probes paralelos

# Timeouts personalizados
nmap --initial-rtt-timeout 500ms 192.168.1.1
nmap --max-rtt-timeout 2000ms 192.168.1.1
nmap --host-timeout 30m 192.168.1.1  # Máximo 30 minutos por host`}
          </code></pre>
        </div>

        <h2>Nmap Scripting Engine (NSE)</h2>
        <p>Los scripts NSE permiten automatizar tareas de reconocimiento y explotación:</p>

        <h3>Categorías de scripts NSE</h3>
        <ul>
          <li><strong>safe:</strong> No intrusivos, solo información</li>
          <li><strong>intrusive:</strong> Pueden afectar al objetivo</li>
          <li><strong>vuln:</strong> Detectan vulnerabilidades</li>
          <li><strong>exploit:</strong> Intentan explotar vulnerabilidades</li>
          <li><strong>auth:</strong> Manejan autenticación</li>
          <li><strong>brute:</strong> Ataques de fuerza bruta</li>
          <li><strong>discovery:</strong> Descubren servicios y hosts</li>
          <li><strong>dos:</strong> Denial of Service (peligroso)</li>
          <li><strong>external:</strong> Usan fuentes externas</li>
        </ul>

        <div className="code-block">
          <div className="code-header">
            <span>Uso de scripts NSE</span>
            <button 
              className="copy-button"
              onClick={() => handleCopy('nmap --script=http-title 192.168.1.1', 'code10')}
            >
              {copied === 'code10' ? '✅ Copiado!' : '📋 Copiar'}
            </button>
          </div>
          <pre><code>
{`# Script individual
nmap --script=http-title 192.168.1.1

# Múltiples scripts
nmap --script=http-title,http-headers 192.168.1.1

# Categoría completa
nmap --script=vuln 192.168.1.1

# Múltiples categorías
nmap --script="safe and discovery" 192.168.1.1

# Script con argumentos
nmap --script=http-enum --script-args http-enum.displayall 192.168.1.1

# Todos los scripts (NO RECOMENDADO - muy intrusivo)
nmap --script=all 192.168.1.1

# Actualizar base de datos de scripts
sudo nmap --script-updatedb`}
          </code></pre>
        </div>

        <h3>Scripts NSE más útiles</h3>
        
        <div className="code-block">
          <div className="code-header">
            <span>Scripts NSE comunes</span>
            <button 
              className="copy-button"
              onClick={() => handleCopy('nmap --script=http-enum,ftp-anon,ssh-auth-methods,smtp-open-relay 192.168.1.1', 'code11')}
            >
              {copied === 'code11' ? '✅ Copiado!' : '📋 Copiar'}
            </button>
          </div>
          <pre><code>
{`# HTTP
nmap --script=http-title,http-headers,http-enum,http-methods 192.168.1.1

# FTP
nmap --script=ftp-anon,ftp-bounce,ftp-syst 192.168.1.1 -p 21

# SSH
nmap --script=ssh-auth-methods,ssh-hostkey,ssh2-enum-algos 192.168.1.1 -p 22

# SMB
nmap --script=smb-os-discovery,smb-enum-shares,smb-enum-users 192.168.1.1 -p 445

# SMTP
nmap --script=smtp-commands,smtp-enum-users,smtp-open-relay 192.168.1.1 -p 25,465,587

# DNS
nmap --script=dns-zone-transfer,dns-brute 192.168.1.1 -p 53

# MySQL
nmap --script=mysql-enum,mysql-databases,mysql-empty-password 192.168.1.1 -p 3306

# Vulnerabilidades
nmap --script=vuln 192.168.1.1
nmap --script="http-* and safe" 192.168.1.1`}
          </code></pre>
        </div>

        <h2>Evasión de Firewalls y IDS/IPS</h2>
        
        <div className="code-block">
          <div className="code-header">
            <span>Técnicas de evasión</span>
            <button 
              className="copy-button"
              onClick={() => handleCopy('nmap -f --mtu 24 --data-length 50 -D RND:10 --source-port 53 192.168.1.1', 'code12')}
            >
              {copied === 'code12' ? '✅ Copiado!' : '📋 Copiar'}
            </button>
          </div>
          <pre><code>
{`# Fragmentación de paquetes
nmap -f 192.168.1.1                    # 8-byte fragments
nmap --mtu 24 192.168.1.1              # MTU personalizado

# Tamaño de paquetes personalizado
nmap --data-length 50 192.168.1.1      # Paquetes de 50 bytes

# IP Spoofing y decoys
nmap -D RND:10 192.168.1.1             # 10 IPs aleatorias como decoy
nmap -D 192.168.1.100,192.168.1.200,ME 192.168.1.1  # Decoys específicos
nmap -S 192.168.1.100 -e eth0 192.168.1.1           # Spoofing de IP

# Source port manipulation
nmap --source-port 53 192.168.1.1      # Desde puerto 53 (DNS)
nmap -g 80 192.168.1.1                 # Usar puerto fuente específico

# Timing muy lento
nmap -T0 --max-rate 1 192.168.1.1      # Extremadamente lento

# Escaneos stealth
nmap -sF 192.168.1.1                   # FIN scan
nmap -sX 192.168.1.1                   # Xmas scan
nmap -sN 192.168.1.1                   # NULL scan

# MAC address spoofing
nmap --spoof-mac Apple 192.168.1.1     # MAC de Apple
nmap --spoof-mac 00:11:22:33:44:55 192.168.1.1  # MAC específica`}
          </code></pre>
        </div>

        <h2>Output y Reportes</h2>
        
        <div className="code-block">
          <div className="code-header">
            <span>Formatos de output</span>
            <button 
              className="copy-button"
              onClick={() => handleCopy('nmap -oA scan_completo 192.168.1.1', 'code13')}
            >
              {copied === 'code13' ? '✅ Copiado!' : '📋 Copiar'}
            </button>
          </div>
          <pre><code>
{`# Múltiples formatos a la vez
nmap -oA scan_completo 192.168.1.1
# Genera: scan_completo.nmap, scan_completo.gnmap, scan_completo.xml

# Formatos individuales
nmap -oN resultado.txt 192.168.1.1        # Normal
nmap -oX resultado.xml 192.168.1.1        # XML (para procesar)
nmap -oG resultado.gnmap 192.168.1.1      # Grepable
nmap -oS resultado.script 192.168.1.1     # Script kiddie

# Output verboso
nmap -v 192.168.1.1                       # Verbose
nmap -vv 192.168.1.1                      # Más verbose

# Mostrar puertos abiertos solo
nmap --open 192.168.1.1

# Estadísticas durante el escaneo
nmap --stats-every 10s 192.168.1.1        # Stats cada 10 segundos

# Mostrar razones de puertos
nmap --reason 192.168.1.1

# No resolver DNS (más rápido)
nmap -n 192.168.1.1

# Resolver todos los DNS
nmap -R 192.168.1.1`}
          </code></pre>
        </div>

        <h2>Comandos Combinados Avanzados</h2>
        
        <div className="code-block">
          <div className="code-header">
            <span>Comandos avanzados útiles</span>
            <button 
              className="copy-button"
              onClick={() => handleCopy('nmap -sS -sV -sC -O -T4 --open -p- -oA full_scan 192.168.1.1', 'code14')}
            >
              {copied === 'code14' ? '✅ Copiado!' : '📋 Copiar'}
            </button>
          </div>
          <pre><code>
{`# Escaneo completo agresivo
nmap -sS -sV -sC -O -T4 --open -p- -oA full_scan 192.168.1.1

# Quick scan (top 1000 puertos)
nmap -T4 -F 192.168.1.1

# Intense scan
nmap -T4 -A -v 192.168.1.1

# Intense scan + UDP
nmap -sS -sU -T4 -A -v 192.168.1.1

# Intense scan, no ping
nmap -T4 -A -v -Pn 192.168.1.1

# Ping scan only
nmap -sn 192.168.1.0/24

# Fast scan de todos los puertos
nmap -T4 --min-rate=1000 -p- 192.168.1.1

# Escaneo sigiloso completo
nmap -sS -sV -T2 -f --data-length 200 -D RND:5 --spoof-mac 0 192.168.1.1

# Para pentest web
nmap -sV --script=http-enum,http-title,http-headers -p 80,443,8080,8443 192.168.1.1

# Para Active Directory
nmap -sS -sV --script=ldap-search,ldap-rootdse -p 389,636,3268,3269 192.168.1.1`}
          </code></pre>
        </div>

        <h2>Interpretación de Resultados</h2>

        <div className="tutorial-table">
          <table>
            <thead>
              <tr>
                <th>Estado</th>
                <th>Descripción</th>
                <th>Significado</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong style={{color: '#00ff88'}}>open</strong></td>
                <td>Puerto abierto y aceptando conexiones</td>
                <td>Servicio activo y accesible</td>
              </tr>
              <tr>
                <td><strong style={{color: '#ffaa00'}}>closed</strong></td>
                <td>Puerto accesible pero no hay servicio</td>
                <td>Host vivo pero puerto no usado</td>
              </tr>
              <tr>
                <td><strong style={{color: '#ff4444'}}>filtered</strong></td>
                <td>Firewall/IPS bloqueando el puerto</td>
                <td>No se pudo determinar estado</td>
              </tr>
              <tr>
                <td><strong style={{color: '#888'}}>unfiltered</strong></td>
                <td>Puerto accesible pero estado indeterminado</td>
                <td>Generalmente en escaneos ACK</td>
              </tr>
              <tr>
                <td><strong style={{color: '#888'}}>open|filtered</strong></td>
                <td>No se pudo determinar si está abierto o filtrado</td>
                <td>Común en escaneos UDP o IP</td>
              </tr>
              <tr>
                <td><strong style={{color: '#888'}}>closed|filtered</strong></td>
                <td>No se pudo determinar si está cerrado o filtrado</td>
                <td>Muy raro</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2>Herramientas Relacionadas</h2>
        <ul>
          <li>
            <strong>Zenmap</strong> - Interfaz gráfica para Nmap
          </li>
          <li>
            <strong>ndiff</strong> - Comparar resultados de escaneos
            <div className="code-block">
              <div className="code-header">
                <span>Comparar escaneos con ndiff</span>
                <button 
                  className="copy-button"
                  onClick={() => handleCopy('ndiff scan1.xml scan2.xml', 'code15')}
                >
                  {copied === 'code15' ? '✅ Copiado!' : '📋 Copiar'}
                </button>
              </div>
              <pre><code>
{`# Generar escaneos en XML
nmap -oX scan1.xml 192.168.1.1
nmap -oX scan2.xml 192.168.1.1

# Comparar diferencias
ndiff scan1.xml scan2.xml

# O usar nmap con compare
nmap --diff scan1.xml scan2.xml`}
              </code></pre>
            </div>
          </li>
          <li>
            <strong>Masscan</strong> - Escaneo ultrarrápido de puertos
          </li>
          <li>
            <strong>RustScan</strong> - Alternativa moderna y rápida
          </li>
          <li>
            <strong>ncat</strong> - Netcat mejorado de Nmap
          </li>
          <li>
            <strong>npcap</strong> - Driver de captura de paquetes para Windows
          </li>
        </ul>

        <h2>Laboratorios de Práctica</h2>
        <p>Practica Nmap en entornos legales:</p>
        <ul>
          <li>
            <a href="https://scanme.nmap.org/" target="_blank" rel="noopener noreferrer">
              scanme.nmap.org
            </a> - Servidor oficial para practicar
          </li>
          <li>
            <a href="https://www.hackthebox.com/" target="_blank" rel="noopener noreferrer">
              HackTheBox Starting Point
            </a> - Múltiples máquinas para practicar
          </li>
          <li>
            <a href="https://tryhackme.com/room/furthernmap" target="_blank" rel="noopener noreferrer">
              TryHackMe - Further Nmap
            </a> - Room específico de Nmap
          </li>
          <li>
            <a href="https://overthewire.org/wargames/natas/" target="_blank" rel="noopener noreferrer">
              OverTheWire Natas
            </a> - Para practicar reconocimiento web
          </li>
          <li>Tu propia red local (con permiso)</li>
        </ul>

        <div className="tip-box">
          <strong>✅ Checklist de Pentesting con Nmap:</strong>
          <ul>
            <li>Empezar con escaneo de hosts vivos (-sn)</li>
            <li>Escaneo rápido de puertos comunes (-F)</li>
            <li>Escaneo completo de puertos (-p-)</li>
            <li>Detección de versiones (-sV)</li>
            <li>Detección de OS (-O)</li>
            <li>Ejecutar scripts NSE relevantes (--script)</li>
            <li>Probar evasión si hay firewalls (-f, -D, etc.)</li>
            <li>Documentar todo con outputs (-oA)</li>
            <li>Comparar resultados con escaneos anteriores</li>
          </ul>
        </div>

        <h2>Cheat Sheet de Comandos</h2>
        
        <div className="code-block">
          <div className="code-header">
            <span>Nmap Cheat Sheet</span>
            <button 
              className="copy-button"
              onClick={() => handleCopy('# Host Discovery\nnmap -sn 192.168.1.0/24\n# Quick Scan\nnmap -T4 -F 192.168.1.1\n# Full Scan\nnmap -sS -sV -sC -O -p- 192.168.1.1\n# Stealth Scan\nnmap -sS -T2 -f 192.168.1.1\n# UDP Scan\nnmap -sU -p 53,67,123,161 192.168.1.1\n# Version Detection\nnmap -sV --version-intensity 9 192.168.1.1\n# NSE Scripts\nnmap --script=vuln 192.168.1.1\n# Output Formats\nnmap -oA resultado 192.168.1.1', 'code16')}
            >
              {copied === 'code16' ? '✅ Copiado!' : '📋 Copiar'}
            </button>
          </div>
          <pre><code>
{`# Host Discovery
nmap -sn 192.168.1.0/24

# Quick Scan (top 100 puertos)
nmap -T4 -F 192.168.1.1

# Full Scan
nmap -sS -sV -sC -O -p- 192.168.1.1

# Stealth Scan
nmap -sS -T2 -f 192.168.1.1

# UDP Scan
nmap -sU -p 53,67,123,161 192.168.1.1

# Version Detection
nmap -sV --version-intensity 9 192.168.1.1

# OS Detection
nmap -O --osscan-guess 192.168.1.1

# NSE Scripts
nmap --script=vuln 192.168.1.1
nmap --script=http-* 192.168.1.1

# Output Formats
nmap -oA resultado 192.168.1.1

# Firewall Evasion
nmap -f -D RND:10 --source-port 53 192.168.1.1

# Timing Templates
nmap -T0  # Paranoid
nmap -T4  # Aggressive (recomendado)
nmap -T5  # Insane`}
          </code></pre>
        </div>

        <h2>Recursos Adicionales</h2>
        <ul>
          <li>
            <a href="https://nmap.org/book/" target="_blank" rel="noopener noreferrer">
              Nmap Official Book
            </a> - "Nmap Network Scanning"
          </li>
          <li>
            <a href="https://nmap.org/nsedoc/" target="_blank" rel="noopener noreferrer">
              NSE Script Documentation
            </a>
          </li>
          <li>
            <a href="https://github.com/vulnersCom/nmap-vulners" target="_blank" rel="noopener noreferrer">
              Nmap-Vulners Script
            </a> - Detección de vulnerabilidades
          </li>
          <li>
            <a href="https://highon.coffee/blog/nmap-cheat-sheet/" target="_blank" rel="noopener noreferrer">
              Nmap Cheat Sheet
            </a> - Hoja de referencia completa
          </li>
          <li>
            <a href="https://securitytrails.com/blog/nmap-cheat-sheet" target="_blank" rel="noopener noreferrer">
              SecurityTrails Nmap Guide
            </a>
          </li>
          <li>
            <a href="https://github.com/khast3x/h8mail" target="_blank" rel="noopener noreferrer">
              Herramientas de OSINT relacionadas
            </a>
          </li>
        </ul>

      </main>

      {/* Navegación */}
      <footer className="tutorial-navigation">
        <a href="/hackademy/buffer-overflow" className="nav-button prev">
          ← Buffer Overflow
        </a>
        <a href="/hackademy/crypto-rsa" className="nav-button next">
          Criptografía RSA →
        </a>
      </footer>
    </div>
  );
};

export default Nmap;
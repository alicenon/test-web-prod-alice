// frontend/src/components/Hackademy/pages/Wireshark.jsx
import React, { useState } from 'react';
import './pages.css';

const Wireshark = () => {
  const [copied, setCopied] = useState('');

  const handleCopy = (text, id) => {
    navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(''), 2000);
  };

  return (
    <div className="tutorial-page">
      <header className="tutorial-header">
        <div className="breadcrumb">
          <a href="/hackademy">Hackademy</a> &gt; Redes &gt; Wireshark
        </div>
        <h1 className="tutorial-title">Wireshark para Pentesters</h1>
        <p className="tutorial-subtitle">
          Análisis forense de tráfico de red y detección de vulnerabilidades en tiempo real
        </p>
        <div className="tutorial-meta">
          <span>🕒 22 min lectura</span>
          <span>👤 @y3rm4n</span>
          <span>🏷️ Redes, Forensics, Análisis, Seguridad</span>
        </div>
      </header>

      <main className="tutorial-content">
        
        <div className="note-box">
          <strong>📡 Wireshark:</strong> El analizador de protocolos de red más poderoso del mundo. 
          Permite capturar y analizar tráfico en tiempo real, esencial para pentesting, 
          troubleshooting y análisis forense de incidentes de seguridad.
        </div>

        <h2>Instalación y Configuración Inicial</h2>

        <h3>1. Instalación en Diferentes Sistemas</h3>
        
        <div className="code-block">
          <div className="code-header">
            <span>Instalar Wireshark</span>
            <button 
              className="copy-button"
              onClick={() => handleCopy('# Kali: sudo apt install wireshark\n# Windows: Descargar desde wireshark.org\n# macOS: brew install wireshark', 'code1')}
            >
              {copied === 'code1' ? '✅ Copiado!' : '📋 Copiar'}
            </button>
          </div>
          <pre><code>
{`# KALI / DEBIAN / UBUNTU:
sudo apt update
sudo apt install wireshark -y

# Configurar para capturar sin root (opcional pero útil):
sudo dpkg-reconfigure wireshark-common
# Seleccionar "Yes" para permitir a usuarios no-root capturar
sudo usermod -a -G wireshark $USER
# Cerrar sesión y volver a entrar

# FEDORA / RHEL:
sudo dnf install wireshark

# ARCH LINUX:
sudo pacman -S wireshark-qt

# WINDOWS:
# 1. Descargar desde https://www.wireshark.org/download.html
# 2. Ejecutar instalador
# 3. Instalar Npcap (Windows packet capture driver)
# 4. Recomendado: instalar USBPcap si necesitas analizar USB

# macOS:
brew install --cask wireshark

# Verificar instalación:
wireshark --version

# Instalar también tshark (Wireshark CLI):
sudo apt install tshark  # Linux
# En Windows/macOS viene incluido con Wireshark

# Test rápido:
tshark -D  # Listar interfaces disponibles`}
          </code></pre>
        </div>

        <h3>2. Configuración de Interfaces y Modo Promiscuo</h3>
        
        <div className="code-block">
          <div className="code-header">
            <span>Preparar interfaces de red</span>
            <button 
              className="copy-button"
              onClick={() => handleCopy('sudo ifconfig eth0 promisc\n# O usar: sudo ip link set eth0 promisc on', 'code2')}
            >
              {copied === 'code2' ? '✅ Copiado!' : '📋 Copiar'}
            </button>
          </div>
          <pre><code>
{`# LISTAR INTERFACES DISPONIBLES:
# En Wireshark GUI: Ver todas las interfaces
# En terminal:
tshark -D
# o
ip link show
# o (antiguo)
ifconfig -a

# INTERFACES COMUNES:
# - eth0, enp3s0: Ethernet cableada
# - wlan0, wlp2s0: WiFi
# - lo: Loopback (localhost)
# - any: Todas las interfaces (Linux)
# - docker0, br-*: Interfaces Docker/bridge

# CONFIGURAR MODO PROMISCUO:
# Permite capturar TODO el tráfico en la red, no solo dirigido a ti

# Linux:
sudo ip link set eth0 promisc on
# Verificar:
ip link show eth0
# Debe mostrar: PROMISC

# Alternativa (ifconfig antiguo):
sudo ifconfig eth0 promisc

# Desactivar:
sudo ip link set eth0 promisc off

# Windows:
# En Wireshark: Click derecho interfaz > "Capture Options"
# Marcar: "Capture packets in promiscuous mode"

# IMPORTANTE LEGAL:
# El modo promiscuo puede ser ilegal en redes que no controlas
# Solo usar en: tu red local, laboratorios, redes autorizadas

# CAPTURAR EN INTERFAZ ESPECÍFICA:
# GUI: Click en interfaz
# Terminal:
sudo tshark -i eth0
# o capturar a archivo:
sudo tshark -i eth0 -w captura.pcap

# MULTIPLES INTERFACES:
sudo tshark -i eth0 -i wlan0  # Ambas interfaces`}
          </code></pre>
        </div>

        <h2>Filtros Wireshark - El Poder Real</h2>

        <h3>1. Filtros de Captura (BPF Syntax)</h3>
        
        <div className="code-block">
          <div className="code-header">
            <span>Berkeley Packet Filter (BPF)</span>
            <button 
              className="copy-button"
              onClick={() => handleCopy('host 192.168.1.1\nport 80\ntcp port 443\nsrc net 192.168.1.0/24', 'code3')}
            >
              {copied === 'code3' ? '✅ Copiado!' : '📋 Copiar'}
            </button>
          </div>
          <pre><code>
{`# SINTAXIS BPF - FILTROS DE CAPTURA:
# (Se aplican DURANTE captura, reducen tamaño archivo)

# POR IP:
host 192.168.1.100           # Tráfico desde/hacia esta IP
src host 192.168.1.100       # Solo desde esta IP
dst host 192.168.1.100       # Solo hacia esta IP

# POR RED:
net 192.168.1.0/24           # Toda la red 192.168.1.x
src net 192.168.1.0/24       # Desde esa red
dst net 192.168.1.0/24       # Hacia esa red

# POR PUERTO:
port 80                      # Tráfico puerto 80 (HTTP)
src port 80                  # Desde puerto 80
dst port 80                  # Hacia puerto 80
portrange 1-1024             # Rango de puertos

# POR PROTOCOLO:
tcp                          # Solo TCP
udp                          # Solo UDP
icmp                         # Solo ICMP (ping)
arp                          # Solo ARP
not arp                      # Todo excepto ARP

# COMBINACIONES:
host 192.168.1.100 and port 80
src host 192.168.1.1 and dst port 443
tcp port 22 and host 10.0.0.5

# EJEMPLOS PRÁCTICOS PENTESTING:

# Capturar tráfico HTTP (no HTTPS):
tcp port 80

# Capturar tráfico DNS:
port 53

# Capturar ping (ICMP):
icmp

# Capturar tráfico excepto broadcast:
not broadcast and not multicast

# Capturar tráfico a servidor web específico:
dst host 192.168.1.10 and (tcp port 80 or tcp port 443)

# Capturar tráfico entre dos hosts:
host 192.168.1.10 and host 192.168.1.20

# USO EN TERMINAL:
sudo tshark -i eth0 -f "host 192.168.1.1 and port 80" -w web_traffic.pcap

# USO EN WIRESHARK GUI:
# En "Capture Options" > "Capture Filter"`}
          </code></pre>
        </div>

        <h3>2. Filtros de Visualización (Display Filters)</h3>
        
        <div className="code-block">
          <div className="code-header">
            <span>Filtros para analizar capturas</span>
            <button 
              className="copy-button"
              onClick={() => handleCopy('ip.addr == 192.168.1.1\ntcp.port == 443\nhttp.request.method == "POST"\ndns.qry.name contains "google"', 'code4')}
            >
              {copied === 'code4' ? '✅ Copiado!' : '📋 Copiar'}
            </button>
          </div>
<pre><code>
{`# DISPLAY FILTERS - PARA ANALIZAR CAPTURAS:
# (Filtran lo que ves, no afectan datos capturados)

# POR IP:
ip.addr == 192.168.1.1       # Tráfico que involucra esta IP
ip.src == 192.168.1.1        # Desde esta IP
ip.dst == 192.168.1.1        # Hacia esta IP

# POR PUERTO:
tcp.port == 443              # Puerto 443 (TCP)
udp.port == 53               # Puerto 53 (UDP)
tcp.srcport == 80            # Puerto origen 80
tcp.dstport == 8080          # Puerto destino 8080

# POR PROTOCOLO:
http                          # Solo paquetes HTTP
dns                           # Solo DNS
tls or ssl                   # Tráfico SSL/TLS
ssh                           # Conexiones SSH
ftp                           # Tráfico FTP

# HTTP ESPECÍFICO:
http.request.method == "GET"
http.request.method == "POST"
http.response.code == 200
http.response.code == 404
http contains "password"     # Buscar texto en HTTP
http.request.uri contains "login"

# DNS ESPECÍFICO:
dns.qry.name contains "google"
dns.flags.response == 1      # Solo respuestas DNS
dns.qry.type == 1            # Tipo A record (IPv4)

# TCP FLAGS (para análisis conexiones):
tcp.flags.syn == 1           # SYN packets (inicio conexión)
tcp.flags.ack == 1           # ACK packets
tcp.flags.fin == 1           # FIN packets (fin conexión)
tcp.flags.reset == 1         # RST packets (reset conexión)

# ANÁLISIS DE CONEXIONES TCP:
tcp.analysis.flags           # Análisis problemas TCP
tcp.analysis.retransmission  # Retransmisiones TCP
tcp.analysis.duplicate_ack   # ACKs duplicados
tcp.analysis.zero_window     # Zero window (problemas buffer)

# COMBINACIONES LÓGICAS:
&&    # AND
||    # OR
!     # NOT
in    # En lista

# EJEMPLOS AVANZADOS PENTESTING:

# Buscar credenciales en tráfico:
http.request.method == "POST" && http.file_data contains "password"

# Detectar escaneo de puertos:
tcp.flags.syn == 1 && tcp.flags.ack == 0 && tcp.window_size <= 1024

# Buscar shell reverse:
tcp contains "/bin/bash" || tcp contains "/bin/sh"

# Detectar SQL injection attempts:
http.request.uri contains "%27" || http.request.uri contains "union"

# Buscar archivos subidos:
http.content_type contains "multipart/form-data"

# Detectar malware C2 (Command & Control):
dns.qry.name matches "\\d{1,3}\\.\\d{1,3}\\.\\d{1,3}\\.\\d{1,3}\\.com"

# SAVE FILTERS:
# En Wireshark: Click derecho filtro > "Save Filter"
# Cargar después: Manage Filter Expressions`}
          </code></pre>
        </div>

        <h2>Análisis de Protocolos Comunes</h2>

        <div className="tutorial-table">
          <table>
            <thead>
              <tr>
                <th>Protocolo</th>
                <th>Filtro Wireshark</th>
                <th>Análisis Pentesting</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>HTTP</strong></td>
                <td>http</td>
                <td>Credenciales clear-text, tokens, parameters</td>
              </tr>
              <tr>
                <td><strong>DNS</strong></td>
                <td>dns</td>
                <td>Reconocimiento, data exfiltration, tunneling</td>
              </tr>
              <tr>
                <td><strong>TCP</strong></td>
                <td>tcp</td>
                <td>Scanning, connection analysis, hijacking</td>
              </tr>
              <tr>
                <td><strong>ARP</strong></td>
                <td>arp</td>
                <td>ARP spoofing, poisoning attacks</td>
              </tr>
              <tr>
                <td><strong>DHCP</strong></td>
                <td>dhcp</td>
                <td>Network mapping, rogue DHCP servers</td>
              </tr>
              <tr>
                <td><strong>SSH</strong></td>
                <td>ssh</td>
                <td>Brute force attempts, version detection</td>
              </tr>
              <tr>
                <td><strong>FTP</strong></td>
                <td>ftp</td>
                <td>Clear-text credentials, file transfers</td>
              </tr>
              <tr>
                <td><strong>SMB</strong></td>
                <td>smb</td>
                <td>Network shares, EternalBlue detection</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3>1. Análisis HTTP/HTTPS</h3>
        
        <div className="code-block">
          <div className="code-header">
            <span>Extraer datos de tráfico web</span>
            <button 
              className="copy-button"
              onClick={() => handleCopy('Follow TCP Stream\nExport HTTP objects\nStatistics > HTTP > Requests', 'code5')}
            >
              {copied === 'code5' ? '✅ Copiado!' : '📋 Copiar'}
            </button>
          </div>
          <pre><code>
{`# TÉCNICAS PARA ANALIZAR TRÁFICO WEB:

# 1. FOLLOW TCP STREAM (MUY ÚTIL):
#    - Click derecho paquete HTTP > Follow > TCP Stream
#    - Muestra conversación completa cliente-servidor
#    - Colores: Rojo (cliente → servidor), Azul (respuesta)
#    - Permite ver headers, cookies, parámetros, respuestas

# 2. EXPORTAR OBJETOS HTTP:
#    - File > Export Objects > HTTP
#    - Lista todos archivos transferidos: HTML, JS, CSS, imágenes, PDFs
#    - Puedes guardar archivos individuales para análisis

# 3. BUSCAR CREDENCIALES:
http.request.method == "POST"
# Luego examinar cada POST para buscar:
#   - username=admin&password=secret
#   - Authorization: Basic headers
#   - Cookie: session= tokens

# 4. ANALIZAR COOKIES:
#    Filtro: http.cookie
#    Buscar: sessionid, token, auth, jwt
#    Exportar: File > Export Packet Dissections > As JSON
#    Luego procesar cookies con scripts

# 5. DETECTAR VULNERABILIDADES:

# SQL Injection attempts:
http.request.uri contains "%27"     # Comilla simple encoded
http.request.uri contains "union"   # UNION SQLi
http.request.uri contains "select"  # SELECT statements

# XSS attempts:
http.request.uri contains "<script"
http contains "alert("
http.request.uri contains "onmouseover"

# Directory traversal:
http.request.uri contains ".."
http.request.uri contains "../etc/passwd"

# LFI/RFI:
http.request.uri contains "include="
http.request.uri contains "file="
http.request.uri contains "page="

# 6. TLS/HTTPS ANALYSIS:
#    Para HTTPS, solo ves encrypted data
#    Pero puedes analizar:
tls.handshake.type == 1      # Client Hello
tls.handshake.type == 2      # Server Hello
tls.handshake.extensions_server_name  # SNI (Server Name Indication)

# Para decrypt HTTPS necesitas:
# 1. Private key del servidor (raro)
# 2. O configurar browser para exportar session keys
#    (SSLKEYLOGFILE environment variable)

# 7. ESTADÍSTICAS HTTP:
#    Statistics > HTTP > Requests
#    Muestra: métodos, hosts, URIs, user-agents
#    Útil para entender patrones de aplicación

# EJEMPLO PRÁCTICO:
# 1. Capturar: sudo tshark -i eth0 -f "tcp port 80" -w http.pcap
# 2. Abrir en Wireshark
# 3. Filtro: http.request.method == "POST"
# 4. Follow TCP Stream en cada POST
# 5. Buscar: password, passwd, pwd, secret, key`}
          </code></pre>
        </div>

        <h3>2. Análisis DNS para Reconocimiento</h3>
        
        <div className="code-block">
          <div className="code-header">
            <span>DNS como herramienta de pentesting</span>
            <button 
              className="copy-button"
              onClick={() => handleCopy('Statistics > DNS\nFilter: dns\nDetect DNS tunneling: long subdomains', 'code6')}
            >
              {copied === 'code6' ? '✅ Copiado!' : '📋 Copiar'}
            </button>
          </div>
          <pre><code>
{`# DNS ES ORO PARA PENTESTERS:

# 1. RECONOCIMIENTO PASIVO:
#    Capturar tráfico DNS revela:
#    - Dominios internos de la empresa
#    - Servidores (mail, web, db, etc.)
#    - Subdominios no documentados
#    - Servicios cloud (aws, azure, google)

# Filtros útiles:
dns
dns.flags.response == 0      # Solo queries
dns.flags.response == 1      # Solo respuestas
dns.qry.type == 1            # A records (IPv4)
dns.qry.type == 28           # AAAA records (IPv6)

# 2. DETECTAR SUBDOMINIOS:
#    Statistics > DNS
#    Agrupa por: "Request In:"
#    Revela todos los subdominios consultados

# 3. DNS TUNNELING DETECTION:
#    Técnica para exfiltrar datos o C2 mediante DNS
#    Indicadores:

#    a) Subdominios muy largos:
dns.qry.name.len > 50
#    Ejemplo: d4t4.verylongencodedstring.evil.com

#    b) Muchas consultas TXT records:
dns.qry.type == 16           # TXT records
#    (Común en DNS tunneling tools)

#    c) Alta frecuencia DNS a dominios extraños:
#    Statistics > Conversations > IPv4
#    Ordenar por packets o bytes
#    Buscar mucho tráfico DNS a un dominio

#    d) Consultas a dominios generados:
dns.qry.name matches "[a-z0-9]{20,}\\."
#    Subdominios con strings random largos

# 4. DETECTAR DATA EXFILTRATION:
#    Data encoded en subdominios:
#    Ejemplo: ZG9jdW1lbnQuY29va2ll.b64.evil.com
#    (Base64 encoded data)

# 5. DNSSEC ANALYSIS:
dns.flags.checkdisable == 1  # DNSSEC disabled
#    Vulnerabilidad si está deshabilitado

# 6. CACHE POISONING DETECTION:
#    Buscar múltiples respuestas para misma query
dns.qry.name == "www.target.com"
#    Ver si hay respuestas conflictivas

# 7. SCRIPT PARA ANALIZAR DNS:
# Guardar como: analyze_dns.py
#!/usr/bin/env python3
from scapy.all import rdpcap, DNSQR, DNSRR
import collections

packets = rdpcap('captura.pcap')
domains = collections.Counter()

for pkt in packets:
    if pkt.haslayer(DNSQR):
        domain = pkt[DNSQR].qname.decode('utf-8').rstrip('.')
        domains[domain] += 1

print("Top 20 dominios consultados:")
for domain, count in domains.most_common(20):
    print(f"{count:5d} {domain}")

# Uso: python3 analyze_dns.py`}
          </code></pre>
        </div>

        <h2>Detección de Ataques y Malware</h2>

        <h3>1. Detectar Escaneo de Puertos y Reconocimiento</h3>
        
        <div className="code-block">
          <div className="code-header">
            <span>Firmas de escaneo de red</span>
            <button 
              className="copy-button"
              onClick={() => handleCopy('tcp.flags.syn==1 and tcp.flags.ack==0\ntcp.flags==0x29\ntcp.analysis.flags && !tcp.analysis.ack_rtt', 'code7')}
            >
              {copied === 'code7' ? '✅ Copiado!' : '📋 Copiar'}
            </button>
          </div>
          <pre><code>
{`# DETECTAR ESCANEO DE PUERTOS:

# 1. SYN SCAN (nmap -sS):
#    Muchos SYN a diferentes puertos, pocos SYN-ACK de vuelta
tcp.flags.syn == 1 && tcp.flags.ack == 0
# Luego: Statistics > Endpoints > TCP
# Ordenar por puertos destino
# Ver si una IP escanea muchos puertos en otra IP

# 2. CONNECT SCAN (nmap -sT):
#    Completa 3-way handshake
#    Buscar muchas conexiones completas rápidas
tcp.flags.syn == 1 && tcp.flags.ack == 0 && tcp.window_size <= 1024
# Windows size pequeño es típico de scanners

# 3. NULL SCAN (nmap -sN):
tcp.flags == 0x00  # No flags set

# 4. FIN SCAN (nmap -sF):
tcp.flags.fin == 1 && tcp.flags.syn == 0 && tcp.flags.ack == 0

# 5. XMAS SCAN (nmap -sX):
tcp.flags.fin == 1 && tcp.flags.urg == 1 && tcp.flags.push == 1

# 6. UDP SCAN (nmap -sU):
#    Muchos UDP packets a diferentes puertos
udp.length > 0
# Ver endpoints UDP

# 7. OS FINGERPRINTING (nmap -O):
#    Paquetes con opciones TCP específicas
tcp.options.mss_val
tcp.options.wscale.val
# Nmap usa combinaciones específicas

# 8. VERSION DETECTION (nmap -sV):
#    Conexiones a servicios seguido de banners
tcp contains "SSH-2.0"
tcp contains "220"
tcp contains "HTTP/1.1"

# 9. SCRIPT SCANNING (nmap --script):
#    Patrones de payloads específicos
tcp contains "GET / HTTP/1.0"
tcp contains "OPTIONS / HTTP/1.0"

# DETECTAR HERRAMIENTAS ESPECÍFICAS:

# Metasploit payloads:
tcp contains "meterpreter"
tcp contains "MSF"

# Nessus scans:
tcp contains "Nessus"
tcp contains "Tenable"

# SQLmap:
http.request.uri contains "AND"
http.request.uri contains "OR"
http.request.uri contains "SELECT"

# Nikto:
http.request.uri contains "nikto"
http contains "Nikto"

# HYDRA (brute force):
# Muchos login attempts rápidos
# Patrón: POST a login page con diferentes credentials

# EJEMPLO: DETECTAR NMAP SYN SCAN
# Filtro Wireshark:
(tcp.flags.syn == 1 && tcp.flags.ack == 0) && (tcp.window_size <= 1024)
# Luego:
# Statistics > Conversations > IPv4
# Ordenar por Packets A→B
# Si una IP tiene muchos packets a otra IP en muchos puertos = SCAN

# CREAR REGLA SURICATA/SNORT BASADA EN WIRESHARK:
# Basado en análisis, crear regla IDS:
alert tcp $EXTERNAL_NET any -> $HOME_NET any \
(msg:"NMAP SYN Scan detected"; \
flags:S; \
threshold: type threshold, track by_src, count 50, seconds 10; \
sid:1000001; rev:1;)
`}
          </code></pre>
        </div>

        <h3>2. Detectar Malware y C2 Communications</h3>
        
        <div className="code-block">
          <div className="code-header">
            <span>Indicadores de Compromiso (IOCs)</span>
            <button 
              className="copy-button"
              onClick={() => handleCopy('beaconing traffic\nunusual ports\nencoded data\nDGA domains', 'code8')}
            >
              {copied === 'code8' ? '✅ Copiado!' : '📋 Copiar'}
            </button>
          </div>
<pre><code>
{`# DETECTAR COMANDO Y CONTROL (C2):

# 1. BEACONING TRAFFIC:
#    Tráfico periódico desde infected host a C2
#    Ejemplo: cada 60 segundos HTTP POST
#    Detectable con:
#    Statistics > IO Graph
#    Ver picos regulares

# 2. PUERTOS NO ESTÁNDAR:
#    Servicios en puertos raros
tcp.dstport > 49151  # Puertos dinámicos/privados
tcp.dstport == 4444  # Common Metasploit port
tcp.dstport == 8080  # Common alternative HTTP
tcp.dstport == 31337 # Elite port (backdoors)

# 3. HTTP C2 PATTERNS:
#    User-Agent strings sospechosas:
http.user_agent contains "python"
http.user_agent contains "curl"
http.user_agent contains "Mozilla/4.0"  # Generic UA

#    URI patterns:
http.request.uri contains "/feed"
http.request.uri contains "/poll"
http.request.uri contains "/submit"
http.request.uri contains "/report"

#    Headers específicos:
http contains "X-C2"  # Custom C2 headers
http contains "Cookie: session="  # Pero muy largo/encoded

# 4. DNS C2 (Domain Generation Algorithms):
#    DGA = dominios generados algorítmicamente
dns.qry.name matches "[a-z]{12,}\\.[a-z]{2,3}"
#    Subdominios largos con caracteres random

# 5. ENCODED DATA TRAFFIC:
#    Base64 en tráfico:
tcp contains "/"
tcp contains "=="  # Base64 padding
tcp matches "[A-Za-z0-9+/]{20,}={0,2}"

# 6. SSL/TLS ANOMALIES:
#    Certificados autofirmados:
tls.handshake.certificate
#    Verificar si certificate es de CA conocida
#    O si tiene nombres extraños

# 7. ICMP TUNNELING:
#    Data exfiltrada via ping
icmp
#    Buscar ICMP packets grandes (>64 bytes)
#    O ICMP con data encoded

# 8. REVERSE SHELLS:
#    Conexiones salientes con shells
tcp contains "/bin/bash"
tcp contains "/bin/sh"
tcp contains "bash -i"
tcp contains "python -c"

# 9. RANSOMWARE INDICATORS:
#    Mucho tráfico SMB antes de cifrado
#    Conexiones a TOR nodes
#    Files con extensiones .locked, .encrypted, .crypted

# 10. BOTNET DETECTION:
#     Muchas conexiones desde múltiples hosts internos
#     al mismo destino externo
#     Statistics > Conversations
#     Buscar patrones

# HERRAMIENTAS PARA ANÁLISIS MALWARE:

# 1. Wireshark con filtros
# 2. NetworkMiner: Extrae archivos, credenciales
# 3. CapLoader: Análisis rápido grandes PCAPs
# 4. Brim: Wireshark + Zed + SIEM-like
# 5. Moloch: Large scale PCAP analysis

# EJEMPLO: DETECTAR METASPLOIT PAYLOAD
# Filtro:
tcp contains "meterpreter" || tcp contains "payload" || tcp.dstport == 4444

# EJEMPLO: DETECTAR RANSOMWARE SMB TRAFFIC
# Filtro:
smb2 || smb
# Luego buscar:
# - Many file open requests
# - File write patterns
# - Encryption-related strings`}
          </code></pre>
        </div>

        <h2>Técnicas Avanzadas de Análisis</h2>

        <h3>1. Análisis Forense Post-Incidente</h3>
        
        <div className="code-block">
          <div className="code-header">
            <span>Procedimiento forense con Wireshark</span>
            <button 
              className="copy-button"
              onClick={() => handleCopy('timeline analysis\nfile carving\nsession reconstruction\nIOC extraction', 'code9')}
            >
              {copied === 'code9' ? '✅ Copiado!' : '📋 Copiar'}
            </button>
          </div>
<pre><code>
{`# PROCESO FORENSE COMPLETO:

# 1. CAPTURAR EVIDENCIA:
#    Usar tcpdump para captura completa:
sudo tcpdump -i any -s 0 -w incident_$(date +%Y%m%d_%H%M%S).pcap
#    -i any: Todas interfaces
#    -s 0: Snapshot length 0 (captura completa)
#    -w: Write to file

# 2. TIMELINE ANALYSIS:
#    Wireshark: Statistics > Capture File Properties
#    Ver: First packet, Last packet, Duration
#    Luego: View > Time Display Format > UTC Date and Time

# 3. FILTRAR POR TIEMPO:
frame.time >= "2024-01-15 14:30:00" && frame.time <= "2024-01-15 15:00:00"

# 4. IDENTIFICAR HOSTS INVOLUCRADOS:
#    Statistics > Endpoints
#    Ver todas IPs, MACs
#    Exportar a CSV: File > Export Packet Dissections > As CSV

# 5. RECONSTRUIR SESIONES:
#    Statistics > Conversations
#    Ver qué hosts hablan con quién
#    Duración, bytes transferidos

# 6. FILE CARVING:
#    Extraer archivos transferidos:
#    - HTTP: File > Export Objects > HTTP
#    - FTP: Buscar FTP-DATA packets
#    - SMB: Buscar archivos transferidos
#    - Email attachments: SMTP con archivos

# 7. EXTRACT IOCS (Indicators of Compromise):
#    a) IPs maliciosas:
Statistics > Endpoints > IPv4
#    b) Dominios maliciosos:
Statistics > DNS
#    c) Hash de archivos maliciosos:
#        Extraer archivo, calcular MD5/SHA256
#    d) User-Agents maliciosos:
Statistics > HTTP > Requests

# 8. CREAR LINEA DE TIEMPO DEL ATAQUE:
#    Filtro por IP atacante:
ip.addr == 192.168.1.100
#    Luego File > Export Packet Dissections > As CSV
#    Columnas: Time, Source, Destination, Protocol, Info

# 9. BUSCAR EVIDENCIA DE LATERAL MOVEMENT:
#    a) SMB desde host comprometido:
smb2 && ip.src == 192.168.1.100
#    b) RDP connections:
tcp.port == 3389
#    c) SSH desde host comprometido:
ssh && ip.src == 192.168.1.100
#    d) WMI/DCOM (Windows Management):
tcp.port == 135 || tcp.port == 445

# 10. DETECTAR DATA EXFILTRATION:
#     Buscar grandes transferencias:
frame.len > 1000
#     Statistics > Conversations > Bytes A→B
#     Buscar mucho tráfico desde interno a externo

# HERRAMIENTAS COMPLEMENTARIAS:

# 1. tcpdump: Captura desde terminal
# 2. tshark: Wireshark CLI
# 3. ngrep: grep para tráfico de red
# 4. tcpreplay: Replay PCAPs para testing
# 5. NetworkMiner: GUI alternativa
# 6. CapAnalysis: Análisis web-based

# EJEMPLO COMANDOS TSHARK FORENSE:

# Extraer URLs visitadas:
tshark -r incident.pcap -Y http -T fields -e http.request.full_uri | sort | uniq

# Extraer dominios DNS:
tshark -r incident.pcap -Y dns -T fields -e dns.qry.name | sort | uniq

# Extraer credenciales HTTP Basic Auth:
tshark -r incident.pcap -Y 'http.authbasic' -T fields -e http.authbasic

# Contar paquetes por protocolo:
tshark -r incident.pcap -z io,phs

# Timeline de actividad por IP:
tshark -r incident.pcap -Y 'ip.addr==192.168.1.100' -T fields -e frame.time -e ip.dst`}
          </code></pre>
        </div>

        <h3>2. Scripting y Automatización</h3>
        
        <div className="code-block">
          <div className="code-header">
            <span>Automatizar análisis con Python</span>
            <button 
              className="copy-button"
              onClick={() => handleCopy('from scapy.all import *\nimport pyshark\nfrom pcapfile import savefile', 'code10')}
            >
              {copied === 'code10' ? '✅ Copiado!' : '📋 Copiar'}
            </button>
          </div>
<pre><code>
{`# ANÁLISIS AUTOMATIZADO CON PYTHON:

# OPCIÓN 1: SCAPY (muy poderoso)
from scapy.all import *
import collections

def analyze_pcap(pcap_file):
    """Análisis básico de PCAP"""
    packets = rdpcap(pcap_file)
    
    print(f"Total packets: {len(packets)}")
    
    # Contar por protocolo
    protocols = collections.Counter()
    for pkt in packets:
        if pkt.haslayer(TCP):
            protocols['TCP'] += 1
        elif pkt.haslayer(UDP):
            protocols['UDP'] += 1
        elif pkt.haslayer(ICMP):
            protocols['ICMP'] += 1
        elif pkt.haslayer(ARP):
            protocols['ARP'] += 1
    
    print("\\nProtocol distribution:")
    for proto, count in protocols.items():
        print(f"  {proto}: {count}")
    
    # Extraer HTTP requests
    print("\\nHTTP GET requests:")
    for pkt in packets:
        if pkt.haslayer(TCP) and pkt.haslayer(Raw):
            payload = str(pkt[Raw].load)
            if 'GET ' in payload:
                # Extraer URL
                lines = payload.split('\\n')
                for line in lines:
                    if line.startswith('GET '):
                        print(f"  {line.strip()}")
                        break

# OPCIÓN 2: PYSHARK (wrapper de tshark)
import pyshark

def pyshark_analysis(pcap_file):
    cap = pyshark.FileCapture(pcap_file)
    
    suspicious_ips = set()
    
    for packet in cap:
        try:
            # Buscar SQL injection attempts
            if hasattr(packet, 'http') and hasattr(packet.http, 'request_uri'):
                uri = packet.http.request_uri
                if '%27' in uri or 'union' in uri.lower():
                    print(f"[!] SQLi attempt: {uri}")
                    if hasattr(packet, 'ip'):
                        suspicious_ips.add(packet.ip.src)
            
            # Buscar scan de puertos
            if hasattr(packet, 'tcp'):
                if packet.tcp.flags_syn == '1' and packet.tcp.flags_ack == '0':
                    if int(packet.tcp.window_size) < 1024:
                        print(f"[!] Possible port scan from {packet.ip.src}")
                        suspicious_ips.add(packet.ip.src)
                        
        except AttributeError:
            continue
    
    print(f"\\nSuspicious IPs found: {suspicious_ips}")

# OPCIÓN 3: PCAPFILE (puro Python, lento para grandes)
from pcapfile import savefile

def simple_pcap_analysis(pcap_file):
    with open(pcap_file, 'rb') as f:
        capfile = savefile.load_savefile(f, verbose=True)
    
    print(f"Packets: {len(capfile.packets)}")
    
    # Análisis simple
    for i, pkt in enumerate(capfile.packets[:10]):  # Solo primeros 10
        print(f"Packet {i}: {len(pkt.raw())} bytes")

# OPCIÓN 4: dpkt (eficiente)
import dpkt
import socket

def dpkt_analysis(pcap_file):
    with open(pcap_file, 'rb') as f:
        pcap = dpkt.pcap.Reader(f)
        
        conn_counts = collections.defaultdict(int)
        
        for ts, buf in pcap:
            eth = dpkt.ethernet.Ethernet(buf)
            
            if isinstance(eth.data, dpkt.ip.IP):
                ip = eth.data
                src = socket.inet_ntoa(ip.src)
                dst = socket.inet_ntoa(ip.dst)
                
                conn_key = f"{src} -> {dst}"
                conn_counts[conn_key] += 1
                
                # Check for HTTP
                if isinstance(ip.data, dpkt.tcp.TCP):
                    tcp = ip.data
                    if tcp.dport == 80 and len(tcp.data) > 0:
                        try:
                            http = dpkt.http.Request(tcp.data)
                            print(f"HTTP {http.method} {http.uri} from {src}")
                        except:
                            pass
        
        print("\\nTop connections:")
        for conn, count in sorted(conn_counts.items(), key=lambda x: x[1], reverse=True)[:10]:
            print(f"  {count:6d} {conn}")

# EJECUTAR ANÁLISIS:
if __name__ == "__main__":
    analyze_pcap('capture.pcap')
    # pyshark_analysis('capture.pcap')
    # dpkt_analysis('capture.pcap')

# INTEGRAR CON OTROS TOOLS:
# - Exportar a ELK stack para dashboards
# - Enviar alerts a Slack/Telegram
# - Integrar con VirusTotal API
# - Correlacionar con logs de sistema`}
          </code></pre>
        </div>

        <h2>Laboratorios Prácticos y Recursos</h2>

        <div className="tip-box">
          <strong>🔬 LABS PRÁCTICOS:</strong>
          <ul>
            <li><strong>Wireshark University:</strong> Tutoriales y ejercicios oficiales</li>
            <li><strong>Malware-Traffic-Analysis.net:</strong> PCAPs reales de malware</li>
            <li><strong>Honeynet Project Challenges:</strong> PCAPs de ataques reales</li>
            <li><strong>TryHackMe Wireshark Rooms:</strong> "Wireshark 101", "Volatility"</li>
            <li><strong>HackTheBox PCAP Challenges:</strong> Retos forenses</li>
            <li><strong>SANS SEC503 Labs:</strong> PCAPs de entrenamiento (avanzado)</li>
          </ul>
        </div>

        <h3>Ejercicio Práctico: Analizar Ataque Real</h3>
        
        <div className="code-block">
          <div className="code-header">
            <span>Step-by-step análisis forense</span>
            <button 
              className="copy-button"
              onClick={() => handleCopy('1. Download pcap\n2. Identify malicious IP\n3. Trace attack steps\n4. Extract IOCs', 'code11')}
            >
              {copied === 'code11' ? '✅ Copiado!' : '📋 Copiar'}
            </button>
          </div>
          <pre><code>
{`# EJERCICIO: ANALIZAR ATAQUE WEB

# 1. DESCARGAR PCAP DE PRÁCTICA:
wget https://malware-traffic-analysis.net/2023/10/16/2023-10-16-traffic-analysis-exercise.pcap.zip
unzip 2023-10-16-traffic-analysis-exercise.pcap.zip

# 2. ANÁLISIS INICIAL:
# Abrir en Wireshark
# Statistics > Capture File Properties
# - Duración: 5 minutos
# - Packets: ~10,000

# 3. IDENTIFICAR HOSTS:
Statistics > Endpoints
# Ver IPs:
# - 192.168.1.100 (Víctima Windows)
# - 192.168.1.1   (Gateway)
# - 203.0.113.5   (Atacante externo)

# 4. FILTRAR TRÁFICO ATACANTE:
ip.addr == 203.0.113.5

# 5. ANALIZAR ATAQUE PASO A PASO:

# a) Reconocimiento inicial:
# Buscar scan:
tcp.flags.syn == 1 && ip.src == 203.0.113.5
# Resultado: SYN scan a puertos 22, 80, 443, 8080

# b) Ataque al puerto 80:
# Filtro:
ip.addr == 203.0.113.5 && tcp.port == 80
# Follow TCP Stream
# Ver: SQL injection attempts en login.php

# c) Successful exploitation:
# Buscar respuesta diferente (probable 200 OK con data)
http.response.code == 200 && ip.src == 192.168.1.100

# d) Reverse shell:
# Buscar conexión saliente desde víctima:
ip.src == 192.168.1.100 && tcp.dstport > 40000
# Follow TCP Stream
# Ver: /bin/bash command execution

# e) Data exfiltration:
# Buscar transferencias grandes:
ip.src == 192.168.1.100 && frame.len > 1000
# Ver archivos transferidos (posible /etc/passwd, database dumps)

# 6. EXTRACT IOCS:

# IPs maliciosas:
echo "203.0.113.5" > iocs.txt

# Dominios:
tshark -r attack.pcap -Y dns -T fields -e dns.qry.name | sort | uniq
# Añadir dominios sospechosos a iocs.txt

# User-Agents:
tshark -r attack.pcap -Y http -T fields -e http.user_agent | sort | uniq
# Buscar UAs anómalos

# Payloads específicos:
# Extraer strings de paquetes:
tshark -r attack.pcap -Y 'tcp contains "cmd"' -V | grep "cmd="

# 7. CREAR REPORTE:
# - Timeline del ataque
# - TTPs (Tactics, Techniques, Procedures)
# - IOCs extraídos
# - Recomendaciones de mitigación

# 8. MITIGACIONES SUGERIDAS:
# - WAF para SQL injection
# - Rate limiting en login
# - EDR para detectar reverse shells
# - Network segmentation
# - Log monitoring

# RECURSOS ADICIONALES PCAPs:
# - https://www.netresec.com/?page=PcapFiles
# - https://github.com/juliocesarfort/public-pcaps
# - https://www.botconf.eu/botnets-pcaps/
# - https://cs.awh.dk/rt/ (Ransomware PCAPs)`}
          </code></pre>
        </div>

        <div className="note-box">
          <strong>🚀 CONSEJOS FINALES:</strong>
          <ul>
            <li><strong>Practica diariamente:</strong> Analiza tráfico de tu propia red</li>
            <li><strong>Aprende BPF a profundidad:</strong> Es la base de muchos IDS/IPS</li>
            <li><strong>Certifícate:</strong> Wireshark Certified Network Analyst (WCNA)</li>
            <li><strong>Automatiza:</strong> Crea scripts para análisis repetitivo</li>
            <li><strong>Colabora:</strong> Comparte PCAPs y técnicas con la comunidad</li>
            <li><strong>Mantente actualizado:</strong> Nuevos protocolos, nuevas técnicas de ataque</li>
          </ul>
        </div>

      </main>

      <footer className="tutorial-navigation">
        <a href="/hackademy/burp-suite" className="nav-button prev">
          ← Burp Suite Masterclass
        </a>
        <a href="/hackademy/owasp-top10" className="nav-button next">
          OWASP Top 10 2024 →
        </a>
      </footer>
    </div>
  );
};

export default Wireshark;
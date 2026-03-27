// frontend/src/components/Hackademy/pages/DigitalForensics.jsx
import React, { useState } from 'react';
import './pages.css';

const DigitalForensics = () => {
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
          <a href="/hackademy">Hackademy</a> &gt; Forensics &gt; Autopsy
        </div>
        <h1 className="tutorial-title">Forensics Básico con Autopsy</h1>
        <p className="tutorial-subtitle">
          Análisis forense digital de discos, memorias y evidencias con herramientas open source
        </p>
        <div className="tutorial-meta">
          <span>🕒 10 min lectura</span>
          <span>👤 @y3rm4n</span>
          <span>🏷️ Forensics, Investigación, Análisis, Evidencia Digital</span>
        </div>
      </header>

      <main className="tutorial-content">
        
        <div className="note-box">
          <strong>🔍 Digital Forensics:</strong> 
          Proceso de preservación, identificación, extracción y documentación de evidencia digital. 
          Autopsy es la herramienta GUI más popular para análisis forense open source.
        </div>

        <h2>Instalación de Autopsy</h2>

        <div className="code-block">
          <div className="code-header">
            <span>Instalar Autopsy en diferentes sistemas</span>
            <button 
              className="copy-button"
              onClick={() => handleCopy('sudo apt install autopsy\n# O descargar de https://www.sleuthkit.org/autopsy/', 'code1')}
            >
              {copied === 'code1' ? '✅ Copiado!' : '📋 Copiar'}
            </button>
          </div>
          <pre><code>
{`# KALI / DEBIAN:
sudo apt update
sudo apt install autopsy

# WINDOWS:
# 1. Descargar de https://www.sleuthkit.org/autopsy/
# 2. Instalar Java JDK 11+ primero
# 3. Ejecutar instalador

# macOS:
brew install autopsy
# O descargar versión .dmg

# Verificar instalación:
autopsy --version
# Iniciar:
autopsy`}
          </code></pre>
        </div>

        <h2>Flujo de Trabajo Forense</h2>

        <div className="tutorial-table">
          <table>
            <thead>
              <tr>
                <th>Fase</th>
                <th>Descripción</th>
                <th>Herramientas</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>1. Adquisición</strong></td>
                <td>Crear imagen forense</td>
                <td>dd, FTK Imager, dc3dd</td>
              </tr>
              <tr>
                <td><strong>2. Preservación</strong></td>
                <td>Calcular hashes, write-block</td>
                <td>md5sum, sha256sum</td>
              </tr>
              <tr>
                <td><strong>3. Análisis</strong></td>
                <td>Examinar evidencia</td>
                <td>Autopsy, strings, grep</td>
              </tr>
              <tr>
                <td><strong>4. Reporte</strong></td>
                <td>Documentar hallazgos</td>
                <td>Reportes Autopsy</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2>Crear Imagen Forense</h2>

        <h3>1. Usando dd (Linux)</h3>
        
        <div className="code-block">
          <div className="code-header">
            <span>Crear imagen bit-by-bit</span>
            <button 
              className="copy-button"
              onClick={() => handleCopy('sudo dd if=/dev/sda of=disk.img bs=4M status=progress\nmd5sum disk.img > disk.img.md5', 'code2')}
            >
              {copied === 'code2' ? '✅ Copiado!' : '📋 Copiar'}
            </button>
          </div>
          <pre><code>
{`# 1. Identificar dispositivo
sudo fdisk -l
# Ejemplo: /dev/sda (disco a analizar)

# 2. Crear imagen forense
sudo dd if=/dev/sda of=disk.img bs=4M status=progress

# Opciones:
# if = input file (disco fuente)
# of = output file (imagen)
# bs = block size (4MB recomendado)
# status = mostrar progreso

# 3. Calcular hash (para integridad)
md5sum disk.img > disk.img.md5
sha256sum disk.img > disk.img.sha256

# 4. Verificar más tarde
md5sum -c disk.img.md5

# Alternativa: dc3dd (mejor para forense)
sudo dc3dd if=/dev/sda of=disk.img hash=md5 hash=sha256 log=dc3dd.log`}
          </code></pre>
        </div>

        <h3>2. FTK Imager (Windows)</h3>
        
        <div className="code-block">
          <div className="code-header">
            <span>Imágenes en Windows</span>
            <button 
              className="copy-button"
              onClick={() => handleCopy('# FTK Imager GUI\n# File → Create Disk Image\n# Seleccionar tipo: Raw (dd) o E01', 'code3')}
            >
              {copied === 'code3' ? '✅ Copiado!' : '📋 Copiar'}
            </button>
          </div>
          <pre><code>
{`# FTK IMAGER (Windows GUI):
1. File → Create Disk Image
2. Seleccionar fuente: Physical Drive
3. Seleccionar destino y nombre
4. Formato de imagen:
   - Raw (dd) → Universal, rápido
   - E01 (Expert Witness) → Comprimido, checksums
5. Añadir case information
6. Calcular hashes (MD5, SHA1)
7. Iniciar adquisición

# TIPOS DE IMÁGENES:
- RAW (dd): Bit-by-bit, sin compresión
- E01: Comprimido, con metadatos y hashes
- AFF: Advanced Forensic Format
- VMDK: Virtual Machine Disk

# REGLA DE ORO:
NUNCA trabajar sobre evidencia original
SIEMPRE usar imágenes forenses`}
          </code></pre>
        </div>

        <h2>Análisis con Autopsy</h2>

        <div className="code-block">
          <div className="code-header">
            <span>Primeros pasos en Autopsy</span>
            <button 
              className="copy-button"
              onClick={() => handleCopy('# 1. New Case\n# 2. Add Data Source (imagen)\n# 3. Configure ingest modules\n# 4. Analyze results', 'code4')}
            >
              {copied === 'code4' ? '✅ Copiado!' : '📋 Copiar'}
            </button>
          </div>
<pre><code>
{`# PASOS EN AUTOPSY:

1. CREAR NUEVO CASE
   - Case Name: Investigation_001
   - Base Directory: /forensics/cases/
   - Case Type: Single-user

2. AÑADIR DATA SOURCE
   - Seleccionar imagen: disk.img o /dev/sda
   - Timezone: Ajustar según evidencia
   - Hash calculation: MD5, SHA1, SHA256

3. CONFIGURAR INGEST MODULES
   - File Type Detection: Identificar tipos archivo
   - Hash Lookup: NSRL (known files)
   - Email Parser: Extraer emails
   - EXIF Parser: Metadatos imágenes
   - Keyword Search: Buscar términos
   - Web Artifacts: Historial navegación

4. ANALIZAR RESULTADOS
   - Data Sources: Ver todas fuentes
   - Views: Archivos por tipo, tamaño, etc.
   - Results: Hallazgos automáticos
   - Tags: Marcar evidencias importantes`}
</code></pre>
        </div>

        <h2>Módulos Clave de Autopsy</h2>

        <div className="tutorial-table">
          <table>
            <thead>
              <tr>
                <th>Módulo</th>
                <th>Función</th>
                <th>Ejemplo Hallazgo</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>File Type</strong></td>
                <td>Identificar tipos reales</td>
                <td>PDF disfrazado como .txt</td>
              </tr>
              <tr>
                <td><strong>Hash Lookup</strong></td>
                <td>Filtrar archivos conocidos</td>
                <td>System files ignorados</td>
              </tr>
              <tr>
                <td><strong>Keyword Search</strong></td>
                <td>Buscar términos</td>
                <td>"confidential", "password"</td>
              </tr>
              <tr>
                <td><strong>EXIF Parser</strong></td>
                <td>Metadatos imágenes</td>
                <td>GPS coordinates, camera model</td>
              </tr>
              <tr>
                <td><strong>Email Parser</strong></td>
                <td>Extraer correos</td>
                <td>.pst, .mbox, .eml files</td>
              </tr>
              <tr>
                <td><strong>Web Artifacts</strong></td>
                <td>Historial navegación</td>
                <td>Chrome, Firefox, Edge data</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2>Análisis Manual Complementario</h2>

        <h3>1. Strings y Grep</h3>
        
        <div className="code-block">
          <div className="code-header">
            <span>Búsqueda de texto en imágenes</span>
            <button 
              className="copy-button"
              onClick={() => handleCopy('strings disk.img | grep -i "password\\|secret"\nforemost -t all -i disk.img -o output/', 'code5')}
            >
              {copied === 'code5' ? '✅ Copiado!' : '📋 Copiar'}
            </button>
          </div>
          <pre><code>
{`# 1. STRINGS - Extraer texto legible
strings disk.img > all_strings.txt
strings -n 8 disk.img > min8_strings.txt  # mínimo 8 chars

# Buscar patrones específicos
strings disk.img | grep -i "password\\|secret\\|confidential"
strings disk.img | grep -E "[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}"
strings disk.img | grep -E "\\b\\d{1,3}\\.\\d{1,3}\\.\\d{1,3}\\.\\d{1,3}\\b"

# 2. GREP en imagen completa
grep -a -b "search_term" disk.img
# -a = tratar como texto
# -b = mostrar byte offset

# 3. FOREMOST - File carving
foremost -t all -i disk.img -o output/
# Recupera archivos borrados:
# -t jpg,pdf,doc (tipos específicos)
# -i input image
# -o output directory`}
          </code></pre>
        </div>

        <h3>2. Timeline Analysis</h3>
        
        <div className="code-block">
          <div className="code-header">
            <span>Análisis temporal</span>
            <button 
              className="copy-button"
              onClick={() => handleCopy('fls -r -m / disk.img > timeline.body\nmactime -b timeline.body -d > timeline.csv', 'code6')}
            >
              {copied === 'code6' ? '✅ Copiado!' : '📋 Copiar'}
            </button>
          </div>
          <pre><code>
{`# TIMELINE FORENSE (actividad temporal)

# 1. Listar archivos con timestamps
fls -r -m / disk.img > timeline.body
# -r = recursive
# -m = mactime output format  
# / = root directory

# 2. Crear timeline
mactime -b timeline.body -d > timeline.csv
# -b = body file input
# -d = CSV output

# 3. Filtrar por fecha
grep "2024-01-15" timeline.csv > jan15_activity.csv

# 4. MAC times explicados:
# mtime: Modified (contenido cambiado)
# atime: Accessed (último acceso)
# ctime: Changed (metadata cambiada)
# crtime: Created (solo algunos filesystems)

# EJEMPLO timeline entry:
0|/home/user/document.txt|1000|1000|1648|r/rrwxrwxrwx|0|0|1651234567|1651234567|1651234567|1651234567`}
          </code></pre>
        </div>

        <h2>Análisis de Memoria (RAM)</h2>

        <div className="code-block">
          <div className="code-header">
            <span>Volatility Framework básico</span>
            <button 
              className="copy-button"
              onClick={() => handleCopy('volatility -f memory.dmp imageinfo\nvolatility -f memory.dmp --profile=Win7SP1x64 pslist', 'code7')}
            >
              {copied === 'code7' ? '✅ Copiado!' : '📋 Copiar'}
            </button>
          </div>
<pre><code>
{`# VOLATILITY - Análisis memoria RAM

# 1. Identificar perfil (OS)
volatility -f memory.dmp imageinfo

# 2. Listar procesos
volatility -f memory.dmp --profile=Win7SP1x64 pslist
volatility -f memory.dmp --profile=Win7SP1x64 pstree

# 3. Conexiones de red
volatility -f memory.dmp --profile=Win7SP1x64 netscan
volatility -f memory.dmp --profile=Win7SP1x64 connections

# 4. DLLs cargadas
volatility -f memory.dmp --profile=Win7SP1x64 dlllist -p 1234

# 5. Extraer procesos a disco
volatility -f memory.dmp --profile=Win7SP1x64 procdump -p 1234 -D output/

# 6. Buscar en memoria
volatility -f memory.dmp --profile=Win7SP1x64 filescan
volatility -f memory.dmp --profile=Win7SP1x64 yarascan

# 7. Hash de procesos (para comparar)
volatility -f memory.dmp --profile=Win7SP1x64 hashes`}
</code></pre>
        </div>

        <h2>Ejercicio Práctico CTF</h2>

        <div className="code-block">
          <div className="code-header">
            <span>CTF Forense básico</span>
            <button 
              className="copy-button"
              onClick={() => handleCopy('# 1. Descargar imagen forense\n# 2. Buscar flag en strings\n# 3. Analizar con Autopsy\n# 4. Examinar archivos ocultos', 'code8')}
            >
              {copied === 'code8' ? '✅ Copiado!' : '📋 Copiar'}
            </button>
          </div>
<pre><code>
{`# EJERCICIO CTF FORENSE:

# ESCENARIO: 
# USB encontrado con imagen forense "usb.img"
# Buscar flag con formato: FLAG{...}

# PASO 1: EXAMINAR IMAGEN
fdisk -l usb.img  # Ver particiones
mmls usb.img      # Mostrar layout

# PASO 2: MONTAR IMAGEN
mkdir /mnt/forensic
mount -o ro,loop,offset=$((512*2048)) usb.img /mnt/forensic
# offset = start_sector * sector_size (512)

# PASO 3: BUSCAR FLAG
strings usb.img | grep -i "flag{"
grep -r "FLAG{" /mnt/forensic/

# PASO 4: ARCHIVOS OCULTOS
ls -la /mnt/forensic/  # Ver hidden files
find /mnt/forensic/ -name ".*" -type f  # Todos hidden

# PASO 5: METADATOS
exiftool /mnt/forensic/*.jpg  # Metadatos imágenes
file /mnt/forensic/*          # Tipos reales

# PASO 6: AUTOMÁTICO CON AUTOPSY
# 1. New Case → Add usb.img
# 2. Run ingest modules
# 3. Check Keyword Search hits
# 4. Examine Results tab`}
</code></pre>
        </div>

        <h2>Herramientas Adicionales</h2>

        <div className="tutorial-table">
          <table>
            <thead>
              <tr>
                <th>Categoría</th>
                <th>Herramienta</th>
                <th>Uso</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Imágenes</strong></td>
                <td>dc3dd, Guymager</td>
                <td>Crear imágenes forenses</td>
              </tr>
              <tr>
                <td><strong>File Carving</strong></td>
                <td>foremost, scalpel</td>
                <td>Recuperar archivos borrados</td>
              </tr>
              <tr>
                <td><strong>Memoria</strong></td>
                <td>Volatility, Rekall</td>
                <td>Análisis RAM</td>
              </tr>
              <tr>
                <td><strong>Network</strong></td>
                <td>Wireshark, NetworkMiner</td>
                <td>PCAP analysis</td>
              </tr>
              <tr>
                <td><strong>Móvil</strong></td>
                <td>Autopsy, Cellebrite</td>
                <td>Forensics móvil</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="note-box">
          <strong>📝 PRINCIPIOS FORENSES:</strong>
          <ul>
            <li><strong>Preservar evidencia:</strong> Nunca modificar original</li>
            <li><strong>Documentar todo:</strong> Chain of custody</li>
            <li><strong>Hashes:</strong> Verificar integridad</li>
            <li><strong>Write blockers:</strong> Usar siempre</li>
            <li><strong>Reproducible:</strong> Mismos resultados siempre</li>
            <li><strong>Legal:</strong> Permisos necesarios</li>
          </ul>
        </div>

      </main>

      <footer className="tutorial-navigation">
        <a href="/hackademy/dns-spoofing" className="nav-button prev">
          ← DNS Spoofing y Cache Poisoning
        </a>
        <a href="/hackademy/powershell-exploitation" className="nav-button next">
          Explotación con PowerShell →
        </a>
      </footer>
    </div>
  );
};

export default DigitalForensics;
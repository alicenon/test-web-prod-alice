// frontend/src/components/Hackademy/pages/CTFStrategies.jsx
import React, { useState } from 'react';
import './pages.css';

const CTFStrategies = () => {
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
          <a href="/hackademy">Hackademy</a> &gt; Competencias &gt; Estrategias CTF
        </div>
        <h1 className="tutorial-title">Estrategias y Metodologías CTF - Guía Completa</h1>
        <p className="tutorial-subtitle">
          Guía definitiva de metodologías, herramientas y técnicas para dominar competencias Capture The Flag profesionales
        </p>
        <div className="tutorial-meta">
          <span>🕒 25 min lectura</span>
          <span>👤 @y3rm4n</span>
          <span>🏷️ CTF, Pentesting, Competencias, Ingeniería Inversa, Criptografía</span>
        </div>
      </header>

      <main className="tutorial-content">
        
        <div className="note-box">
          <strong>🏆 CTF PROFESIONAL:</strong> 
          Las competencias Capture The Flag son el estándar de la industria para evaluar 
          habilidades de seguridad ofensiva. Este manual cubre desde principiantes hasta 
          técnicas avanzadas usadas en competencias internacionales como DEFCON CTF.
        </div>

        <h2>Introducción a los CTFs</h2>
        
        <div className="image-container">
          <img 
            src="/ctf.png" 
            alt="Diagrama de metodología CTF - Flujo de trabajo desde reconocimiento hasta envío de flags" 
            style={{ maxWidth: '100%', borderRadius: '8px', border: '1px solid #333' }}
          />
          <p className="image-caption">
            Flujo de trabajo desde reconocimiento hasta envío de flags
          </p>
        </div>

        <h3>Tipos de Competencias CTF</h3>

        <div className="tutorial-table">
          <table>
            <thead>
              <tr>
                <th>Tipo</th>
                <th>Descripción</th>
                <th>Ejemplos</th>
                <th>Dificultad</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Estilo Jeopardy</strong></td>
                <td>Desafíos independientes por categorías</td>
                <td>PicoCTF, HTB Challenges</td>
                <td>Principiante-Avanzado</td>
              </tr>
              <tr>
                <td><strong>Ataque-Defensa</strong></td>
                <td>Equipos atacan/defienden servicios vulnerables</td>
                <td>DEFCON CTF Finals</td>
                <td>Avanzado-Élite</td>
              </tr>
              <tr>
                <td><strong>King of the Hill</strong></td>
                <td>Tomar control de servidores/banderas</td>
                <td>Algunas competiciones universitarias</td>
                <td>Intermedio-Avanzado</td>
              </tr>
              <tr>
                <td><strong>Mixto</strong></td>
                <td>Combinación de varios formatos</td>
                <td>CSAW, PlaidCTF</td>
                <td>Intermedio-Élite</td>
              </tr>
              <tr>
                <td><strong>Red Team vs Blue Team</strong></td>
                <td>Simulación de incidentes reales</td>
                <td>SANS NetWars, CCDC</td>
                <td>Profesional</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2>Categorías de Challenges - Análisis Profundo</h2>

        <div className="tutorial-table">
          <table>
            <thead>
              <tr>
                <th>Categoría</th>
                <th>Sub-Categorías</th>
                <th>Herramientas Esenciales</th>
                <th>Técnicas Clave</th>
                <th>Formato Flag Común</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Explotación Web</strong></td>
                <td>XSS, SQLi, SSTI, SSRF, XXE, CSRF, JWT</td>
                <td>Burp Suite Pro, SQLmap, Dirb, Postman, Wfuzz</td>
                <td>Fuzzing de inputs, Secuestro de sesión, Testing de APIs</td>
                <td>flag{'{'}hexadecimal_aleatorio{'}'}</td>
              </tr>
              <tr>
                <td><strong>Criptografía</strong></td>
                <td>Clásica, Moderna, RSA, ECC, Hashes, XOR</td>
                <td>CyberChef, RsaCtfTool, John, Hashcat, SageMath</td>
                <td>Análisis de frecuencia, Padding oracle, Ataque Wiener</td>
                <td>CTF{'{'}texto_cifrado{'}'}</td>
              </tr>
              <tr>
                <td><strong>Explotación Binaria</strong></td>
                <td>PWN, Buffer Overflow, ROP, Heap, Format Strings</td>
                <td>GDB+PEDA, pwntools, radare2, IDA Pro, checksec</td>
                <td>Shellcoding, Ret2libc, Bypass de canarios, ASLR</td>
                <td>0xDEADBEEF o contenido de flag.txt</td>
              </tr>
              <tr>
                <td><strong>Ingeniería Inversa</strong></td>
                <td>x86/64, ARM, MIPS, .NET, Java, Android</td>
                <td>Ghidra, Binary Ninja, Hopper, JADX, dnSpy</td>
                <td>Análisis estático/dinámico, Decompilación, Debugging</td>
                <td>key: [valor] o archivo descifrado</td>
              </tr>
              <tr>
                <td><strong>Forense</strong></td>
                <td>Memoria, Red, Disco, Esteganografía, Logs</td>
                <td>Volatility, Wireshark, Autopsy, binwalk, foremost</td>
                <td>File carving, Análisis de metadatos, Inspección de paquetes</td>
                <td>oculto_en_[archivo] o extraído de tráfico</td>
              </tr>
              <tr>
                <td><strong>Misceláneo</strong></td>
                <td>OSINT, Programación, Trivia, Game Hacking</td>
                <td>Sherlock, Maltego, Python pwntools, Cheat Engine</td>
                <td>Scripting, Automatización, Reconocimiento de patrones</td>
                <td>Varía según el desafío</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2>Metodología CTF - Framework Profesional</h2>

        <h3>1. Fase de Reconocimiento Inteligente</h3>
        
        <div className="code-block">
          <div className="code-header">
            <span>Reconocimiento exhaustivo inicial</span>
            <button 
              className="copy-button"
              onClick={() => handleCopy('# Script automatizado de reconocimiento\n#!/bin/bash\nfile "$1"\nstrings "$1" | head -50\nbinwalk "$1"\nexiftool "$1" 2>/dev/null', 'code1')}
            >
              {copied === 'code1' ? '✅ Copiado!' : '📋 Copiar'}
            </button>
          </div>
          <pre><code>
{`# SCRIPT MAESTRO DE RECONOCIMIENTO CTF
#!/bin/bash
# Uso: ./ctf_recon.sh archivo_desafio

echo "=== RECONOCIMIENTO CTF MAESTRO ==="
echo "Archivo: $1"
echo ""

# 1. ANÁLISIS BÁSICO DE ARCHIVO
echo "1. ANÁLISIS DE TIPO DE ARCHIVO:"
file "$1"
echo ""

# 2. VERIFICACIÓN DE MAGIC NUMBER
echo "2. MAGIC NUMBER/ENCABEZADO:"
xxd "$1" | head -5
echo ""

# 3. EXTRACCIÓN DE STRINGS (filtrado)
echo "3. STRINGS RELEVANTES:"
strings "$1" | grep -i -E "(flag|key|secret|password|ctf|hack|win|success|correct|bandera|clave)" | head -20
strings "$1" | grep -E "[A-Za-z0-9]{10,}" | head -10  # Strings largos
echo ""

# 4. ANÁLISIS DE BINARIO/EJECUTABLE
echo "4. ANÁLISIS DE EJECUTABLE (si aplica):"
if file "$1" | grep -q "ELF"; then
    echo "[+] Binario ELF Detectado"
    checksec --file="$1" 2>/dev/null || echo "checksec no encontrado"
    readelf -h "$1" | head -10
    echo ""
    echo "Funciones importadas:"
    objdump -T "$1" 2>/dev/null | grep -E "(puts|printf|gets|scanf|system|exec)" | head -10
fi
echo ""

# 5. FILE CARVING
echo "5. ARCHIVOS EMBEBIDOS:"
binwalk "$1" 2>/dev/null | head -20
echo ""

# 6. ANÁLISIS DE METADATOS
echo "6. METADATOS:"
exiftool "$1" 2>/dev/null | grep -v "Warning" | head -20
echo ""

# 7. DETECCIÓN DE CODIFICACIÓN
echo "7. VERIFICACIÓN DE CODIFICACIÓN:"
echo -n "¿Base64? " && cat "$1" | grep -q "^[A-Za-z0-9+/]*={0,2}$" && echo "Posible" || echo "No"
echo -n "¿Hex? " && cat "$1" | grep -q "^[0-9a-fA-F]\\+$" && echo "Posible" || echo "No"
echo -n "¿ROT13? " && cat "$1" | tr 'A-Za-z' 'N-ZA-Mn-za-m' | grep -q -i "flag" && echo "Posible" || echo "No"
echo ""

echo "=== RECONOCIMIENTO COMPLETADO ==="`}
          </code></pre>
        </div>

        <h3>2. Fase de Enumeración y Análisis</h3>
        
        <div className="code-block">
          <div className="code-header">
            <span>Análisis profundo estructurado</span>
            <button 
              className="copy-button"
              onClick={() => handleCopy('#!/bin/bash\n# Enumeración web\nfor puerto in 80 443 8000 8080 8443; do\n  curl -s "http://$1:$puerto/" | grep -i "flag\\|hint\\|secret"\ndone', 'code2')}
            >
              {copied === 'code2' ? '✅ Copiado!' : '📋 Copiar'}
            </button>
          </div>
<pre><code>
{`# FRAMEWORK DE ENUMERACIÓN CTF
#!/bin/bash
# Enumeración Maestra CTF - Multi-categoría

OBJETIVO="$1"
CATEGORIA="$2"  # web, crypto, pwn, rev, forensics, misc

echo "=== ENUMERACIÓN CTF: $CATEGORIA ==="

case $CATEGORIA in
    "web")
        echo "[*] Enumeración de Aplicación Web"
        
        # 1. ESCANEO DE PUERTOS
        echo "[+] Escaneando puertos 80,443,8080,8443,8000"
        for puerto in 80 443 8080 8443 8000; do
            timeout 2 curl -s "http://$OBJETIVO:$puerto/" >/dev/null 2>&1
            if [ $? -eq 0 ]; then
                echo "  Puerto $puerto: ABIERTO"
                # Verificar endpoints comunes
                for endpoint in /robots.txt /.git/HEAD /.env /admin /api /flag /dashboard; do
                    curl -s "http://$OBJETIVO:$puerto$endpoint" | grep -q -v "404\|Not Found" && \
                    echo "    Encontrado: $endpoint"
                done
            fi
        done
        
        # 2. FUERZA BRUTA DE DIRECTORIOS (ligera)
        echo "[+] Fuzzing rápido de directorios"
        for palabra in admin dashboard flag secret api login register config; do
            curl -s "http://$OBJETIVO:80/$palabra" -I | grep -q "200" && \
            echo "  Encontrado: /$palabra"
        done
        
        # 3. DETECCIÓN DE TECNOLOGÍA
        echo "[+] Stack tecnológico"
        curl -s "http://$OBJETIVO:80/" -I | grep -i "server\|powered-by\|x-powered"
        ;;
        
    "crypto")
        echo "[*] Análisis de Criptografía"
        
        # 1. DETECCIÓN DE CODIFICACIÓN COMÚN
        echo "[+] Verificando codificaciones"
        python3 -c "
import base64, binascii, codecs
datos = open('$OBJETIVO', 'rb').read()
try:
    print('  Base64:', base64.b64decode(datos[:100]).decode('utf-8', errors='ignore'))
except: pass
try:
    print('  Hex:', binascii.unhexlify(datos[:200]).decode('utf-8', errors='ignore'))
except: pass
try:
    print('  ROT13:', codecs.decode(datos.decode('utf-8', errors='ignore')[:100], 'rot13'))
except: pass
        "
        
        # 2. ANÁLISIS DE FRECUENCIA
        echo "[+] Frecuencia de caracteres"
        cat "$OBJETIVO" | tr -d '\\n\\r' | fold -w1 | sort | uniq -c | sort -rn | head -10
        ;;
        
    "pwn"|"rev")
        echo "[*] Análisis de Binario"
        
        # 1. PROTECCIONES DE SEGURIDAD
        if command -v checksec >/dev/null; then
            checksec --file="$OBJETIVO"
        fi
        
        # 2. ANÁLISIS DE FUNCIONES
        echo "[+] Funciones interesantes"
        nm "$OBJETIVO" 2>/dev/null | grep -E "(win|flag|shell|system|exec|main|vuln)" | head -20
        
        # 3. STRINGS CON CONTEXTO
        echo "[+] Strings con offsets hexadecimales"
        strings -t x "$OBJETIVO" | grep -E "(flag|key|secret|password|bandera|clave)" | head -10
        ;;
        
    "forensics")
        echo "[*] Análisis Forense"
        
        # 1. FIRMA DE ARCHIVO
        echo "[+] Análisis de firma de archivo"
        xxd "$OBJETIVO" | head -5
        
        # 2. ARCHIVOS EMBEBIDOS
        echo "[+] Buscando archivos embebidos"
        binwalk -e "$OBJETIVO" 2>/dev/null
        
        # 3. METADATOS
        echo "[+] Extrayendo metadatos"
        exiftool "$OBJETIVO" 2>/dev/null | grep -E "(Comment|Description|Software|Creator|Author)" | head -10
        ;;
        
    *)
        echo "Uso: $0 [objetivo] [categoría]"
        echo "Categorías: web, crypto, pwn, rev, forensics"
        ;;
esac

echo "=== ENUMERACIÓN COMPLETADA ==="`}
</code></pre>
        </div>

        <h2>Kit de Herramientas Avanzado por Categoría</h2>

        <div className="code-block">
          <div className="code-header">
            <span>Configuración de entorno profesional CTF</span>
            <button 
              className="copy-button"
              onClick={() => handleCopy('# Instalar herramientas CTF\nsudo apt update\nsudo apt install -y gdb peda python3-pip\npip3 install pwntools ropgadget ROPgadget', 'code3')}
            >
              {copied === 'code3' ? '✅ Copiado!' : '📋 Copiar'}
            </button>
          </div>
<pre><code>
{`# KIT DE HERRAMIENTAS CTF PROFESIONAL - INSTALACIÓN COMPLETA

#!/bin/bash
# Script de Configuración de Entorno CTF
echo "[*] Configurando entorno profesional CTF..."

# 1. ACTUALIZACIÓN DEL SISTEMA
sudo apt update && sudo apt upgrade -y

# 2. HERRAMIENTAS ESENCIALES
echo "[+] Instalando herramientas esenciales..."
sudo apt install -y \
    git curl wget netcat-traditional netcat-openbsd \
    python3 python3-pip python3-dev \
    gcc g++ make cmake \
    file binwalk foremost steghide exiftool \
    hexedit xxd vim nano tmux htop \
    net-tools iproute2 dnsutils whois

# 3. EXPLOTACIÓN WEB
echo "[+] Instalando herramientas web..."
sudo apt install -y \
    sqlmap dirb nikto wfuzz gobuster \
    nmap wireshark tshark

# Herramientas web Python
pip3 install requests beautifulsoup4 lxml

# 4. CRIPTOGRAFÍA
echo "[+] Instalando herramientas criptográficas..."
sudo apt install -y \
    john hashcat fcrackzip \
    openssl

pip3 install \
    pycryptodome gmpy2 sympy \
    rsa cipher-tools

# Herramientas criptográficas especializadas
git clone https://github.com/Ganapati/RsaCtfTool.git ~/herramientas/RsaCtfTool
cd ~/herramientas/RsaCtfTool && pip3 install -r requirements.txt

# 5. EXPLOTACIÓN BINARIA E INGENIERÍA INVERSA
echo "[+] Instalando herramientas binarias..."
sudo apt install -y \
    gdb radare2 rabin2 \
    objdump strace ltrace \
    nasm upx

# Pwntools y relacionadas
pip3 install \
    pwntools ropgadget \
    capstone keystone-engine unicorn \
    angr z3-solver

# Herramientas RE avanzadas
# Ghidra (descarga manual)
# IDA Pro (comercial)

# 6. FORENSE
echo "[+] Instalando herramientas forenses..."
sudo apt install -y \
    volatility foremost scalpel \
    sleuthkit autopsy \
    tcpdump tcpreplay

# Análisis de memoria
pip3 install volatility3

# 7. ESTEGANOGRAFÍA
echo "[+] Instalando herramientas de esteganografía..."
sudo apt install -y \
    steghide zsteg openstego \
    stegosuite stegoveritas

pip3 install \
    stegano pillow

# 8. RED
echo "[+] Instalando herramientas de red..."
sudo apt install -y \
    tcpflow tcpick ngrep \
    socat

# 9. SCRIPTS PERSONALIZADOS
echo "[+] Configurando scripts personalizados..."
mkdir -p ~/ctf/herramientas ~/ctf/scripts ~/ctf/listas_palabras

# Listas de palabras comunes
cd ~/ctf/listas_palabras
wget https://github.com/danielmiessler/SecLists/archive/master.zip
unzip master.zip

# Scripts específicos para CTF
cat > ~/ctf/scripts/ayudante_ctf.py << 'EOF'
#!/usr/bin/env python3
"""
Ayudante CTF - Navaja suiza para CTFs
"""
import sys

def xor_descifrar(datos, clave):
    """Descifrado XOR simple"""
    return bytes([datos[i] ^ clave[i % len(clave)] for i in range(len(datos))])

def rot_n(texto, n):
    """Decodificador ROT-N"""
    resultado = []
    for caracter in texto:
        if 'a' <= caracter <= 'z':
            resultado.append(chr((ord(caracter) - ord('a') + n) % 26 + ord('a')))
        elif 'A' <= caracter <= 'Z':
            resultado.append(chr((ord(caracter) - ord('A') + n) % 26 + ord('A')))
        else:
            resultado.append(caracter)
    return ''.join(resultado)

def analizar_bandera(texto):
    """Buscar formatos comunes de bandera"""
    import re
    patrones = [
        r'CTF\{[^}]+\}',
        r'flag\{[^}]+\}',
        r'FLAG\{[^}]+\}',
        r'[A-Z0-9]{20,}',
        r'[a-f0-9]{32}',
        r'[a-f0-9]{40}',
        r'[a-f0-9]{64}'
    ]
    
    for patron in patrones:
        coincidencias = re.findall(patron, texto)
        if coincidencias:
            return coincidencias
    return None

if __name__ == "__main__":
    print("Ayudante CTF cargado")
    print("Funciones disponibles:")
    print("  - xor_descifrar(datos, clave)")
    print("  - rot_n(texto, n)")
    print("  - analizar_bandera(texto)")
EOF

# 10. CONFIGURACIÓN DEL ENTORNO
echo "[+] Configurando entorno..."

# Mejoras para GDB
git clone https://github.com/longld/peda.git ~/peda
echo "source ~/peda/peda.py" >> ~/.gdbinit

# Aliases de Bash
cat >> ~/.bashrc << 'EOF'
# Aliases CTF
alias ctf='cd ~/ctf'
alias ll='ls -la'
alias puertos='netstat -tulpn'
alias pyhttp='python3 -m http.server 8000'
alias pysmtp='python3 -m smtpd -n -c DebuggingServer localhost:1025'
alias analizar='~/ctf/scripts/ayudante_ctf.py'
EOF

# 11. DOCKER PARA CTFS
echo "[+] Instalando Docker para entornos aislados..."
sudo apt install -y docker.io docker-compose
sudo usermod -aG docker $USER

echo ""
echo "[*] ¡Configuración del Entorno CTF Completada!"
echo "[*] Cierra sesión y vuelve a iniciar para que los cambios de grupo surtan efecto"
echo "[*] ¡Feliz Hacking!"`}
</code></pre>
        </div>

        <h2>Metodologías Específicas por Categoría</h2>

        <h3>1. Metodología de Explotación Web</h3>
        
        <div className="code-block">
          <div className="code-header">
            <span>Metodología Web completa</span>
            <button 
              className="copy-button"
              onClick={() => handleCopy('1. Recon → 2. Mapeo → 3. Análisis de Vulnerabilidades → 4. Explotación → 5. Post-Explotación', 'code4')}
            >
              {copied === 'code4' ? '✅ Copiado!' : '📋 Copiar'}
            </button>
          </div>
<pre><code>
{`# METODOLOGÍA DE EXPLOTACIÓN WEB

FASE 1: RECONOCIMIENTO
- Identificar stack tecnológico (Wappalyzer, whatweb)
- Enumerar subdominios (amass, subfinder)
- Encontrar endpoints (gobuster, dirsearch)
- Buscar archivos sensibles (.git, .env, archivos de backup)

FASE 2: MAPEO DE APLICACIÓN
- Mapear toda la funcionalidad (navegación manual)
- Identificar puntos de entrada (formularios, URLs, headers, cookies)
- Comprender flujos de autenticación/autorización
- Analizar código del lado cliente (revisión de código JS)

FASE 3: ANÁLISIS DE VULNERABILIDADES
- Probar vulnerabilidades comunes:
  * SQL Injection: ' OR '1'='1, sleep(5), UNION SELECT
  * XSS: <script>alert(1)</script>, <img src=x onerror=alert(1)>
  * SSTI: {{7*7}}, \${7*7}, <%= 7*7 %>
  * SSRF: http://localhost, http://169.254.169.254
  * XXE: <!DOCTYPE test [ <!ENTITY xxe SYSTEM "file:///etc/passwd"> ]>
  * File Upload: shell.jpg.php, bypass .htaccess
- Probar bypass de autenticación:
  * Credenciales por defecto (admin:admin)
  * Parameter tampering (user_id=1 → user_id=2)
  * Manipulación JWT (alg:none, inyección kid)

FASE 4: EXPLOTACIÓN
- Desarrollar exploit basado en vulnerabilidad encontrada
- Para SQLi: sqlmap -u "http://objetivo.com/pagina?id=1" --dump
- Para XSS: Robar cookies, realizar acciones como usuario
- Para SSTI: RCE mediante inyección de templates
- Encadenar vulnerabilidades si es necesario

FASE 5: POST-EXPLOTACIÓN
- Extraer flags de base de datos/sistema de archivos
- Escalación de privilegios si es posible
- Mantener acceso si lo requiere el desafío
- Documentar hallazgos para writeup

CADENA DE HERRAMIENTAS:
1. Burp Suite Professional
2. OWASP ZAP
3. SQLmap con scripts tamper
4. Scripts Python personalizados para automatización
5. DevTools del navegador para análisis del lado cliente

EJEMPLO DE FLUJO:
1. gobuster dir -u http://objetivo.com -w /usr/share/wordlists/dirb/common.txt
2. Encontrar endpoint /admin → Probar credenciales por defecto
3. Encontrar file upload → Subir webshell
4. Navegar a /uploads/shell.php?cmd=cat+/flag.txt
5. Enviar flag: CTF{webshell_conseguido_2024}`}
</code></pre>
        </div>

        <h3>2. Metodología de Explotación Binaria (PWN)</h3>
        
        <div className="code-block">
          <div className="code-header">
            <span>Metodología PWN paso a paso</span>
            <button 
              className="copy-button"
              onClick={() => handleCopy('checksec → análisis de archivo → análisis con gdb → crear patrón → desarrollo de exploit → testing', 'code5')}
            >
              {copied === 'code5' ? '✅ Copiado!' : '📋 Copiar'}
            </button>
          </div>
<pre><code>
{`# METODOLOGÍA DE EXPLOTACIÓN BINARIA (PWN)

PASO 1: ANÁLISIS INICIAL
$ file desafio
$ checksec desafio
$ strings desafio | grep -i flag
$ rabin2 -I desafio  # Información del binario
$ rabin2 -z desafio  # Strings

PASO 2: ANÁLISIS ESTÁTICO
$ r2 -AAA desafio    # Análisis automático de radare2
# O usar Ghidra para decompilación
# Buscar:
# - Función win()
# - Funciones vulnerables gets(), strcpy(), sprintf()
# - Tamaños de buffers
# - Estado de canarios, NX, PIE, ASLR

PASO 3: ANÁLISIS DINÁMICO CON GDB
$ gdb -q desafio
(gdb) break main
(gdb) run
(gdb) info functions     # Listar funciones
(gdb) disas funcion_vulnerable

PASO 4: ENCONTRAR OFFSETS
# Método 1: Crear patrón (si no hay código fuente)
$ cyclic 200 > patron.txt
$ gdb -q desafio
(gdb) run < patron.txt
# Anotar dirección del crash
$ cyclic -l 0x6161616c   # Encontrar offset

# Método 2: Cálculo manual (si hay código fuente disponible)
# buffer[64] + EBP/RBP guardado + dirección de retorno

PASO 5: DESARROLLO DEL EXPLOIT
#!/usr/bin/env python3
from pwn import *

# Contexto
context.binary = './desafio'
context.log_level = 'debug'

# Remoto/Local
if args.REMOTO:
    p = remote('direccion.desafio', 1337)
else:
    p = process('./desafio')

# Offset del paso 4
offset = 72

# Cadena ROP si es necesario
# Encontrar gadgets: $ ROPgadget --binary desafio
rop = ROP(context.binary)
rop.call('puts', [context.binary.got['puts']])
rop.call('main')

# Construcción del payload
payload = flat([
    b'A' * offset,
    rop.chain()
])

# O shellcode si NX está desactivado
shellcode = asm(shellcraft.sh())
payload = flat([
    b'A' * offset,
    0xdeadbeef,  # dirección de retorno
    shellcode
])

# Enviar payload
p.sendline(payload)

# Interactuar
p.interactive()

PASO 6: EXTRACCIÓN DE FLAG
# Después de obtener shell:
$ cat flag.txt
# O leer desde memoria:
$ grep -a "CTF{" /proc/$(pidof desafio)/mem

TÉCNICAS COMUNES:
- Buffer Overflow (basado en stack)
- Return Oriented Programming (ROP)
- Exploits de Format String
- Explotación de Heap (malloc/free)
- Integer Overflows
- Use-After-Free

EJEMPLO DE FLUJO DE DESAFÍO:
1. checksec muestra NX activado, sin PIE
2. encuentra gets() en función vuln()
3. offset = 72 bytes hasta dirección de retorno
4. ROP para leakear dirección de libc
5. Retornar a system("/bin/sh")
6. Obtener shell → cat flag`}
</code></pre>
        </div>

        <h2>Plataformas de Práctica y Recursos</h2>

        <div className="code-block">
          <div className="code-header">
            <span>Plataformas CTF recomendadas</span>
            <button 
              className="copy-button"
              onClick={() => handleCopy('# HackTheBox\n# TryHackMe\n# PicoCTF\n# OverTheWire\n# CTFtime para calendario', 'code6')}
            >
              {copied === 'code6' ? '✅ Copiado!' : '📋 Copiar'}
            </button>
          </div>
<pre><code>
{`# PLATAFORMAS CTF RECOMENDADAS

## 1. PARA PRINCIPIANTES
### PicoCTF (https://picoctf.org/)
- Gratuito, diseñado para estudiantes
- Competencia anual con challenges permanentes
- Tutoriales integrados, muy educativo

### OverTheWire (https://overthewire.org/wargames/)
- Wargames progresivos
- Bandit (principiantes Linux)
- Natas (web security)
- Narnia (binary exploitation)

### TryHackMe (https://tryhackme.com/)
- Caminos de aprendizaje estructurados
- Máquinas guiadas paso a paso
- Comunidad activa y soporte

## 2. NIVEL INTERMEDIO-AVANZADO
### HackTheBox (https://www.hackthebox.com/)
- Máquinas retiradas gratuitas
- Active machines requiere VIP
- Challenges de varias categorías
- Sistema de rating y rank

### CTFlearn (https://ctflearn.com/)
- Challenges variados
- Sistema de puntos
- Categorías bien organizadas

### Root-Me (https://www.root-me.org/)
- En francés/inglés
- Challenges realistas
- Muchas categorías

## 3. COMPETENCIAS EN VIVO
### CTFtime (https://ctftime.org/)
- Calendario de todas las CTFs
- Rankings de equipos internacionales
- Writeups y recursos
- Eventos online y presenciales

### Equipos famosos para seguir:
- PPP (Carnegie Mellon University)
- Dragon Sector
- Shellphish
- 0daysober
- Sauercloud

## 4. RECURSOS DE APRENDIZAJE
### Writeups y Blogs:
- LiveOverflow (YouTube)
- John Hammond (YouTube)
- Gynvael's Coldwind (YouTube en polaco/inglés)
- CTF Writeups en GitHub

### Libros recomendados:
- "The Shellcoder's Handbook"
- "Hacking: The Art of Exploitation"
- "Practical Malware Analysis"
- "Web Application Hacker's Handbook"

### Cursos online:
- PentesterLab
- Offensive Security (OSCP)
- SANS courses
- Coursera Cybersecurity Specializations

## 5. HERRAMIENTAS ONLINE
### CyberChef (https://gchq.github.io/CyberChef/)
- Cocinero cibernético para codificaciones
- Más de 200 operaciones

### Dcode (https://www.dcode.fr/)
- Herramientas de criptografía
- Cifrados clásicos y modernos

### Regex101 (https://regex101.com/)
- Para challenges de regex
- Testing y debugging

## 6. COMUNIDADES
### Discord/Telegram:
- HTB Discord oficial
- TryHackMe Discord
- CTFtime Discord
- Comunidades locales de seguridad

### Foros:
- Reddit r/securityCTF
- Stack Exchange Information Security
- 0x00sec.org`}
</code></pre>
        </div>

        <h2>Consejos Avanzados para Equipos CTF</h2>

        <div className="note-box">
          <strong>🏅 ESTRATEGIAS DE EQUIPO PROFESIONAL:</strong>
          <ul>
            <li><strong>División de roles:</strong> Especialistas por categoría (web, pwn, crypto, forensics)</li>
            <li><strong>Comunicación eficiente:</strong> Usar Discord/Telegram con canales organizados</li>
            <li><strong>Notas compartidas:</strong> Wiki interna o documento colaborativo</li>
            <li><strong>Scripting compartido:</strong> Repositorio Git con herramientas comunes</li>
            <li><strong>Reunión de briefing:</strong> 15 min al inicio para asignar challenges</li>
            <li><strong>Checkpoints:</strong> Reuniones cada 2 horas para revisar progreso</li>
            <li><strong>Gestor de flags:</strong> Sistema para trackear flags encontradas/enviadas</li>
            <li><strong>Sleep rotation:</strong> En CTFs de 24-48h, turnos para descansar</li>
          </ul>
        </div>

        <div className="warning-box">
          <strong>⚠️ ERRORES COMUNES A EVITAR:</strong>
          <ul>
            <li><strong>No leer la descripción:</strong> Contiene pistas cruciales</li>
            <li><strong>Ignorar archivos adjuntos:</strong> Siempre analizar todos los archivos proporcionados</li>
            <li><strong>No probar lo obvio:</strong> Default credentials, robots.txt, etc.</li>
            <li><strong>Complicar demasiado:</strong> A veces la solución es simple</li>
            <li><strong>No documentar:</strong> Perder tiempo repitiendo trabajo</li>
            <li><strong>No colaborar:</strong> CTFs son de equipo, no individuales</li>
            <li><strong>Malgastar tiempo:</strong> Si llevas 2+ horas en un challenge, pide ayuda o cambia</li>
          </ul>
        </div>

        <h2>Template de Writeup Profesional</h2>

        <div className="code-block">
          <div className="code-header">
            <span>Estructura para writeups</span>
            <button 
              className="copy-button"
              onClick={() => handleCopy('# Título\n# Descripción\n# Análisis\n# Explotación\n# Solución\n# Aprendizajes', 'code7')}
            >
              {copied === 'code7' ? '✅ Copiado!' : '📋 Copiar'}
            </button>
          </div>
<pre><code>
{`# TEMPLATE DE WRITEUP PROFESIONAL

## 🏁 Challenge: [Nombre del Challenge]
**Categoría:** Web/Crypto/Pwn/Rev/Forensics/Misc  
**Dificultad:** Fácil/Medio/Difícil/Experto  
**Puntos:** [XXXX]  
**Evento:** [Nombre del CTF]  
**Fecha:** [Fecha del evento]

## 📖 Descripción
[Descripción exacta del challenge según el CTF]

## 🎯 Objetivo
[Qué necesitamos encontrar/hacer]

## 🛠️ Herramientas Utilizadas
- [Herramienta 1] - Para [propósito]
- [Herramienta 2] - Para [propósito]
- Scripts personalizados: [enlace/repositorio]

## 🔍 Reconocimiento
### Paso 1: Análisis inicial
\`\`\`bash
# Comandos ejecutados
file challenge.bin
strings challenge.bin | head -20
\`\`\`

### Paso 2: [Título del paso]
\`\`\`bash
# Comandos y output relevante
\`\`\`

**Observaciones clave:**
- [Observación 1]
- [Observación 2]

## 🧠 Análisis
### Vulnerabilidad identificada
[Tipo de vulnerabilidad encontrada]

### Por qué es explotable
[Explicación técnica breve]

## 💥 Explotación
### Paso 1: [Título]
\`\`\`python
# Código del exploit
from pwn import *

p = process('./challenge')
# ...
\`\`\`

### Paso 2: [Título]
\`\`\`bash
# Comandos ejecutados durante explotación
\`\`\`

## 🚩 Flag
\`\`\`
CTF{flag_aqui}
\`\`\`

## 📚 Aprendizajes
1. [Lección aprendida 1]
2. [Lección aprendida 2]
3. [Lección aprendida 3]

## 🔗 Recursos
- [Enlace a herramienta/documentación relevante]
- [Referencias técnicas]
- [Writeups similares]

## 👥 Créditos
- Equipo: [Nombre del equipo]
- Miembros que trabajaron en este challenge: [@usuario1, @usuario2]
- Agradecimientos especiales: [si aplica]

---
*Writeup por @tuusuario para [Nombre del equipo/CTF]*`}
</code></pre>
        </div>

        <div className="tip-box">
          <strong>🚀 CONSEJOS FINALES PARA ÉXITO EN CTFs:</strong>
          <ul>
            <li><strong>Practica regularmente:</strong> 1-2 horas diarias en plataformas</li>
            <li><strong>Crea tu toolkit:</strong> Scripts personalizados que automatizan tareas repetitivas</li>
            <li><strong>Participa en equipos:</strong> Aprende de otros, divide el trabajo</li>
            <li><strong>Estudia writeups:</strong> Aún después de resolver, mira cómo otros lo hicieron</li>
            <li><strong>Enfócate en tus debilidades:</strong> Si eres débil en crypto, practica más crypto</li>
            <li><strong>Documenta todo:</strong> Tus propios writeups son tu mejor recurso de aprendizaje</li>
            <li><strong>Networking:</strong> Conecta con otros jugadores CTF, comparten conocimiento</li>
            <li><strong>Diversión primero:</strong> Si no te diviertes, estás haciendo algo mal</li>
          </ul>
        </div>

        <h2>Roadmap de Aprendizaje CTF</h2>

        <div className="tutorial-table">
          <table>
            <thead>
              <tr>
                <th>Nivel</th>
                <th>Habilidades</th>
                <th>Plataformas</th>
                <th>Tiempo Estimado</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Principiante (0-6 meses)</strong></td>
                <td>Linux básico, Web simple, Encoding, Strings</td>
                <td>PicoCTF, OverTheWire Bandit, TryHackMe</td>
                <td>100-200 horas</td>
              </tr>
              <tr>
                <td><strong>Intermedio (6-18 meses)</strong></td>
                <td>SQLi avanzado, Buffer overflow básico, Crypto clásica</td>
                <td>HTB máquinas retiradas, CTFlearn, Root-Me</td>
                <td>300-500 horas</td>
              </tr>
              <tr>
                <td><strong>Avanzado (18-36 meses)</strong></td>
                <td>Heap exploitation, RE avanzada, Crypto moderna</td>
                <td>HTB active, CTFs live, Challenges difíciles</td>
                <td>600-1000 horas</td>
              </tr>
              <tr>
                <td><strong>Experto (3+ años)</strong></td>
                <td>0-day research, Custom tool development, Team leading</td>
                <td>DEFCON CTF, PlaidCTF, CSaW Finals</td>
                <td>1500+ horas</td>
              </tr>
            </tbody>
          </table>
        </div>

      </main>

      <footer className="tutorial-navigation">
        <a href="/hackademy/websockets-security" className="nav-button prev">
          ← WebSockets Security Testing
        </a>
        <a href="/hackademy/active-directory" className="nav-button next">
          Active Directory Attacks →
        </a>
      </footer>
    </div>
  );
};

export default CTFStrategies;
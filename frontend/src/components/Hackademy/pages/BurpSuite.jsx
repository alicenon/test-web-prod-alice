// frontend/src/components/Hackademy/pages/BurpSuite.jsx
import React, { useState } from 'react';
import './pages.css';

const BurpSuite = () => {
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
          <a href="/hackademy">Hackademy</a> &gt; Herramientas &gt; Burp Suite
        </div>
        <h1 className="tutorial-title">Burp Suite Masterclass</h1>
        <p className="tutorial-subtitle">
          Dominando el proxy de web hacking para pruebas de penetración profesional
        </p>
        <div className="tutorial-meta">
          <span>🕒 25 min lectura</span>
          <span>👤 @y3rm4n</span>
          <span>🏷️ Web Hacking, Pentesting, Herramientas</span>
        </div>
      </header>

      <main className="tutorial-content">
        
        <div className="note-box">
          <strong>🎯 Burp Suite:</strong> La suite de herramientas más utilizada por profesionales 
          de seguridad web. Community Edition es gratuita y suficiente para la mayoría de pruebas. 
          Professional Edition añade escáner automático y más features avanzadas.
        </div>

        <h2>Instalación y Configuración</h2>

        <h3>1. Descargar e Instalar</h3>
        
        <div className="code-block">
          <div className="code-header">
            <span>Descargas oficiales</span>
            <button 
              className="copy-button"
              onClick={() => handleCopy('# Descargar Burp Suite Community\n# https://portswigger.net/burp/releases', 'code1')}
            >
              {copied === 'code1' ? '✅ Copiado!' : '📋 Copiar'}
            </button>
          </div>
          <pre><code>
{`# Opción 1: Descargar desde sitio oficial
https://portswigger.net/burp/communitydownload

# Opción 2: Usar en Linux con Java
# Requiere Java 11+ instalado
sudo apt update
sudo apt install default-jdk

# Descargar .jar directamente
wget "https://portswigger.net/burp/releases/download?product=community&version=2024.1&type=jar" -O burpsuite.jar

# Ejecutar
java -jar burpsuite.jar

# Opción 3: Instalar en Kali Linux
sudo apt update
sudo apt install burpsuite

# Verificar instalación
burpsuite --version`}
          </code></pre>
        </div>

        <h3>2. Configurar Proxy en Navegador</h3>
        
        <div className="code-block">
          <div className="code-header">
            <span>Configuración Firefox/Chrome</span>
            <button 
              className="copy-button"
              onClick={() => handleCopy('Proxy: 127.0.0.1:8080\nNo usar proxy para: localhost, 127.0.0.1', 'code2')}
            >
              {copied === 'code2' ? '✅ Copiado!' : '📋 Copiar'}
            </button>
          </div>
          <pre><code>
{`# CONFIGURACIÓN MANUAL FIREFOX:
# 1. Ir a Configuración > Red
# 2. Configuración de conexión > Configuración manual del proxy
# 3. HTTP Proxy: 127.0.0.1
# 4. Puerto: 8080
# 5. Marcar: "Usar este proxy para todos los protocolos"
# 6. No usar proxy para: localhost, 127.0.0.1

# CONFIGURACIÓN CON FoxyProxy (RECOMENDADO):
# 1. Instalar FoxyProxy extension
# 2. Añadir nuevo proxy:
#   - Host: 127.0.0.1
#   - Port: 8080
# 3. Configurar patrón para activar automáticamente

# IMPORTANTE: Instalar certificado Burp
# 1. Con Burp ejecutando, navegar a http://burp
# 2. Click en "CA Certificate" para descargar
# 3. En Firefox: Configuración > Privacidad y Seguridad > Certificados > Importar
# 4. Seleccionar certificado descargado
# 5. Marcar "Confiar en este CA para identificar sitios web"

# Verificar configuración:
# 1. Activar intercept en Burp
# 2. Navegar a cualquier HTTP site
# 3. Deberías ver la petición en Burp`}
          </code></pre>
        </div>

        <h2>Componentes Principales de Burp Suite</h2>

        <div className="tutorial-table">
          <table>
            <thead>
              <tr>
                <th>Módulo</th>
                <th>Propósito</th>
                <th>Uso Principal</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Proxy</strong></td>
                <td>Interceptar y modificar tráfico</td>
                <td>Análisis manual de peticiones/respuestas</td>
              </tr>
              <tr>
                <td><strong>Repeater</strong></td>
                <td>Reenviar y modificar peticiones</td>
                <td>Pruebas manuales, fuzzing básico</td>
              </tr>
              <tr>
                <td><strong>Intruder</strong></td>
                <td>Ataques automatizados</td>
                <td>Fuerza bruta, fuzzing, enumeración</td>
              </tr>
              <tr>
                <td><strong>Scanner</strong></td>
                <td>Escaneo automático de vulnerabilidades</td>
                <td>Detección automática (solo Pro)</td>
              </tr>
              <tr>
                <td><strong>Sequencer</strong></td>
                <td>Análisis de tokens de sesión</td>
                <td>Testear aleatoriedad de tokens</td>
              </tr>
              <tr>
                <td><strong>Decoder</strong></td>
                <td>Codificar/Decodificar datos</td>
                <td>Manipulación de datos codificados</td>
              </tr>
              <tr>
                <td><strong>Comparer</strong></td>
                <td>Comparar peticiones/respuestas</td>
                <td>Encontrar diferencias sutiles</td>
              </tr>
              <tr>
                <td><strong>Extender</strong></td>
                <td>Extensiones y plugins</td>
                <td>Añadir funcionalidades extra</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2>Proxy: Interceptando Tráfico</h2>

        <h3>1. Configuración Básica del Proxy</h3>
        
        <div className="code-block">
          <div className="code-header">
            <span>Opciones importantes del Proxy</span>
            <button 
              className="copy-button"
              onClick={() => handleCopy('Options > Proxy Listeners > Bind to port: 8080\nIntercept client requests: ✔️\nIntercept server responses: ❌', 'code3')}
            >
              {copied === 'code3' ? '✅ Copiado!' : '📋 Copiar'}
            </button>
          </div>
          <pre><code>
{`# Proxy > Options
# ---------------------------
# Proxy Listeners:
#   - Bind to port: 8080 (o el que uses)
#   - Bind to address: 127.0.0.1 (loopback)
#   - ✔️ Support invisible proxying

# Intercept Client Requests:
#   - ✔️ Intercept is on (para capturar)
#   - ❌ Intercept is off (para navegar libre)

# Match and Replace:
#   Añadir reglas para modificar automáticamente:
#   1. Add
#   2. Type: Request header
#   3. Match: User-Agent:.*
#   4. Replace: User-Agent: Burp-Suite-Pentest
#   (Útil para cambiar User-Agent, añadir headers, etc.)

# SSL Pass Through:
#   Añadir dominios para bypass SSL:
#   - www.google.com
#   - facebook.com
#   (Útil cuando ciertos sitios dan problemas con certificados)

# Response Modification:
#   - ✔️ Unhide hidden form fields
#   - ✔️ Enable disabled form fields
#   - ✔️ Remove input field length limits
#   (Muy útil para pruebas de formularios)`}
          </code></pre>
        </div>

        <h3>2. Filtrando Tráfico Relevante</h3>
        <p>
          Para no saturarte con peticiones irrelevantes (imágenes, CSS, JS), configura filtros.
        </p>
        
        <div className="code-block">
          <div className="code-header">
            <span>Filtros en Proxy HTTP history</span>
            <button 
              className="copy-button"
              onClick={() => handleCopy('Filter: Hide CSS, JS, Images\nShow only: in-scope items\nMIME type: application/json, text/html', 'code4')}
            >
              {copied === 'code4' ? '✅ Copiado!' : '📋 Copiar'}
            </button>
          </div>
          <pre><code>
{`# Proxy > HTTP history > Filter:
# ---------------------------
# 1. Por tipo de archivo (recomendado):
#    - ❌ Hide CSS files
#    - ❌ Hide images
#    - ❌ Hide JavaScript files
#    - ✔️ Show only text responses

# 2. Por MIME type:
#    - application/json (APIs)
#    - text/html (páginas web)
#    - application/xml (XML APIs)

# 3. Por parámetros:
#    - Show only parameterized requests
#    (Muestra solo peticiones con params como ?id=1)

# 4. Por estado de respuesta:
#    - Show only 2xx, 4xx, 5xx (según necesidades)

# 5. Por scope (MUY IMPORTANTE):
#    Target > Scope
#    - Add URL: https://objetivo.com
#    - Incluir subdominios: ✔️
#    - Luego en Proxy filter: Show only in-scope items

# TIP: Guardar filtros como presets:
#   - Configurar filtros
#   - Click en "Save current filter settings"
#   - Nombrar: "Pentest Básico"
#   - Recargar cuando necesites`}
          </code></pre>
        </div>

        <h2>Repeater: Pruebas Manuales</h2>

        <h3>1. Flujo de Trabajo con Repeater</h3>
        
        <div className="code-block">
          <div className="code-header">
            <span>Ejemplo: Testing SQL Injection</span>
            <button 
              className="copy-button"
              onClick={() => handleCopy('Enviar petición a Repeater\nModificar parámetros\nEnviar y analizar respuestas\nComparar diferencias', 'code5')}
            >
              {copied === 'code5' ? '✅ Copiado!' : '📋 Copiar'}
            </button>
          </div>
          <pre><code>
{`# Desde Proxy > HTTP history:
# 1. Click derecho en petición interesante
# 2. Send to Repeater (Ctrl+R)

# En Repeater:
# ---------------------------
# Petición original:
GET /product.php?id=1 HTTP/1.1
Host: target.com
User-Agent: Mozilla/5.0
Cookie: session=abc123

# Modificaciones para SQLi testing:
# Prueba 1: Comilla simple
GET /product.php?id=1' HTTP/1.1

# Prueba 2: Comilla doble
GET /product.php?id=1" HTTP/1.1

# Prueba 3: Comment out
GET /product.php?id=1'-- - HTTP/1.1

# Prueba 4: UNION based
GET /product.php?id=1' UNION SELECT 1,2,3-- - HTTP/1.1

# Características útiles de Repeater:
# - Ctrl+Enter: Enviar petición
# - Ctrl+U: URL encode
# - Ctrl+Shift+U: URL decode
# - Ctrl+H: Convertir método (GET↔POST)
# - Tabs múltiples (para diferentes pruebas)
# - Comparar respuestas (Ctrl+Shift+D)

# TIP: Usar "Send to Repeater from here" para capturar
# petición específica incluso con intercept off`}
          </code></pre>
        </div>

        <h3>2. Análisis de Respuestas</h3>
        
        <div className="code-block">
          <div className="code-header">
            <span>Herramientas de análisis integradas</span>
            <button 
              className="copy-button"
              onClick={() => handleCopy('Response > Render: Ver página\nResponse > Headers: Ver headers\nResponse > Hex: Ver bytes crudos', 'code6')}
            >
              {copied === 'code6' ? '✅ Copiado!' : '📋 Copiar'}
            </button>
          </div>
          <pre><code>
{`# En panel de respuesta de Repeater:
# ---------------------------
# 1. Render: Ver página renderizada
#    - Útil para ver cómo se muestra el output
#    - Detecta cambios en UI

# 2. Headers: Solo cabeceras HTTP
#    - Length: tamaño respuesta
#    - Status code: 200, 404, 500, etc.
#    - Server, Cookies, etc.

# 3. Raw: Respuesta completa cruda
#    - Para análisis manual detallado
#    - Buscar palabras clave: error, warning, SQL, etc.

# 4. Hex: Vista hexadecimal
#    - Para análisis binario
#    - Útil cuando respuestas están codificadas

# 5. HTML: Analizador de HTML
#    - Muestra estructura DOM
#    - Resalta etiquetas, atributos
#    - Buscar: input fields, forms, scripts

# 6. Compare responses:
#    - Seleccionar dos respuestas diferentes
#    - Word diff: diferencias en texto
#    - Byte diff: diferencias en bytes

# Ejemplo práctico:
# 1. Enviar petición normal: id=1
# 2. Enviar petición SQLi: id=1'
# 3. Comparar ambas respuestas
# 4. Buscar diferencias: mensajes error, tiempos respuesta
# 5. Si hay diferencia > posible vulnerabilidad`}
          </code></pre>
        </div>

        <h2>Intruder: Ataques Automatizados</h2>

        <h3>1. Configuración Básica de Intruder</h3>
        
        <div className="code-block">
          <div className="code-header">
            <span>Ejemplo: Fuerza Bruta a Login</span>
            <button 
              className="copy-button"
              onClick={() => handleCopy('Positions > Add §password§\nPayloads > Load wordlist\nOptions > Grep - Match: "Login failed"', 'code7')}
            >
              {copied === 'code7' ? '✅ Copiado!' : '📋 Copiar'}
            </button>
          </div>
          <pre><code>
{`# Desde Proxy/Repeater:
# 1. Click derecho > Send to Intruder (Ctrl+I)

# Intruder > Positions:
# ---------------------------
# Attack type: Sniper (un parámetro a la vez)
# Clear § (remove all) primero

# Petición original:
POST /login.php HTTP/1.1
Host: target.com
Content-Type: application/x-www-form-urlencoded

username=admin&password=test123

# Añadir payload positions:
# Seleccionar "test123" > Add §
username=admin&password=§test123§

# Intruder > Payloads:
# ---------------------------
# Payload set: 1
# Payload type: Simple list

# Cargar wordlist:
# 1. Click en "Load..."
# 2. Seleccionar archivo (rockyou.txt, common-passwords.txt)
# 3. O añadir manualmente:
   admin
   password
   123456
   admin123
   target2024

# Opcional: Payload Processing:
# - Add prefix: "
# - Add suffix: '
# - URL encode

# Intruder > Options:
# ---------------------------
# Request Engine:
# - Number of threads: 5-10 (no saturar)
# - Throttle: 100ms entre requests (para evitar bloqueos)

# Grep - Match:
# 1. Clear (remove all)
# 2. Fetch response (carga respuesta actual)
# 3. Buscar texto que indique FAIL:
#    - "Login failed"
#    - "Invalid password"
#    - "Access denied"
# 4. Add (cada frase como item)
# Esto marcará respuestas que contengan estos textos

# Grep - Extract:
# Para extraer datos específicos de respuestas exitosas`}
          </code></pre>
        </div>

        <h3>2. Tipos de Ataque en Intruder</h3>

        <div className="tutorial-table">
          <table>
            <thead>
              <tr>
                <th>Tipo</th>
                <th>Descripción</th>
                <th>Uso Típico</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Sniper</strong></td>
                <td>Un parámetro a la vez</td>
                <td>Fuerza bruta passwords, fuzzing simple</td>
              </tr>
              <tr>
                <td><strong>Battering ram</strong></td>
                <td>Mismo payload en todas posiciones</td>
                <td>Header injection, mass assignment</td>
              </tr>
              <tr>
                <td><strong>Pitchfork</strong></td>
                <td>Múltiples parámetros con listas separadas</td>
                <td>Credential stuffing (user+pass listas diferentes)</td>
              </tr>
              <tr>
                <td><strong>Cluster bomb</strong></td>
                <td>Combinaciones de múltiples listas</td>
                <td>Fuerza bruta multi-parámetro, enumeración</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="code-block">
          <div className="code-header">
            <span>Ejemplo Cluster Bomb: Enumeración usuarios</span>
            <button 
              className="copy-button"
              onClick={() => handleCopy('Position 1: §username§\nPosition 2: §password§\nPayload set 1: userlist.txt\nPayload set 2: passlist.txt', 'code8')}
            >
              {copied === 'code8' ? '✅ Copiado!' : '📋 Copiar'}
            </button>
          </div>
          <pre><code>
{`# Para probar múltiples usuarios con múltiples passwords
# Attack type: Cluster bomb

# Petición:
POST /login.php HTTP/1.1
Host: target.com
Content-Type: application/x-www-form-urlencoded

username=§admin§&password=§password123§

# Positions:
# - §admin§ (Position 1)
# - §password123§ (Position 2)

# Payloads:
# Set 1 (usernames):
admin
administrator
root
sysadmin
test
user

# Set 2 (passwords):
admin
password
123456
admin123
letmein
qwerty

# Intruder probará TODAS las combinaciones:
# admin:admin, admin:password, admin:123456...
# administrator:admin, administrator:password...
# etc.

# Para reducir tiempo:
# 1. Usar listas pequeñas primero
# 2. Ordenar por probabilidad (admin primero)
# 3. Usar throttle (delay entre requests)
# 4. Monitorear respuestas en tiempo real

# Resultados:
# Ordenar por Length (respuestas diferentes)
# Buscar status codes 302 (redirect = login exitoso)
# O diferencias en texto de respuesta`}
          </code></pre>
        </div>

        <h2>Extensions y BApp Store</h2>

        <h3>1. Extensiones Esenciales</h3>
        
        <div className="code-block">
          <div className="code-header">
            <span>Mejores extensions gratuitas</span>
            <button 
              className="copy-button"
              onClick={() => handleCopy('Autorize, Turbo Intruder, J2EE Scanner, JSON Web Tokens, SAML Raider', 'code9')}
            >
              {copied === 'code9' ? '✅ Copiado!' : '📋 Copiar'}
            </button>
          </div>
          <pre><code>
{`# Extender > BApp Store
# ---------------------------
# Extensiones GRATUITAS recomendadas:

# 1. Autorize
#    - Detecta IDOR/Authorization flaws
#    - Automatiza pruebas de autorización
#    Uso: Click derecho > Extensions > Autorize

# 2. Turbo Intruder
#    - Intruder ultra rápido
#    - Para ataques que requieren velocidad
#    Uso: Click derecho > Extensions > Turbo Intruder

# 3. J2EE Scanner
#    - Scanner para aplicaciones Java
#    - Detecta struts, spring, etc.

# 4. JSON Web Tokens
#    - Analiza y manipula JWT tokens
#    - Pruebas de JWT cracking

# 5. SAML Raider
#    - Para pruebas SAML/SSO
#    - Manipula assertions SAML

# 6. Hackvertor
#    - Codificación/Ofuscación avanzada
#    - Útil para XSS, SSTI payloads

# 7. Additional Scanner Checks
#    - Checks extra para Burp Scanner
#    - Añade detección de vulnerabilidades

# Instalación:
# 1. Extender > BApp Store
# 2. Buscar extension
# 3. Click Install
# 4. Reiniciar Burp si es necesario

# Extensiones de pago (Burp Pro):
# - Active Scan++
# - Vulnerability Scan Checks
# - etc.`}
          </code></pre>
        </div>

        <h3>2. Creando Tus Propias Extensions</h3>
        
        <div className="code-block">
          <div className="code-header">
            <span>Ejemplo simple en Python</span>
            <button 
              className="copy-button"
              onClick={() => handleCopy('from burp import IBurpExtender\nfrom burp import IHttpListener\n\nclass BurpExtender(IBurpExtender, IHttpListener):', 'code10')}
            >
              {copied === 'code10' ? '✅ Copiado!' : '📋 Copiar'}
            </button>
          </div>
          <pre><code>
{`# Extensión Python básica para Burp
# Guardar como: custom_scanner.py

from burp import IBurpExtender
from burp import IHttpListener
from burp import IScannerCheck
from burp import IScanIssue
import re

class BurpExtender(IBurpExtender, IHttpListener):
    
    def registerExtenderCallbacks(self, callbacks):
        # Obtener helpers
        self._callbacks = callbacks
        self._helpers = callbacks.getHelpers()
        
        # Configurar extension
        callbacks.setExtensionName("Custom Security Scanner")
        
        # Registrar HTTP listener
        callbacks.registerHttpListener(self)
        
        print("Custom Scanner Extension Loaded!")
        return
    
    def processHttpMessage(self, toolFlag, messageIsRequest, messageInfo):
        # Solo procesar respuestas
        if not messageIsRequest:
            response = messageInfo.getResponse()
            analyzedResponse = self._helpers.analyzeResponse(response)
            
            # Obtener cuerpo de respuesta
            body = response[analyzedResponse.getBodyOffset():]
            body_str = self._helpers.bytesToString(body)
            
            # Buscar patrones sensibles
            patterns = {
                "API Keys": r'(?i)(api[_-]?key)[\s:=]["\']([a-zA-Z0-9]{20,})["\']',
                "AWS Keys": r'AKIA[0-9A-Z]{16}',
                "Private Keys": r'-----BEGIN (RSA|DSA|EC|OPENSSH) PRIVATE KEY-----',
                "Passwords in JS": r'(?i)password["\']\s*:\s*["\'][^"\']+["\']',
                "Emails": r'[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}'
            }
            
            # Reportar hallazgos
            for issue_name, pattern in patterns.items():
                matches = re.findall(pattern, body_str)
                if matches:
                    for match in matches[:3]:  # Limitar a 3 matches
                        print(f"[!] Found {issue_name}: {match if isinstance(match, str) else match[0]}")
                        
                        # Crear alerta en Burp
                        # (código para crear IScanIssue iría aquí)
        
        return

# Para cargar la extensión:
# 1. Extender > Extensions > Add
# 2. Extension type: Python
# 3. Seleccionar archivo .py
# 4. Click Next (Burp ejecutará el código)

# TIP: Usar Jython incluido en Burp o configurar Python externo`}
          </code></pre>
        </div>

        <h2>Técnicas Avanzadas</h2>

        <h3>1. Testing APIs REST/GraphQL</h3>
        
        <div className="code-block">
          <div className="code-header">
            <span>Burp para APIs modernas</span>
            <button 
              className="copy-button"
              onClick={() => handleCopy('Content-Type: application/json\nInspect JSON parameters\nTest for GraphQL introspection', 'code11')}
            >
              {copied === 'code11' ? '✅ Copiado!' : '📋 Copiar'}
            </button>
          </div>
          <pre><code>
{`# Para APIs REST JSON:
# ---------------------------
# 1. Interceptar petición API
POST /api/v1/users HTTP/1.1
Host: api.target.com
Content-Type: application/json
Authorization: Bearer eyJhbGciOiJ...

{
    "username": "test",
    "email": "test@test.com",
    "role": "user"
}

# 2. Modificar JSON directamente:
#    - Cambiar role: "user" → "admin"
#    - Añadir campos: "isAdmin": true
#    - IDOR: cambiar "userId": 123 → 124

# 3. Usar extensión "JSON Beautifier" para formato

# Para GraphQL:
# ---------------------------
# Petición GraphQL típica:
POST /graphql HTTP/1.1
Host: target.com
Content-Type: application/json

{
    "query": "query { user(id: 1) { id name email }}",
    "variables": {}
}

# Ataques comunes:
# 1. Introspection query (obtener schema completo):
{
    "query": "{__schema{types{name fields{name args{name} type{name}}}}}"
}

# 2. Batching attack (múltiples queries en una):
{
    "query": "query{user1:user(id:1){id} user2:user(id:2){id}}"
}

# 3. Depth attack (consultas profundas):
{
    "query": "query{user(id:1){posts{comments{user{posts{...}}}}}}"
}

# Extensiones útiles para APIs:
# - "InQL" (GraphQL scanner)
# - "JSON Web Tokens" (JWT)
# - "API-Dojo" (API specific tests)`}
          </code></pre>
        </div>

        <h3>2. Bypassing WAFs con Burp</h3>
        
        <div className="code-block">
          <div className="code-header">
            <span>Técnicas para evitar Web Application Firewalls</span>
            <button 
              className="copy-button"
              onClick={() => handleCopy('URL encoding, Unicode normalization, Case variation, Null bytes, Overlong UTF-8', 'code12')}
            >
              {copied === 'code12' ? '✅ Copiado!' : '📋 Copiar'}
            </button>
          </div>
          <pre><code>
{`# WAFs bloquean payloads maliciosos
# Técnicas de evasión:

# 1. URL Encoding:
#    Original: <script>alert(1)</script>
#    Evasión: %3Cscript%3Ealert%281%29%3C%2Fscript%3E
#    Doble encode: %253Cscript%253E...

# 2. Unicode Normalization:
#    <script> → <ｓｃｒｉｐｔ> (fullwidth)
#    Usar homoglifos: а (cirílico) vs a (latino)

# 3. Case Variation:
#    <ScRiPt>AlErT(1)</ScRiPt>
#    <SCRIPT>ALERT(1)</SCRIPT>

# 4. Null Bytes:
#    <script>alert(1)</script>
#    <scr[NULL]ipt>alert(1)</scr[NULL]ipt>
#    En URL: %00

# 5. Overlong UTF-8:
#    < → %C0%BC (UTF-8 overlong encoding)

# 6. HTML Entities:
#    <script> → &lt;script&gt;

# 7. Comments dentro de tags:
#    <scr<!--test-->ipt>alert(1)</scr<!--test-->ipt>

# 8. Tab/Newline separation:
#    <script
#    >alert(1)</script>

# Usando Burp para estas técnicas:
# ---------------------------
# 1. Repeater con "Paste from file" payloads
# 2. Intruder con listas de evasión
# 3. Extension "Hackvertor" para transformaciones
# 4. "Payload processing" en Intruder para encode automático

# Ejemplo Intruder payload processing:
# 1. Add: URL encode
# 2. Add: Base64 encode
# 3. Add: Add prefix: \${@print(
# 4. Add: Add suffix: )}

# Wordlist de evasión recomendada:
# SecLists: https://github.com/danielmiessler/SecLists
#   - Fuzzing/HTMLAttributes.txt
#   - Fuzzing/SQLi/Generic-SQLi.txt
#   - Fuzzing/XSS/XSS-Bypass-Strings.txt`}
          </code></pre>
        </div>

        <h2>Workflow Profesional</h2>

        <div className="tutorial-table">
          <table>
            <thead>
              <tr>
                <th>Fase</th>
                <th>Acciones en Burp</th>
                <th>Herramientas</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Reconocimiento</strong></td>
                <td>Spider, Discover content</td>
                <td>Proxy, Spider, Content Discovery</td>
              </tr>
              <tr>
                <td><strong>Mapeo</strong></td>
                <td>Scope, Site map</td>
                <td>Target, Site map</td>
              </tr>
              <tr>
                <td><strong>Análisis Manual</strong></td>
                <td>Intercept, Repeater</td>
                <td>Proxy, Repeater</td>
              </tr>
              <tr>
                <td><strong>Testing Automático</strong></td>
                <td>Intruder, Scanner</td>
                <td>Intruder, Scanner (Pro)</td>
              </tr>
              <tr>
                <td><strong>Explotación</strong></td>
                <td>Manual verification</td>
                <td>Repeater, Collaborator</td>
              </tr>
              <tr>
                <td><strong>Reporting</strong></td>
                <td>Export findings</td>
                <td>Reporting, Copy as curl</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3>1. Configuración de Proyecto</h3>
        
        <div className="code-block">
          <div className="code-header">
            <span>Burp Project profesional</span>
            <button 
              className="copy-button"
              onClick={() => handleCopy('Project > Save project\nTemporary project (en memoria)\nDisk-based project (persistente)', 'code13')}
            >
              {copied === 'code13' ? '✅ Copiado!' : '📋 Copiar'}
            </button>
          </div>
          <pre><code>
{`# Para engagements largos, usar proyectos:
# ---------------------------
# Project options:
# 1. Temporary project (default)
#    - Todo en memoria
#    - Se pierde al cerrar Burp

# 2. Disk-based project (RECOMENDADO)
#    - Persistente
#    - Se guarda en archivo .burp
#    - Configurable autosave

# Crear proyecto nuevo:
# 1. Project > New project
# 2. Nombre: ClientName_Pentest_2024
# 3. Type: Disk-based
# 4. Location: /pentest/burp-projects/
# 5. Configurar autosave cada 5 minutos

# Configuración de proyecto:
# ---------------------------
# Project > Project options:

# 1. Connections:
#    - Timeouts: aumentar a 60s para slow apps
#    - Hostname resolution: override si necesario

# 2. SSL:
#    - Client SSL certificates: añadir si app los requiere
#    - Negotiation: TLS 1.2+ solamente

# 3. Sessions:
#    - Session handling rules: para mantener sesión
#    - Macros: para login automático

# 4. Misc:
#    - Scheduled tasks: activar auto-save
#    - Performance: ajustar memory si es necesario

# Backup y compartir:
# 1. Project > Save project as (para backup)
# 2. Project > Restore project (para cargar)
# 3. Para equipo: cada tester su copia, luego merge issues

# TIP: Nombrar proyectos: YYYY-MM-DD_Client_App
# Ejemplo: 2024-03-15_AcmeCorp_WebApp.burp`}
          </code></pre>
        </div>

        <h2>Laboratorios de Práctica</h2>

        <div className="tip-box">
          <strong>🏆 LABS RECOMENDADOS:</strong>
          <ul>
            <li><strong>PortSwigger Web Security Academy:</strong> Labs gratuitos con Burp</li>
            <li><strong>DVWA (Damn Vulnerable Web App):</strong> Local setup ideal</li>
            <li><strong>bWAPP:</strong> Otra web app vulnerable</li>
            <li><strong>OWASP Juice Shop:</strong> Modern vulnerable app</li>
            <li><strong>HackTheBox Web Challenges:</strong> Retos realistas</li>
            <li><strong>TryHackMe Burp Suite Room:</strong> Tutorial guiado</li>
          </ul>
        </div>

        <h3>Setup DVWA con Burp</h3>
        
        <div className="code-block">
          <div className="code-header">
            <span>Configurar DVWA para práctica</span>
            <button 
              className="copy-button"
              onClick={() => handleCopy('docker run --rm -it -p 80:80 vulnerables/web-dvwa\nBrowser: http://localhost\nLogin: admin/password', 'code14')}
            >
              {copied === 'code14' ? '✅ Copiado!' : '📋 Copiar'}
            </button>
          </div>
          <pre><code>
{`# Opción 1: Docker (más fácil)
docker run --rm -it -p 80:80 vulnerables/web-dvwa

# Opción 2: Instalar manualmente
# 1. Descargar DVWA: https://github.com/digininja/DVWA
# 2. Requiere: PHP, MySQL, Apache
# 3. Configurar database:
cd DVWA
cp config/config.inc.php.dist config/config.inc.php
# Editar config.inc.php con credenciales DB

# Configurar Burp para DVWA:
# 1. Browser proxy: 127.0.0.1:8080
# 2. Navegar a http://localhost/DVWA
# 3. Login: admin/password
# 4. Click "Create/Reset Database"
# 5. Security Level: Low (para pruebas fáciles)

# Ejercicios prácticos:
# ---------------------------
# 1. SQL Injection (SQLi):
#    - Interceptar petición a vulnerable.php
#    - Enviar a Repeater
#    - Probar: ' OR '1'='1

# 2. XSS (Cross Site Scripting):
#    - Interceptar form submission
#    - Modificar name parameter: <script>alert(1)</script>
#    - Ver respuesta renderizada

# 3. Command Injection:
#    - Interceptar ping request
#    - Añadir: ; ls -la
#    - Ver output de comando

# 4. File Upload:
#    - Interceptar upload request
#    - Cambiar Content-Type: image/jpeg → text/html
#    - Subir shell PHP

# 5. Brute Force:
#    - Interceptar login
#    - Send to Intruder
#    - Usar rockyou.txt como payload`}
          </code></pre>
        </div>

        <div className="note-box">
          <strong>💡 CONSEJOS FINALES:</strong>
          <ul>
            <li><strong>Practica regularmente:</strong> La práctica hace al maestro</li>
            <li><strong>Usa atajos de teclado:</strong> Acelera tu workflow</li>
            <li><strong>Documenta tus hallazgos:</strong> Screenshots y notas</li>
            <li><strong>Actualiza Burp:</strong> Nuevas versiones traen mejoras</li>
            <li><strong>Únete a la comunidad:</strong> PortSwigger forums, Twitter</li>
            <li><strong>Certifícate:</strong> Burp Suite Certified Practitioner</li>
          </ul>
        </div>

      </main>

      <footer className="tutorial-navigation">
        <a href="/hackademy/aes-encryption" className="nav-button prev">
          ← AES Encryption
        </a>
        <a href="/hackademy/wireshark" className="nav-button next">
          Wireshark para Pentesters →
        </a>
      </footer>
    </div>
  );
};

export default BurpSuite;